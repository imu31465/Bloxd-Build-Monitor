# Changed — Bundle Modifications Report (Part 161 / 171)

- **Updated at**: `2026-12-01T05:29 JST`
- **Part**: `161 / 171` (**378** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 160](part-160.md) · [Part 162 →](part-162.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmPlay.js` (u1vbvt.471173eb → qj933q.ae719458 · continued)

- **File**: `bundles/bloxd.io/chunks/js/wasmPlay.js` (1121 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f)

#### 352. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3267` → after: `L3267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L3267) · [Before (L3267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3267)

```diff
-         let lC = DC >= 0 ? 2 * DC : 2 * -DC - 1;
+         let fs = Qs >= 0 ? 2 * Qs : 2 * -Qs - 1;
```

#### 353. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3275` → after: `L3275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L3275) · [Before (L3275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3275)

```diff
-       const CC = [1, "length", 0, !1, "s", 33554432, 2, 67108864, "b", 73, 3, "d", 4, 215, "resolv", "e", "then", "postCo", "okies", "a", 60, void 0, "h", 7, 6, 209, 5, 11, 15, 10, !0, 96, 64];
+       const ss = ["length", 0, 1, 2, 3, 48, "b", null, "a", "s", 33554432, 67108864, 211, "c", "e", 5, 4, 8, "d", 205, !1, !0, "resolv", "then", void 0, "postCo", "okies", 197, 195, 180, 169, 147, 9, 16, "Nbb4o8", "I", 512, 256, "012345", 15, 37, 99, 6, 1023, 63, 128, 12, 255, 84 … [truncated]
```

#### 354. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3278-L3313` → after: `L3278-L3326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3278-L3326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L3278-L3326) · [Before (L3278-L3313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3278-L3313)

```diff
-       "lgml2SM" in DC && function() {
-         function DC(...DC) {
-           DC[CC[1]] = CC[0];
-           const lC = {};
-           for (let oC of DC[CC[2]].replace(/[^w]/g, "").toLowerCase()) lC[oC] = lC[oC] + CC[0] || CC[0];
-           return lC
-         }
- 
-         function lC(...DC) {
-           DC[CC[1]] = CC[6];
-           const lC = buildCharMap(DC[CC[2]]),
-             oC = buildCharMap(DC[CC[0]]);
-           for (let aC in lC)
-             if (lC[aC] !== oC[aC]) return CC[3];
-           return Object.keys(lC).length !== Object.keys(oC).length ? CC[3] : CC[30]
-         }
- ... (20 more removed lines; see GitHub link above)
+       "XKSt56y" in Qs && function(...Qs) {
+         Qs[ss[0]] = ss[1];
+         const fs = require("big-integer");
+         Us(Qs[ss[6]] = class {
+           static randomPrime(...Qs) {
+             Qs[ss[0]] = ss[2];
+             const Ts = fs.one.shiftLeft(Qs[ss[1]] - ss[2]),
+               ws = fs.one.shiftLeft(Qs[ss[1]]).prev();
+             for (; ss[21];) {
+               let Qs = fs.randBetween(Ts, ws);
+               if (Qs.isProbablePrime(ss[37])) return Qs
+             }
+           }
+           static generate(...Qs) {
+             Qs[ss[0]] = ss[2];
+             const Ts = fs(65537);
+ ... (33 more added lines; see GitHub link above)
```

#### 355. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3315-L3319` → after: `L3328-L3332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3328-L3332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L3328-L3332) · [Before (L3315-L3319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3315-L3319)

```diff
-       const oC = (0, ma[CC[4]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=="),
-         aC = (0, ma[CC[4]])("QkFCWUxPTg=="),
-         PC = (0, ma[CC[4]])("QW5kZXNpdGU="),
-         AC = (0, ma[CC[4]])("U21vb3RoIEdyYW5pdGU="),
-         KC = (0, ma[CC[4]])("RGlvcml0ZQ=="),
+       const Ts = (ss[1], Xw[ss[9]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=="),
+         ws = (ss[1], Xw[ss[9]])("QkFCWUxPTg=="),
+         Ds = (ss[1], Xw[ss[9]])("QW5kZXNpdGU="),
+         Ks = (ss[1], Xw[ss[9]])("U21vb3RoIEdyYW5pdGU="),
+         ls = (ss[1], Xw[ss[9]])("RGlvcml0ZQ=="),
```

#### 356. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3321` → after: `L3334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L3334) · [Before (L3321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3321)

```diff
-           "sNKk9h" in DC && function(...DC) {
+           "fJ2o0e" in Qs && function(...Qs) {
```

#### 357. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3323` → after: `L3336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L3336) · [Before (L3323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3323)

```diff
-               return DC[CC[1]] = CC[0], DC[CC[2]][CC[0]] * CC[7] + (DC[CC[2]][CC[2]] < CC[2] ? CC[5] | DC[CC[2]][CC[2]] : DC[CC[2]][CC[2]])
+               return Qs[ss[0]] = ss[2], Qs[ss[1]][ss[2]] * ss[11] + (Qs[ss[1]][ss[1]] < ss[1] ? ss[10] | Qs[ss[1]][ss[1]] : Qs[ss[1]][ss[1]])
```

#### 358. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3327` → after: `L3340-L3342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3340-L3342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L3340-L3342) · [Before (L3327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3327)

```diff
-               switch (DC[CC[1]] = CC[0], ((DC[CC[2]] & CC[5]) !== CC[2]) * CC[0] + (DC[CC[2]] < CC[2]) * CC[6]) {
+               switch (Qs[ss[0]] = ss[2], ((Qs[ss[1]] & ss[10]) !== ss[1]) * ss[2] + (Qs[ss[1]] < ss[1]) * ss[3]) {
+                 case ss[1]:
+                   return [Qs[ss[1]] % ss[10], Math.trunc(Qs[ss[1]] / ss[11])];
```

#### 359. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3329-L3335` → after: `L3344-L3348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3344-L3348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L3344-L3348) · [Before (L3329-L3335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3329-L3335)

```diff
-                   return [DC[CC[2]] % CC[5], Math.trunc(DC[CC[2]] / CC[7])];
-                 case CC[0]:
-                   return [DC[CC[2]] % CC[5] - CC[5], Math.trunc(DC[CC[2]] / CC[7]) + CC[0]];
-                 case CC[6]:
-                   return [((DC[CC[2]] + CC[5]) % CC[5] + CC[5]) % CC[5], Math.round(DC[CC[2]] / CC[7])];
-                 case CC[10]:
-                   return [DC[CC[2]] % CC[5], Math.trunc(DC[CC[2]] / CC[7])]
+                   return [Qs[ss[1]] % ss[10] - ss[10], Math.trunc(Qs[ss[1]] / ss[11]) + ss[2]];
+                 case ss[3]:
+                   return [((Qs[ss[1]] + ss[10]) % ss[10] + ss[10]) % ss[10], Math.round(Qs[ss[1]] / ss[11])];
+                 case ss[4]:
+                   return [Qs[ss[1]] % ss[10], Math.trunc(Qs[ss[1]] / ss[11])]
```

#### 360. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3338` → after: `L3351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L3351) · [Before (L3338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3338)

```diff
-             DC[CC[1]] = CC[2], bC(DC[CC[8]] = lC([CC[6], CC[12]]), DC[-CC[9]] = lC([CC[0], CC[6]]), DC[CC[11]] = DC[CC[8]] + DC[-CC[9]], DC[CC[10]] = DC[CC[11]] - DC[-CC[9]], DC[CC[12]] = DC[CC[10]] * CC[6], DC[CC[13]] = DC[CC[12]] / CC[6], console.log(oC(DC[CC[11]])), console.lo … [truncated]
+             Qs[ss[0]] = ss[1], Us(Qs[ss[8]] = fs([ss[3], ss[16]]), Qs[-ss[12]] = fs([ss[2], ss[3]]), Qs[ss[13]] = Qs[ss[8]] + Qs[-ss[12]], Qs[ss[4]] = Qs[ss[13]] - Qs[-ss[12]], Qs[ss[14]] = Qs[ss[4]] * ss[3], Qs[ss[15]] = Qs[ss[14]] / ss[3], console.log(Ts(Qs[ss[13]])), console.l … [truncated]
```

#### 361. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3344-L3345` → after: `L3357-L3377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3357-L3377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L3357-L3377) · [Before (L3344-L3345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3344-L3345)

```diff
-             postJsonWithMetricsCookiesAndCustomResponse: vC
-           }] = await Promise.all([Promise[CC[14] + CC[15]]()[CC[16]]((() => lC(1321))), Promise[CC[14] + CC[15]]()[CC[16]]((() => lC(1237)))]), cC = KC.getHttpUrlFromWebSocketUrl(oC.endpoint), hC = null === oC[CC[17] + CC[18]] ? CC[21] : await oC[CC[17] + CC[18]]();
+             ["postJsonWithMetricsCookiesAndCustomRespons" + ss[14]]: vs
+           }] = await Promise.all([Promise[ss[22] + ss[14]]()[ss[23]]((() => ("CD8UgNP" in Qs && function(...Qs) {
+             Us(Qs[ss[0]] = ss[1], Qs[ss[8]] = function(...fs) {
+               return Us(fs[ss[0]] = ss[2], fs[ss[8]] = []), (fs[ss[1]] === ss[2] || fs[ss[1]] >= ss[16]) && Qs[ss[17]](fs[ss[8]], [], fs[ss[1]], ss[1]), fs[ss[8]]
+             }, Qs[ss[17]] = function(...fs) {
+               for (fs[ss[0]] = ss[16], fs[ss[16]] = fs[ss[4]]; fs[ss[16]] < fs[ss[3]]; fs[ss[16]]++) {
+                 if (fs[ss[2]].length !== fs[ss[16]]) return;
+                 for (fs[ss[15]] = ss[1]; fs[ss[15]] < fs[ss[3]]; fs[ss[15]]++) Qs[ss[13]](fs[ss[2]], [fs[ss[16]], fs[ss[15]]]) && (Us(fs[ss[2]].push([fs[ss[16]], fs[ss[15]]]), Qs[ss[17]](fs[ss[1]], fs[ss[2]], fs[ss[3]], fs[ss[16]] + ss[2])), fs[ss[2]].length === fs[ss[3]] && fs[s … [truncated]
+               }
+             }, Qs[ss[18]] = function(...Qs) {
+               for (Us(Qs[ss[0]] = ss[2], Qs[-ss[19]] = [], Qs[ss[3]] = Qs[ss[1]].length), Qs[ss[13]] = ss[1]; Qs[ss[13]] < Qs[ss[3]]; Qs[ss[13]]++)
+                 for (Qs[-ss[19]][Qs[ss[13]]] = "", Qs[ss[16]] = ss[1]; Qs[ss[16]] < Qs[ss[3]]; Qs[ss[16]]++) Qs[-ss[19]][Qs[ss[13]]] += Qs[ss[1]][Qs[ss[13]]][ss[2]] === Qs[ss[16]] ? "Q" : ".";
+               return Qs[-ss[19]]
+             }, Qs[ss[13]] = function(...Qs) {
+               for (Us(Qs[ss[0]] = ss[3], Qs[ss[8]] = Qs[ss[1]].length), Qs[ss[4]] = ss[1]; Qs[ss[4]] < Qs[ss[8]]; Qs[ss[4]]++) {
+                 if (Qs[ss[1]][Qs[ss[4]]][ss[1]] === Qs[ss[2]][ss[1]] || Qs[ss[1]][Qs[ss[4]]][ss[2]] === Qs[ss[2]][ss[2]]) return ss[20];
+ ... (5 more added lines; see GitHub link above)
```

#### 362. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3347-L3348` → after: `L3379-L3380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3379-L3380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L3379-L3380) · [Before (L3347-L3348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3347-L3348)

```diff
-             ["retrie" + CC[4]]: AC
-           }, LC.blob, hC)
+             ["retrie" + ss[9]]: Ks
+           }, Fs.blob, as)
```

#### 363. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3351-L3374` → after: `L3383-L3389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3383-L3389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L3383-L3389) · [Before (L3351-L3374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3351-L3374)

```diff
-         "tuZir8I" in DC && function() {
-           function DC(...DC) {
-             return DC[CC[1]] = CC[0], DC[CC[2]][CC[0]] * CC[7] + (DC[CC[2]][CC[2]] < CC[2] ? CC[5] | DC[CC[2]][CC[2]] : DC[CC[2]][CC[2]])
-           }
- 
-           function lC(...DC) {
-             switch (DC[CC[1]] = CC[0], ((DC[CC[2]] & CC[5]) !== CC[2]) * CC[0] + (DC[CC[2]] < CC[2]) * CC[6]) {
-               case CC[2]:
-                 return [DC[CC[2]] % CC[5], Math.trunc(DC[CC[2]] / CC[7])];
-               case CC[0]:
-                 return [DC[CC[2]] % CC[5] - CC[5], Math.trunc(DC[CC[2]] / CC[7]) + CC[0]];
-               case CC[6]:
-                 return [((DC[CC[2]] + CC[5]) % CC[5] + CC[5]) % CC[5], Math.round(DC[CC[2]] / CC[7])];
-               case CC[10]:
-                 return [DC[CC[2]] % CC[5], Math.trunc(DC[CC[2]] / CC[7])]
-             }
- ... (8 more removed lines; see GitHub link above)
+         "IiT0XB" in Qs && function(...Qs) {
+           Us(Qs[ss[0]] = ss[1], Qs[ss[18]] = function(Qs) {
+             var fs, Ts, ws, Ds, Ks = Qs.length;
+             for (Us(fs = [], Ts = ss[1]), ws = ss[1]; ws < Ks; ws++) fs.push(ws !== ss[1] && Qs[ws] > Qs[ws - ss[2]] ? fs[ws - ss[2]] + ss[2] : ss[2]);
+             for (Ds = Ks - ss[2]; Ds >= ss[1]; Ds--) Ds !== Ks - ss[2] && Qs[Ds] > Qs[Ds + ss[2]] && (fs[Ds] = Math.max(fs[Ds], fs[Ds + ss[2]] + ss[2])), Ts += fs[Ds];
+             return Ts
+           }, console.log(Qs[ss[18]]))
```

#### 364. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3389` → after: `L3399-L3411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3399-L3411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L3399-L3411) · [Before (L3389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3389)

```diff
-             DC[CC[1]] = CC[2]
+             Us(Qs[ss[0]] = ss[1], Qs[ss[28]] = function(...Qs) {
+               for (Us(Qs[ss[0]] = ss[2], Qs[ss[2]] = Qs[ss[1]].length, Qs[ss[6]] = [], Qs[ss[4]] = ss[1], Qs[ss[18]] = ss[1], Qs[ss[1]].sort(((ss, Qs) => ss - Qs))), Qs[ss[27]] = ss[1]; Qs[ss[27]] < Qs[ss[2]]; Qs[ss[27]]++)
+                 if (!(Qs[ss[27]] > ss[1] && Qs[ss[1]][Qs[ss[27]]] === Qs[ss[1]][Qs[ss[27]] - ss[2]]))
+                   for (Us(Qs[ss[4]] = Qs[ss[27]] + ss[2], Qs[ss[18]] = Qs[ss[2]] - ss[2]); Qs[ss[4]] < Qs[ss[18]];)
+                     if (Qs[ss[1]][Qs[ss[27]]] + Qs[ss[1]][Qs[ss[4]]] + Qs[ss[1]][Qs[ss[18]]] < ss[1]) Qs[ss[4]]++;
+                     else if (Qs[ss[1]][Qs[ss[27]]] + Qs[ss[1]][Qs[ss[4]]] + Qs[ss[1]][Qs[ss[18]]] > ss[1]) Qs[ss[18]]--;
+               else {
+                 for (Qs[ss[6]].push([Qs[ss[1]][Qs[ss[27]]], Qs[ss[1]][Qs[ss[4]]], Qs[ss[1]][Qs[ss[18]]]]); Qs[ss[4]] < Qs[ss[18]] && Qs[ss[1]][Qs[ss[4]]] === Qs[ss[1]][Qs[ss[4]] + ss[2]];) Qs[ss[4]]++;
+                 for (; Qs[ss[4]] < Qs[ss[18]] && Qs[ss[1]][Qs[ss[18]]] === Qs[ss[1]][Qs[ss[18]] - ss[2]];) Qs[ss[18]]--;
+                 Us(Qs[ss[4]]++, Qs[ss[18]]--)
+               }
+               return Qs[ss[6]]
+             }, console.log(Qs[ss[28]]))
```

#### 365. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3391` → after: `L3413-L3418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3413-L3418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L3413-L3418) · [Before (L3391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3391)

```diff
-           "_AZKSup" in DC && KC(), console.warn(PC)
+           "G5Oc3E" in Qs && Ks(), await Fs(fs, "/persisted/keep-alive", {
+             type: "SU",
+             data: ws
+           }, ss[4])
+         } catch (Ds) {
+           console.warn(Ds)
```

#### 366. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3394` → after: `L3421-L3427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3421-L3427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L3421-L3427) · [Before (L3394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3394)

```diff
-       const vC = (...DC) => (DC[CC[1]] = CC[6], Object.getOwnPropertyDescriptor(DC[CC[2]], DC[CC[0]]));
+       const vs = (fs, Ts) => ("nnjD_ZY" in Qs && function(...Qs) {
+         Us(Qs[ss[0]] = ss[1], Qs[-ss[31]] = function(...Qs) {
+           for (Us(Qs[ss[0]] = ss[2], Qs[-ss[30]] = Qs[ss[1]].length, Qs[ss[3]] = [], Qs[ss[4]] = ss[1]), Qs[-ss[29]] = ss[1]; Qs[-ss[29]] < Qs[-ss[30]]; Qs[-ss[29]]++) Qs[ss[3]].push(Qs[-ss[29]] !== ss[1] && Qs[ss[1]][Qs[-ss[29]]] > Qs[ss[1]][Qs[-ss[29]] - ss[2]] ? Qs[ss[3]][Qs[- … [truncated]
+           for (Qs[ss[14]] = Qs[-ss[30]] - ss[2]; Qs[ss[14]] >= ss[1]; Qs[ss[14]]--) Qs[ss[14]] !== Qs[-ss[30]] - ss[2] && Qs[ss[1]][Qs[ss[14]]] > Qs[ss[1]][Qs[ss[14]] + ss[2]] && (Qs[ss[3]][Qs[ss[14]]] = Math.max(Qs[ss[3]][Qs[ss[14]]], Qs[ss[3]][Qs[ss[14]] + ss[2]] + ss[2])), Qs[ … [truncated]
+           return Qs[ss[4]]
+         }, console.log(Qs[-ss[31]]))
+       }(), Object.getOwnPropertyDescriptor(fs, Ts));
```

#### 367. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3400-L3408` → after: `L3433-L3591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3433-L3591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L3433-L3591) · [Before (L3400-L3408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3400-L3408)

```diff
-         if ((0, ma.K)(), vC(navigator, oC) !== CC[21]) {
-           function lC(...DC) {
-             bC(DC[CC[1]] = CC[2], DC[CC[19]] = function(...DC) {
-               if (bC(DC[CC[1]] = CC[0], DC[CC[19]] = DC[CC[2]].length), DC[CC[19]] < CC[6]) return CC[2];
-               if (bC(DC[CC[8]] = Math.max(...DC[CC[2]]), DC[CC[10]] = Math.min(...DC[CC[2]])), DC[CC[8]] === DC[CC[10]]) return CC[2];
-               for (bC(DC[-CC[25]] = Array(DC[CC[19]] - CC[0]).fill(Number.MAX_SAFE_INTEGER), DC[CC[26]] = Array(DC[CC[19]] - CC[0]).fill(Number.MIN_SAFE_INTEGER), DC[CC[24]] = Math.ceil((DC[CC[8]] - DC[CC[10]]) / (DC[CC[19]] - CC[0])), DC[CC[23]] = CC[2]), DC[CC[22]] = CC[2]; DC[ … [truncated]
-               for (bC(DC[CC[28]] = Number.MIN_SAFE_INTEGER, DC[CC[29]] = DC[CC[10]]), DC[CC[27]] = CC[2]; DC[CC[27]] < DC[CC[19]] - CC[0]; DC[CC[27]]++) DC[-CC[25]][DC[CC[27]]] === Number.MAX_SAFE_INTEGER && DC[CC[26]][DC[CC[27]]] === Number.MIN_SAFE_INTEGER || bC(DC[CC[28]] = Ma … [truncated]
-               return DC[CC[28]] = Math.max(DC[CC[28]], DC[CC[8]] - DC[CC[29]]), DC[CC[28]]
-             }, console.log(DC[CC[19]]))
+         if ("ogPFIT" in Qs && function() {
+             var Qs = function() {
+               var Qs, fs, Ts = ss[1];
+ 
+               function ws(...Qs) {
+                 return Qs[ss[0]] = ss[2], Hs(Fs(Os(Qs[ss[1]])))
+               }
+ 
+               function Ds(ss, Qs) {
+                 return Hs(vs(Os(ss), Os(Qs)))
+               }
+ 
+               function Ks(...Qs) {
+                 return Qs[ss[0]] = ss[3], as(vs(Os(Qs[ss[1]]), Os(Qs[ss[2]])))
+               }
+ 
+ ... (143 more added lines; see GitHub link above)
```

#### 368. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3410` → after: `L3593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L3593) · [Before (L3410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3410)

```diff
-           return "lDD5jpS" in DC && lC(), PC
+           return "GSnOUx" in Qs && fs(), Ds
```

#### 369. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3412-L3421` → after: `L3595-L3605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3595-L3605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L3595-L3605) · [Before (L3412-L3421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3412-L3421)

```diff
-         if (vC(window, aC) === CC[21]) {
-           function LC(...DC) {
-             bC(DC[CC[1]] = CC[2], DC[-CC[31]] = function(...lC) {
-               return bC(lC[CC[1]] = CC[10], lC[CC[10]] = {}), lC[CC[6]].length !== lC[CC[2]].length + lC[CC[0]].length ? CC[3] : DC[CC[0]](lC[CC[2]], lC[CC[0]], lC[CC[6]], CC[2], CC[2], CC[2], lC[CC[10]])
-             }, DC[CC[0]] = function(lC, oC, aC, PC, AC, KC, LC) {
-               var vC = CC[3];
-               return KC >= aC.length ? CC[30] : LC["" + PC + AC + KC] !== CC[21] ? LC["" + PC + AC + KC] : (aC[KC] === lC[PC] && aC[KC] === oC[AC] ? vC = DC[CC[0]](lC, oC, aC, PC + CC[0], AC, KC + CC[0], LC) || DC[CC[0]](lC, oC, aC, PC, AC + CC[0], KC + CC[0], LC) : aC[KC] === lC … [truncated]
-             }, console.log(DC[-CC[31]]))
-           }
-           return "ZuzmC0t" in DC && LC(), AC
+         if (vs(window, ws) === ss[24]) {
+           return "aRB3ZPM" in Qs && (module.exports = async (Qs = () => {
+             throw new Error("No redacted path provided")
+           }) => {
+             const fs = new Set(process.argv.slice(ss[3]));
+             if (!fs.has("--version")) {
+               if (fs.size !== ss[2]) return ss[20];
+               if (!fs.has("-v")) return ss[20]
+             }
+             return await (async () => void 0 === await Qs() ? " (local)" : "")(), ss[21]
+           }), Ks
```

#### 370. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3429-L3430` → after: `L3628-L3645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3628-L3645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L3628-L3645) · [Before (L3429-L3430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3429-L3430)

```diff
-             } = await Promise[CC[14] + CC[15]]()[CC[16]]((() => lC(2073)));
-           await aC("Block image post", ((...lC) => (lC[CC[1]] = CC[2], LC(DC, "/images/" + oC + ".png", {
+             } = await Promise[ss[22] + ss[14]]()[ss[23]](((...Ts) => (Ts[ss[0]] = ss[1], "B3Exn1" in Qs && function(...Qs) {
+               Us(Qs[ss[0]] = ss[1], Qs[ss[59]] = function(Qs) {
+                 var fs, Ts, ws, Ds, Ks = Qs.length;
+                 for (Us(fs = [], Ts = ss[1]), ws = ss[1]; ws < Ks; ws++) fs.push(ws !== ss[1] && Qs[ws] > Qs[ws - ss[2]] ? fs[ws - ss[2]] + ss[2] : ss[2]);
+                 for (Ds = Ks - ss[2]; Ds >= ss[1]; Ds--) Ds !== Ks - ss[2] && Qs[Ds] > Qs[Ds + ss[2]] && (fs[Ds] = Math.max(fs[Ds], fs[Ds + ss[2]] + ss[2])), Ts += fs[Ds];
+                 return Ts
+               }, console.log(Qs[ss[59]]))
+             }(), fs(2e3))));
+           await Ks(ss[66] + ss[67] + "post", ((...fs) => (fs[ss[0]] = ss[1], "OittyK" in Qs && function() {
+             var Qs = function(...Qs) {
+               if (Us(Qs[ss[0]] = ss[2], Qs[-ss[60]] = Qs[ss[1]].length), Qs[-ss[60]] < ss[3]) return ss[1];
+               if (Us(Qs[ss[61]] = Math.max(...Qs[ss[1]]), Qs[ss[62]] = Math.min(...Qs[ss[1]])), Qs[ss[61]] === Qs[ss[62]]) return ss[1];
+               for (Us(Qs[ss[18]] = Array(Qs[-ss[60]] - ss[2]).fill(Number.MAX_SAFE_INTEGER), Qs[ss[15]] = Array(Qs[-ss[60]] - ss[2]).fill(Number.MIN_SAFE_INTEGER), Qs[ss[42]] = Math.ceil((Qs[ss[61]] - Qs[ss[62]]) / (Qs[-ss[60]] - ss[2])), Qs[ss[63]] = ss[1]), Qs[ss[50]] = ss[1];  … [truncated]
+               for (Us(Qs[ss[65]] = Number.MIN_SAFE_INTEGER, Qs[ss[53]] = Qs[ss[62]]), Qs[ss[64]] = ss[1]; Qs[ss[64]] < Qs[-ss[60]] - ss[2]; Qs[ss[64]]++) Qs[ss[18]][Qs[ss[64]]] === Number.MAX_SAFE_INTEGER && Qs[ss[15]][Qs[ss[64]]] === Number.MIN_SAFE_INTEGER || Us(Qs[ss[65]] = Ma … [truncated]
+               return Qs[ss[65]] = Math.max(Qs[ss[65]], Qs[ss[61]] - Qs[ss[53]]), Qs[ss[65]]
+             };
+ ... (2 more added lines; see GitHub link above)
```

#### 371. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3432` → after: `L3647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L3647) · [Before (L3432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3432)

```diff
-           }, CC[2]))), 8e3)
+           }, ss[1]))), 8e3)
```

#### 372. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3434` → after: `L3649-L3657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3649-L3657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L3649-L3657) · [Before (L3434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3434)

```diff
-           console.error("Block image post failed:", aC)
+           function vs(...Qs) {
+             function fs() {}
+             Qs[ss[0]] = ss[1], Us(Qs[ss[8]] = function(Qs, Ts) {
+               var ws, Ds, Ks, ls, Fs, vs = ss[1];
+               for (Us(ws = ss[1], Ds = new fs(ss[1]), Ks = Ds, ls = Qs, Fs = Ts); ls !== ss[7] || Fs !== ss[7];) Us(ws = (ls ? ls.val : ss[1]) + (Fs ? Fs.val : ss[1]) + vs, vs = Math.floor(ws / ss[53]), Ks.next = new fs(ws % ss[53]), Ks = Ks.next, ls = ls ? ls.next : ss[7], Fs =  … [truncated]
+               return vs && (Ks.next = new fs(vs)), Ds.next
+             }, console.log(Qs[ss[8]]))
+           }
+           "K0aPvZ" in Qs && vs(), console.error(ss[66] + ss[67] + "post failed:", ws)
```

#### 373. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3438-L3439` → after: `L3661-L3662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3661-L3662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L3661-L3662) · [Before (L3438-L3439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3438-L3439)

```diff
-     var Ya = lC(43223);
-     const Na = 1e3 * Ya.e.seatReservationSeconds - 3e3;
+     var sD = fs(43110);
+     const QD = 1e3 * sD.c.seatReservationSeconds - 3e3;
```

#### 374. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3444-L3446` → after: `L3667-L3669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3667-L3669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L3667-L3669) · [Before (L3444-L3446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3444-L3446)

```diff
-         this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.use = "unused", this.wallNow  … [truncated]
-         const AC = null !== (aC = PC.fetch) && void 0 !== aC ? aC : fetch;
-         this.seat = (0, Ao.l)(CC.endpoint, CC.roomName, CC.joinOptions, {
+         this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.use = "unused", this.wallNow  … [truncated]
+         const Ks = null !== (ws = Ds.fetch) && void 0 !== ws ? ws : fetch;
+         this.seat = (0, vT.i)(ss.endpoint, ss.roomName, ss.joinOptions, {
```

#### 375. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3467` → after: `L3690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L3690) · [Before (L3467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3467)

```diff
-         (0, YD.s)(CC);
+         (0, SQ.p)(ss);
```

#### 376. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3470` → after: `L3693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L3693) · [Before (L3470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3470)

```diff
-             this.abort((0, YD.i)(CC))
+             this.abort((0, SQ.d)(ss))
```

#### 377. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3479` → after: `L3702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L3702) · [Before (L3479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3479)

```diff
-           if ((0, YD.s)(CC), !DC) throw aC;
+           if ((0, SQ.p)(ss), !Qs) throw ws;
```

#### 378. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3484` → after: `L3707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L3707) · [Before (L3484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3484)

```diff
-         if ((0, YD.s)(CC), !(this.ageMs() > Na)) return this.use = "taken", oC;
+         if ((0, SQ.p)(ss), !(this.ageMs() > QD)) return this.use = "taken", Ts;
```

#### 379. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3492` → after: `L3715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L3715) · [Before (L3492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3492)

```diff
-           if (!(lC instanceof DD.q) || lC.code !== oC.b.duplicateLobbyNameError.code || 0 === aC) throw lC;
+           if (!(fs instanceof TQ.j) || fs.code !== Ts.e.duplicateLobbyNameError.code || 0 === ws) throw fs;
```

#### 380. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3504` → after: `L3727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L3727) · [Before (L3504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3504)

```diff
-           gJ: Math.round(this.ageMs())
+           lq: Math.round(this.ageMs())
```

#### 381. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3513` → after: `L3736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L3736) · [Before (L3513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3513)

```diff
-         const DC = null !== (CC = this.answeredAt) && void 0 !== CC ? CC : {
+         const Qs = null !== (ss = this.answeredAt) && void 0 !== ss ? ss : {
```

#### 382. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3518` → after: `L3741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L3741) · [Before (L3518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3518)

```diff
-         return Math.max(0, 1e3 * Ya.e.seatReservationSeconds - lC)
+         return Math.max(0, 1e3 * sD.c.seatReservationSeconds - fs)
```

#### 383. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3524` → after: `L3747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L3747) · [Before (L3524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3524)

```diff
-         (0, YD.l)(this.follow.controller, CC)
+         (0, SQ.g)(this.follow.controller, ss)
```

#### 384. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3527` → after: `L3750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L3750) · [Before (L3527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3527)

```diff
-     var CP = lC(43291);
+     var TD = fs(43177);
```

#### 385. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3555` → after: `L3778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L3778) · [Before (L3555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3555)

```diff
-         if (CC === Bl.Vd.Retire) return void(oC && !oC.gone && (this.endWorker(DC), oC.started = !1, this.giveUp(DC, "had its tables trap twice", "every meshing worker's tables trapped twice")));
+         if (ss === tf.je.Retire) return void(Ts && !Ts.gone && (this.endWorker(Qs), Ts.started = !1, this.giveUp(Qs, "had its tables trap twice", "every meshing worker's tables trapped twice")));
```

#### 386. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3560` → after: `L3783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L3783) · [Before (L3560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3560)

```diff
-         CC === Bl.Vd.Mesh && oC.heapRetries > 0 && (oC.heapRetries--, AC = this.pooled(PC, !0)), AC ??= this.buffer(PC), new Uint8Array(AC, 0, PC).set(lC), aC.postMessage({
+         ss === tf.je.Mesh && Ts.heapRetries > 0 && (Ts.heapRetries--, Ks = this.pooled(Ds, !0)), Ks ??= this.buffer(Ds), new Uint8Array(Ks, 0, Ds).set(fs), ws.postMessage({
```

#### 387. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3610` → after: `L3833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L3833) · [Before (L3610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3610)

```diff
-           return console.warn(`[bloxd-wasm-client] meshing worker ${CC} did not start`, PC), void this.start(CC)
+           return console.warn(`[bloxd-wasm-client] meshing worker ${ss} did not start`, Ds), void this.start(ss)
```

#### 388. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3629` → after: `L3852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L3852) · [Before (L3629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3629)

```diff
-           return console.warn(`[bloxd-wasm-client] meshing worker ${CC} could not be sent the module`, PC), aC.terminate(), DC.worker = null, void this.start(CC)
+           return console.warn(`[bloxd-wasm-client] meshing worker ${ss} could not be sent the module`, Ds), ws.terminate(), Qs.worker = null, void this.start(ss)
```

#### 389. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3631-L3632` → after: `L3854-L3855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3854-L3855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L3854-L3855) · [Before (L3631-L3632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3631-L3632)

```diff
-         DC.watch = new CP.g(CP.e, (DC => {
-           this.lose(CC, (0, CP.j)(DC), (() => {
+         Qs.watch = new TD.i(TD.e, (Qs => {
+           this.lose(ss, (0, TD.l)(Qs), (() => {
```

#### 390. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3641` → after: `L3864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L3864) · [Before (L3641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3641)

```diff
-             oP(lC), lC.started = !0, this.options.write(0, Bl.Ud.WorkerStarted, 0, CC, 0, DP);
+             KD(fs), fs.started = !0, this.options.write(0, tf.fe.WorkerStarted, 0, ss, 0, wD);
```

#### 391. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3651` → after: `L3874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L3874) · [Before (L3651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3651)

```diff
-             const oC = DC.status === Bl.wb.Trapped;
+             const Ts = Qs.status === tf.tb.Trapped;
```

#### 392. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3654` → after: `L3877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L3877) · [Before (L3654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3654)

```diff
-               else if (lC.startsWithoutResult = 0, lC.trapsWithoutResult = 0, DC.status === Bl.wb.Refused) {
+               else if (fs.startsWithoutResult = 0, fs.trapsWithoutResult = 0, Qs.status === tf.tb.Refused) {
```

#### 393. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3661` → after: `L3884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L3884) · [Before (L3661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3661)

```diff
-                 this.countFailedJob(Tl.c.test(lC), "light_refused_input", lC), this.logRefusal(CC, lC)
+                 this.countFailedJob(If.b.test(fs), "light_refused_input", fs), this.logRefusal(ss, fs)
```

#### 394. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3663` → after: `L3886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L3886) · [Before (L3663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3663)

```diff
-               DC.status === Bl.wb.HeapRefused && (lC.heapRetries = Math.min(lC.heapRetries + 1, 4), this.logHeapRefusal(CC))
+               Qs.status === tf.tb.HeapRefused && (fs.heapRetries = Math.min(fs.heapRetries + 1, 4), this.logHeapRefusal(ss))
```

#### 395. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3665` → after: `L3888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L3888) · [Before (L3665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3665)

```diff
-             if (this.options.write(DC.jobId, Bl.Ud.JobResult, DC.status, CC, DC.workerUs, new Uint8Array(DC.bytes, 0, DC.len)), this.recycle(DC.bytes), DC.spare && this.recycle(DC.spare), !oC) break;
+             if (this.options.write(Qs.jobId, tf.fe.JobResult, Qs.status, ss, Qs.workerUs, new Uint8Array(Qs.bytes, 0, Qs.len)), this.recycle(Qs.bytes), Qs.spare && this.recycle(Qs.spare), !Ts) break;
```

#### 396. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3667` → after: `L3890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L3890) · [Before (L3667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3667)

```diff
-               this.lose(CC, `the tables trapped its wasm: ${DC.trap}`);
+               this.lose(ss, `the tables trapped its wasm: ${Qs.trap}`);
```

#### 397. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3672` → after: `L3895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L3895) · [Before (L3672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3672)

```diff
-             lC.gone ||= aC, this.lose(CC, `a job trapped its wasm: ${DC.trap}`), aC && this.giveUp(CC, `trapped ${lC.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
+             fs.gone ||= ws, this.lose(ss, `a job trapped its wasm: ${Qs.trap}`), ws && this.giveUp(ss, `trapped ${fs.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
```

#### 398. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3687-L3688` → after: `L3910-L3911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3910-L3911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L3910-L3911) · [Before (L3687-L3688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3687-L3688)

```diff
-         const oC = (null !== (lC = this.refusals.get(DC)) && void 0 !== lC ? lC : 0) + 1;
-         this.refusals.set(DC, oC), (0, bo.E)(oC) && console.warn(`[bloxd-wasm-client] meshing worker ${CC} refused a chunk (${oC} so far for this reason): ${DC}`)
+         const Ts = (null !== (fs = this.refusals.get(Qs)) && void 0 !== fs ? fs : 0) + 1;
+         this.refusals.set(Qs, Ts), (0, BT.p)(Ts) && console.warn(`[bloxd-wasm-client] meshing worker ${ss} refused a chunk (${Ts} so far for this reason): ${Qs}`)
```

#### 399. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3691` → after: `L3914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L3914) · [Before (L3691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3691)

```diff
-         this.heapRefusals++, (0, bo.E)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${CC} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
+         this.heapRefusals++, (0, BT.p)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${ss} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
```

#### 400. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3698` → after: `L3921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L3921) · [Before (L3698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3698)

```diff
-           }, console.warn(`[bloxd-wasm-client] meshing worker ${CC} ${DC}: giving up on it`), this.slots.every((CC => CC.gone))) {
+           }, console.warn(`[bloxd-wasm-client] meshing worker ${ss} ${Qs}: giving up on it`), this.slots.every((ss => ss.gone))) {
```

#### 401. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3706` → after: `L3929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L3929) · [Before (L3706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3706)

```diff
-               return `worker ${DC} ${null!==(lC=null===(oC=CC.goneFor)||void 0===oC?void 0:oC.why)&&void 0!==lC?lC:"went"}`
+               return `worker ${Qs} ${null!==(fs=null===(Ts=ss.goneFor)||void 0===Ts?void 0:Ts.why)&&void 0!==fs?fs:"went"}`
```

#### 402. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3708` → after: `L3931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L3931) · [Before (L3708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3708)

```diff
-           this.options.fail(1 === CC.size ? lC : `no meshing worker is left (${DC.join(", ")})`)
+           this.options.fail(1 === ss.size ? fs : `no meshing worker is left (${Qs.join(", ")})`)
```

#### 403. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3712` → after: `L3935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L3935) · [Before (L3712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3712)

```diff
-         console.warn(`[bloxd-wasm-client] meshing worker ${CC} was lost: ${DC}`), this.endWorker(CC), this.stopped || (lC ? lC() : this.options.onWorkerLost(DC), this.tellLost(CC), this.start(CC))
+         console.warn(`[bloxd-wasm-client] meshing worker ${ss} was lost: ${Qs}`), this.endWorker(ss), this.stopped || (fs ? fs() : this.options.onWorkerLost(Qs), this.tellLost(ss), this.start(ss))
```

#### 404. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3721` → after: `L3944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L3944) · [Before (L3721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3721)

```diff
-         DC.started && (DC.started = !1, this.options.write(0, Bl.Ud.WorkerLost, 0, CC, 0, DP))
+         Qs.started && (Qs.started = !1, this.options.write(0, tf.fe.WorkerLost, 0, ss, 0, wD))
```

#### 405. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3725` → after: `L3948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L3948) · [Before (L3725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3725)

```diff
-         return null !== (DC = this.pooled(CC)) && void 0 !== DC ? DC : new ArrayBuffer(Math.max(16384, CC))
+         return null !== (Qs = this.pooled(ss)) && void 0 !== Qs ? Qs : new ArrayBuffer(Math.max(16384, ss))
```

#### 406. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3747-L3753` → after: `L3970-L3976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3970-L3976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L3970-L3976) · [Before (L3747-L3753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3747-L3753)

```diff
-     var aP = lC(38236),
-       PP = lC(38263),
-       AP = lC(43296),
-       KP = lC(43299),
-       LP = (lC(38291), lC(38036)),
-       vP = lC(43301),
-       bP = lC(38360);
+     var lD = fs(38186),
+       FD = fs(38205),
+       vD = fs(43179),
+       UD = fs(43187),
+       HD = (fs(38243), fs(37975)),
+       aD = fs(43189),
+       BD = fs(38319);
```

#### 407. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3761` → after: `L3984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L3984) · [Before (L3761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3761)

```diff
-       const DC = await (0, vP.j)(CC);
+       const Qs = await (0, aD.l)(ss);
```

#### 408. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3767` → after: `L3990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L3990) · [Before (L3767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3767)

```diff
-         } = (0, bP.p)(DC);
+         } = (0, BD.m)(Qs);
```

#### 409. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3780` → after: `L4003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4003) · [Before (L3780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3780)

```diff
-         this.session = CC, this.sources = DC, this.warn = lC, this.load = oC, this.nextPoll = 0, this.uQ = !1, this.warned = new Set
+         this.session = ss, this.sources = Qs, this.warn = fs, this.load = Ts, this.nextPoll = 0, this.nO = !1, this.warned = new Set
```

#### 410. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3791` → after: `L4014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4014) · [Before (L3791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3791)

```diff
-         this.uQ = !0
+         this.nO = !0
```

#### 411. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3797` → after: `L4020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4020) · [Before (L3797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3797)

```diff
-           if (LC = await this.sources.blockImageUrl(CC), null === LC) throw new Error(`block image ${CC} has no URL`);
+           if (Fs = await this.sources.blockImageUrl(ss), null === Fs) throw new Error(`block image ${ss} has no URL`);
```

#### 412. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3801-L3802` → after: `L4024-L4025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4024-L4025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4024-L4025) · [Before (L3801-L3802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3801-L3802)

```diff
-           const DC = null !== (vC = LC) && void 0 !== vC ? vC : `block image ${CC}`;
-           this.warned.has(DC) || (this.warned.add(DC), this.warn(`sun shadow plane texture ${DC} didn't load: its blocks cast no shadow`, bC))
+           const Qs = null !== (vs = Fs) && void 0 !== vs ? vs : `block image ${ss}`;
+           this.warned.has(Qs) || (this.warned.add(Qs), this.warn(`sun shadow plane texture ${Qs} didn't load: its blocks cast no shadow`, Us))
```

#### 413. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3804-L3815` → after: `L4027-L4038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4027-L4038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4027-L4038) · [Before (L3804-L3815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3804-L3815)

```diff
-         this.uQ || this.session.setSunShadowTexture(CC, DC, null !== (lC = null === (oC = KC) || void 0 === oC ? void 0 : oC.width) && void 0 !== lC ? lC : 0, null !== (aC = null === (PC = KC) || void 0 === PC ? void 0 : PC.height) && void 0 !== aC ? aC : 0, null === (AC = KC) || … [truncated]
-       }
-     }
-     var QP = lC(38135),
-       rP = lC(38350),
-       yP = lC(43307),
-       iP = lC(43311),
-       XP = lC(38353),
-       RP = lC(38355),
-       EP = lC(35903),
-       xP = lC(35696),
-       nP = lC(43324);
+         this.nO || this.session.setSunShadowTexture(ss, Qs, null !== (fs = null === (Ts = ls) || void 0 === Ts ? void 0 : Ts.width) && void 0 !== fs ? fs : 0, null !== (ws = null === (Ds = ls) || void 0 === Ds ? void 0 : Ds.height) && void 0 !== ws ? ws : 0, null === (Ks = ls) || … [truncated]
+       }
+     }
+     var yD = fs(38090),
+       eD = fs(38303),
+       nD = fs(43198),
+       ND = fs(43205),
+       cD = fs(38307),
+       GD = fs(38312),
+       jD = fs(35797),
+       CD = fs(35594),
+       kD = fs(43218);
```

#### 414. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3818-L3820` → after: `L4041-L4043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4041-L4043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4041-L4043) · [Before (L3818-L3820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3818-L3820)

```diff
-     const jP = new Set([...xP.b, "sceneDownload"]);
-     var SP = lC(38179),
-       BP = lC(43202);
+     const LD = new Set([...CD.d, "sceneDownload"]);
+     var dD = fs(38130),
+       tD = fs(43086);
```

#### 415. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3872` → after: `L4095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4095) · [Before (L3872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3872)

```diff
-     var TP = lC(43329);
+     var ID = fs(43222);
```

#### 416. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3878` → after: `L4101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4101) · [Before (L3878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3878)

```diff
-         aux: Bl.$b.AdStart | (CC ? Bl.$b.PreventMovement : 0),
+         aux: tf.jc.AdStart | (ss ? tf.jc.PreventMovement : 0),
```

#### 417. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3882-L3884` → after: `L4105-L4107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4105-L4107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4105-L4107) · [Before (L3882-L3884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3882-L3884)

```diff
-     var eP = lC(35663),
-       qP = lC(4159),
-       tP = lC(326);
+     var mD = fs(35562),
+       iD = fs(4169),
+       VD = fs(295);
```

#### 418. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3886` → after: `L4109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4109) · [Before (L3886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3886)

```diff
-     var JP = lC(43335);
+     var zD = fs(43228);
```

#### 419. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3905-L3906` → after: `L4128-L4129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4128-L4129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4128-L4129) · [Before (L3905-L3906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3905-L3906)

```diff
-           own: CC.includes(yo.c),
-           oneShot: CC.includes(yo.g)
+           own: ss.includes(nT.e),
+           oneShot: ss.includes(nT.h)
```

#### 420. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3916` → after: `L4139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4139) · [Before (L3916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3916)

```diff
-         })), this.channel = (null !== (DC = CC.openChannel) && void 0 !== DC ? DC : yo.x)(), null !== this.channel && (this.channel.onmessage = () => {
+         })), this.channel = (null !== (Qs = ss.openChannel) && void 0 !== Qs ? Qs : nT.x)(), null !== this.channel && (this.channel.onmessage = () => {
```

#### 421. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3928-L3929` → after: `L4151-L4152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4151-L4152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4151-L4152) · [Before (L3928-L3929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3928-L3929)

```diff
-           })).catch((CC => (null !== DC && (0, yo.q)(DC), lC(CC), null)))
-         }((() => this.host.load(DC).then((CC => (CC.setGamePackConfirm(this.confirm), this.landed = CC, CC)))), DC ? this.host.store : null, this.host.Pc), this.landRequest(this.requested), this.requested
+           })).catch((ss => (null !== Qs && (0, nT.r)(Qs), fs(ss), null)))
+         }((() => this.host.load(Qs).then((ss => (ss.setGamePackConfirm(this.confirm), this.landed = ss, ss)))), Qs ? this.host.store : null, this.host.KH), this.landRequest(this.requested), this.requested
```

#### 422. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3937` → after: `L4160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4160) · [Before (L3937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3937)

```diff
-           return null !== (CC = this.requested) && void 0 !== CC ? CC : null
+           return null !== (ss = this.requested) && void 0 !== ss ? ss : null
```

#### 423. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3945-L3949` → after: `L4168-L4172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4168-L4172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4168-L4172) · [Before (L3945-L3949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3945-L3949)

```diff
-     var VP = lC(38233),
-       HP = lC(5571),
-       WP = lC(38432),
-       mP = lC(40037);
-     const fP = sl.hb + 1,
+     var gD = fs(38180),
+       bD = fs(5572),
+       WD = fs(38397),
+       XD = fs(39950);
+     const RD = Jf.jb + 1,
```

#### 424. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3953` → after: `L4176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4176) · [Before (L3953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3953)

```diff
-         this.log = CC, this.take = DC, this.eK = [], this.unshown = new Map, this.latest = new Map
+         this.log = ss, this.take = Qs, this.Vl = [], this.unshown = new Map, this.latest = new Map
```

#### 425. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3957-L3960` → after: `L4180-L4183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4180-L4183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4180-L4183) · [Before (L3957-L3960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3957-L3960)

```diff
-         lC.length >= sl.fb && lC[0] > 0 && (0, Vo.m)("remesh", `${lC[0]} core records lost to a full log`);
-         const oC = this.eK;
-         for (let aC = sl.fb; aC + sl.hb <= lC.length; aC += sl.hb) {
-           for (let CC = aC; CC < aC + sl.hb; CC++) oC.push(lC[CC]);
+         fs.length >= Jf.ib && fs[0] > 0 && (0, YT.j)("remesh", `${fs[0]} core records lost to a full log`);
+         const Ts = this.Vl;
+         for (let ws = Jf.ib; ws + Jf.jb <= fs.length; ws += Jf.jb) {
+           for (let ss = ws; ss < ws + Jf.jb; ss++) Ts.push(fs[ss]);
```

#### 426. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3970-L3971` → after: `L4193-L4194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4193-L4194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4193-L4194) · [Before (L3970-L3971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3970-L3971)

```diff
-         const oC = this.eK,
-           aC = (0, mP.e)(oC[CC + 1], oC[CC + 2], oC[CC + 3]),
+         const Ts = this.Vl,
+           ws = (0, XD.f)(Ts[ss + 1], Ts[ss + 2], Ts[ss + 3]),
```

#### 427. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3973` → after: `L4196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4196) · [Before (L3973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3973)

```diff
-           AC = oC[CC + sl.hb];
+           Ks = Ts[ss + Jf.jb];
```

#### 428. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3979` → after: `L4202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4202) · [Before (L3979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L3979)

```diff
-             this.latest.set(aC, PC), this.log.sent(aC, PC, oC[CC + 5], oC[CC + 6], oC[CC + 7], null !== (lC = this.unshown.get(aC)) && void 0 !== lC ? lC : mP.d, AC);
+             this.latest.set(ws, Ds), this.log.sent(ws, Ds, Ts[ss + 5], Ts[ss + 6], Ts[ss + 7], null !== (fs = this.unshown.get(ws)) && void 0 !== fs ? fs : XD.d, Ks);
```

#### 429. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4002` → after: `L4225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4225) · [Before (L4002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4002)

```diff
-             console.warn(`[debug:remesh] unknown core record kind ${oC[CC]}`)
+             console.warn(`[debug:remesh] unknown core record kind ${Ts[ss]}`)
```

#### 430. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4014-L4015` → after: `L4237-L4238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4237-L4238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4237-L4238) · [Before (L4014-L4015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4014-L4015)

```diff
-     var YP = lC(4682),
-       NP = lC(41943);
+     var sK = fs(4689),
+       QK = fs(41804);
```

#### 431. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4021` → after: `L4244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4244) · [Before (L4021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4021)

```diff
-         this.options = CC, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.eK = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = … [truncated]
+         this.options = ss, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.Vl = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = … [truncated]
```

#### 432. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4024-L4025` → after: `L4247-L4248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4247-L4248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4247-L4248) · [Before (L4024-L4025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4024-L4025)

```diff
-         if (!(this.gone || null === this.worker && null === this.eK))
-           if (CC === Bl.Vd.WorldgenSeed) {
+         if (!(this.gone || null === this.worker && null === this.Vl))
+           if (ss === tf.je.WorldgenSeed) {
```

#### 433. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4036` → after: `L4259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4259) · [Before (L4036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4036)

```diff
-           } else if (CC === Bl.Vd.Generate) {
+           } else if (ss === tf.je.Generate) {
```

#### 434. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4038-L4039` → after: `L4261-L4262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4261-L4262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4261-L4262) · [Before (L4038-L4039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4038-L4039)

```diff
-           const CC = new DataView(DC.buffer, DC.byteOffset, Bl.Rd),
-             oC = null !== (lC = this.pool.pop()) && void 0 !== lC ? lC : new ArrayBuffer(8192);
+           const ss = new DataView(Qs.buffer, Qs.byteOffset, tf.be),
+             Ts = null !== (fs = this.pool.pop()) && void 0 !== fs ? fs : new ArrayBuffer(8192);
```

#### 435. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4054` → after: `L4277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4277) · [Before (L4054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4054)

```diff
-         this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, Bl.Ud.WorldgenStarted, 0, 0, DA)))
+         this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, tf.fe.WorldgenStarted, 0, 0, wK)))
```

#### 436. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4062` → after: `L4285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4285) · [Before (L4062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4062)

```diff
-         null !== this.eK ? this.eK.push({
+         null !== this.Vl ? this.Vl.push({
```

#### 437. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4071` → after: `L4294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4294) · [Before (L4071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4071)

```diff
-         this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.eK ??= [])
+         this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.Vl ??= [])
```

#### 438. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4095` → after: `L4318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4318) · [Before (L4095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4095)

```diff
-           return console.warn("[bloxd-wasm-client] the world-gen worker did not start", aC), this.lastLoss = `it did not start (${String(aC)})`, void this.start()
+           return console.warn("[bloxd-wasm-client] the world-gen worker did not start", ws), this.lastLoss = `it did not start (${String(ws)})`, void this.start()
```

#### 439. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4109` → after: `L4332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4332) · [Before (L4109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4109)

```diff
-             kc: oC.c.kc
+             BH: Ts.i.BH
```

#### 440. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4112` → after: `L4335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4335) · [Before (L4112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4112)

```diff
-           return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", aC), this.lastLoss = `it could not be sent the module (${String(aC)})`, lC.terminate(), this.worker = null, void this.start()
+           return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", ws), this.lastLoss = `it could not be sent the module (${String(ws)})`, fs.terminate(), this.worker = null, void this.start()
```

#### 441. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4114-L4115` → after: `L4337-L4338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4337-L4338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4337-L4338) · [Before (L4114-L4115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4114-L4115)

```diff
-         this.watch = new CP.g(CP.f, (CC => {
-           this.lose((0, CP.j)(CC), (() => {
+         this.watch = new TD.i(TD.g, (ss => {
+           this.lose((0, TD.l)(ss), (() => {
```

#### 442. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4124` → after: `L4347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4347) · [Before (L4124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4124)

```diff
-             const DC = this.eK;
+             const Qs = this.Vl;
```

#### 443. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4126` → after: `L4349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4349) · [Before (L4126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4126)

```diff
-               this.coreWaits = !1, this.options.write(0, Bl.Ud.WorldgenStarted, 0, 0, DA);
+               this.coreWaits = !1, this.options.write(0, tf.fe.WorldgenStarted, 0, 0, wK);
```

#### 444. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4129` → after: `L4352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4352) · [Before (L4129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4129)

```diff
-             this.eK = null;
+             this.Vl = null;
```

#### 445. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4145` → after: `L4368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4368) · [Before (L4145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4145)

```diff
-             this.generated = !0, DC.status !== Bl.wb.Trapped && (this.startsWithoutResult = 0), this.options.write(DC.ticket, Bl.Ud.WorldgenResult, DC.status, DC.workerUs, new Uint8Array(DC.bytes, 0, DC.len)), this.recycle(DC.bytes), DC.spare && this.recycle(DC.spare)
+             this.generated = !0, Qs.status !== tf.tb.Trapped && (this.startsWithoutResult = 0), this.options.write(Qs.ticket, tf.fe.WorldgenResult, Qs.status, Qs.workerUs, new Uint8Array(Qs.bytes, 0, Qs.len)), this.recycle(Qs.bytes), Qs.spare && this.recycle(Qs.spare)
```

#### 446. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4149` → after: `L4372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4372) · [Before (L4149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4149)

```diff
-         console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${CC}`), this.lastLoss = CC, this.endWorker(), this.gone || (DC ? DC() : this.options.onWorkerLost(CC, this.generated), this.dropHeld(), this.eK = null, this.options.write(0, Bl.Ud.WorldgenLost, Bl.Zd.Lost,  … [truncated]
+         console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${ss}`), this.lastLoss = ss, this.endWorker(), this.gone || (Qs ? Qs() : this.options.onWorkerLost(ss, this.generated), this.dropHeld(), this.Vl = null, this.options.write(0, tf.fe.WorldgenLost, tf.ne.Lost,  … [truncated]
```

#### 447. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4152` → after: `L4375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4375) · [Before (L4152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4152)

```diff
-         this.gone = !0, this.dropHeld(), this.options.write(0, Bl.Ud.WorldgenLost, Bl.Zd.Gone, 0, DA)
+         this.gone = !0, this.dropHeld(), this.options.write(0, tf.fe.WorldgenLost, tf.ne.Gone, 0, wK)
```

#### 448. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4159` → after: `L4382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4382) · [Before (L4159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4159)

```diff
-         if (null !== this.eK) {
+         if (null !== this.Vl) {
```

#### 449. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4163-L4164` → after: `L4386-L4387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4386-L4387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4386-L4387) · [Before (L4163-L4164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4163-L4164)

```diff
-             of this.eK) "generate" === CC.type && this.recycle(CC.bytes);
-           this.eK.length = 0
+             of this.Vl) "generate" === ss.type && this.recycle(ss.bytes);
+           this.Vl.length = 0
```

#### 450. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4171-L4176` → after: `L4394-L4399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4394-L4399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4394-L4399) · [Before (L4171-L4176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4171-L4176)

```diff
-     var oA = lC(39822),
-       aA = lC(68),
-       PA = lC(2607),
-       AA = lC(43174),
-       KA = lC(43337),
-       LA = lC(38297);
+     var KK = fs(39746),
+       lK = fs(45),
+       FK = fs(2487),
+       vK = fs(43053),
+       UK = fs(43232),
+       HK = fs(38251);
```

#### 451. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4230` → after: `L4453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4453) · [Before (L4230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4230)

```diff
-       const lC = (0, ma.k)(ma.W, iA, [XA(CC, DC)]);
+       const fs = (0, Xw.n)(Xw.R, NK, [cK(ss, Qs)]);
```

#### 452. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4239` → after: `L4462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4462) · [Before (L4239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4239)

```diff
-       const oC = (0, ma.k)(ma.W, rA, [XA(CC, DC)]),
+       const Ts = (0, Xw.n)(Xw.R, eK, [cK(ss, Qs)]),
```

#### 453. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4263` → after: `L4486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4486) · [Before (L4263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4263)

```diff
-         LC = (0, ma.k)(ma.W, oC, [CC]);
+         Fs = (0, Xw.n)(Xw.R, Ts, [ss]);
```

#### 454. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4265` → after: `L4488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4488) · [Before (L4265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4265)

```diff
-         const lC = (0, ma.k)(ma.W, aC, [LC[0]]),
+         const fs = (0, Xw.n)(Xw.R, ws, [Fs[0]]),
```

#### 455. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4270-L4272` → after: `L4493-L4495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4493-L4495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4493-L4495) · [Before (L4270-L4272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4270-L4272)

```diff
-             DC = (0, ma.k)(ma.W, vA, [LC[0]]),
-             oC = null !== (0, ma.k)(ma.W, bA, [CC]) ? CC : null === DC ? null : DC[1],
-             aC = null === oC ? null : (0, ma.k)(ma.W, PC, [oC]);
+             Qs = (0, Xw.n)(Xw.R, aK, [Fs[0]]),
+             Ts = null !== (0, Xw.n)(Xw.R, BK, [ss]) ? ss : null === Qs ? null : Qs[1],
+             ws = null === Ts ? null : (0, Xw.n)(Xw.R, Ds, [Ts]);
```

#### 456. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4275` → after: `L4498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4498) · [Before (L4275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4275)

```diff
-         null !== lC && (null === AC ? AC = lC[0] : null === KC && lC[0] !== AC && (KC = 0 === cA(lC[0], aA.e) ? RA(LC[0], lC) : lC[0])), LC = (0, ma.k)(ma.W, oC, [CC])
+         null !== fs && (null === Ks ? Ks = fs[0] : null === ls && fs[0] !== Ks && (ls = 0 === OK(fs[0], lK.e) ? GK(Fs[0], fs) : fs[0])), Fs = (0, Xw.n)(Xw.R, Ts, [ss])
```

#### 457. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4277` → after: `L4500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4500) · [Before (L4277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4277)

```diff
-       return null !== (lC = KC) && void 0 !== lC ? lC : null === AC ? "none" : "own"
+       return null !== (fs = ls) && void 0 !== fs ? fs : null === Ks ? "none" : "own"
```

#### 458. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4282-L4283` → after: `L4505-L4506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4505-L4506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4505-L4506) · [Before (L4282-L4283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4282-L4283)

```diff
-       const lC = (0, ma.k)(ma.W, nA, [DC]);
-       return null === lC ? CC : CC + ":" + lC[1] + ":" + lC[2]
+       const fs = (0, Xw.n)(Xw.R, kK, [Qs]);
+       return null === fs ? ss : ss + ":" + fs[1] + ":" + fs[2]
```

#### 459. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4292` → after: `L4515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4515) · [Before (L4292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4292)

```diff
-         AC = (0, ma.k)(ma.W, DC, [CC]);
+         Ks = (0, Xw.n)(Xw.R, Qs, [ss]);
```

#### 460. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4294-L4296` → after: `L4517-L4519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4517-L4519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4517-L4519) · [Before (L4294-L4296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4294-L4296)

```diff
-         const KC = (0, ma.k)(ma.W, lC, [AC[0]]),
-           LC = null === KC ? (0, ma.k)(ma.W, vA, [AC[0]]) : null,
-           vC = null !== LC && null !== (0, ma.k)(ma.W, bA, [LC[1]]) && 0 !== cA(LC[1], "wasm:") ? LC[1] : null;
+         const ls = (0, Xw.n)(Xw.R, fs, [Ks[0]]),
+           Fs = null === ls ? (0, Xw.n)(Xw.R, aK, [Ks[0]]) : null,
+           vs = null !== Fs && null !== (0, Xw.n)(Xw.R, BK, [Fs[1]]) && 0 !== OK(Fs[1], "wasm:") ? Fs[1] : null;
```

#### 461. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4323` → after: `L4546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4546) · [Before (L4323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4323)

```diff
-         AC = (0, ma.k)(ma.W, DC, [CC])
+         Ks = (0, Xw.n)(Xw.R, Qs, [ss])
```

#### 462. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4333` → after: `L4556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4556) · [Before (L4333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4333)

```diff
-       return (0, oA.g)(function(CC) {
+       return (0, KK.h)(function(ss) {
```

#### 463. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4337` → after: `L4560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4560) · [Before (L4337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4337)

```diff
-         for (let aC = 0; aC <= lC; aC++) DC ^= aC === lC ? CC.length : (0, ma.k)(ma.hb, CC, [aC]), DC = DC + (DC << 1) + (DC << 4) + (DC << 7) + (DC << 8) + (DC << 24) >>> 0;
+         for (let ws = 0; ws <= fs; ws++) Qs ^= ws === fs ? ss.length : (0, Xw.n)(Xw._, ss, [ws]), Qs = Qs + (Qs << 1) + (Qs << 4) + (Qs << 7) + (Qs << 8) + (Qs << 24) >>> 0;
```

#### 464. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4366` → after: `L4589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4589) · [Before (L4366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4366)

```diff
-                 case Bl.nc.StackCheck:
+                 case tf.vc.StackCheck:
```

#### 465. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4368` → after: `L4591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4591) · [Before (L4368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4368)

```diff
-                 case Bl.nc.ConfirmMesh:
+                 case tf.vc.ConfirmMesh:
```

#### 466. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4370` → after: `L4593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4593) · [Before (L4370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4370)

```diff
-                 case Bl.nc.IndexPassReplaced:
+                 case tf.vc.IndexPassReplaced:
```

#### 467. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4372` → after: `L4595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4595) · [Before (L4372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4372)

```diff
-                 case Bl.nc.ProductSubChanged:
+                 case tf.vc.ProductSubChanged:
```

#### 468. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4374-L4378` → after: `L4597-L4601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4597-L4601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4597-L4601) · [Before (L4374-L4378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4374-L4378)

```diff
-                 case Bl.nc.RenderStatus:
-                   return DC.CK();
-                 case Bl.nc.Held:
-                   return DC.eK();
-                 case Bl.nc.PlayerKilledSubs:
+                 case tf.vc.RenderStatus:
+                   return Qs.wl();
+                 case tf.vc.Held:
+                   return Qs.Vl();
+                 case tf.vc.PlayerKilledSubs:
```

#### 469. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4380` → after: `L4603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4603) · [Before (L4380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4380)

```diff
-                 case Bl.bb: {
+                 case tf.Z: {
```

#### 470. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4382` → after: `L4605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4605) · [Before (L4382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4382)

```diff
-                   return null === lC ? 0 : (0, ma.k)(ma.x, ma.ob, [lC, new ma.c((0, ma.I)(CC()), oC, aC)]).written
+                   return null === fs ? 0 : (0, Xw.n)(Xw.u, Xw.ab, [fs, new Xw.e((0, Xw.D)(ss()), Ts, ws)]).written
```

#### 471. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4387-L4575` → after: `L4610-L4654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4610-L4654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4610-L4654) · [Before (L4387-L4575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4387-L4575)

```diff
-             })(lC, oC, aC)
-           } catch {
-             return Bl.ec
-           }
-         }
-       }
-     }
-     class TA {
-       constructor(CC) {
-         this.write = CC, this.flagsWritten = 0, this.written = (0, ma.o)(null)
-       }
-       jc(CC) {
-         let {
-           flags: DC,
-           values: lC
-         } = CC;
- ... (173 more removed lines; see GitHub link above)
+             })(fs, Ts, ws)
+           } catch {
+             return tf.oc
+           }
+         }
+       }
+     }
+     class IK {
+       constructor(ss) {
+         this.write = ss, this.flagsWritten = 0, this.written = (0, Xw.r)(null)
+       }
+       kH(ss) {
+         let {
+           flags: Qs,
+           values: fs
+         } = ss;
+ ... (29 more added lines; see GitHub link above)
```

#### 472. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4577-L4581` → after: `L4656-L4658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4656-L4658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4656-L4658) · [Before (L4577-L4581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4577-L4581)

```diff
-               function KC(...DC) {
-                 if (DC[eA[0]] = eA[1], CC[eA[37]] >= CC[eA[2]]) throw Error(eA[56]);
-                 if (tA(DC[eA[28]] = CC[eA[21]][CC[eA[37]]] & eA[57], CC[eA[37]]++), (DC[eA[28]] & eA[55]) == eA[51]) return DC[eA[28]] & eA[50];
-                 throw Error(eA[61])
-               }
+     function iK(ss, Qs, fs) {
+       if (ss === mK[36]) return Qs + fs
+     }
```

#### 473. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4583-L4597` → after: `L4660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4660) · [Before (L4583-L4597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4583-L4597)

```diff
-               function LC(...DC) {
-                 if (tA(DC[eA[0]] = eA[1], DC[-eA[4]] = eA[5], DC[eA[59]] = eA[5], DC[eA[28]] = eA[5], DC[-eA[64]] = eA[5], DC[eA[54]] = eA[5]), CC[eA[37]] > CC[eA[2]]) throw Error(eA[56]);
-                 if (CC[eA[37]] == CC[eA[2]]) return eA[16];
-                 if (tA(DC[-eA[4]] = CC[eA[21]][CC[eA[37]]] & eA[57], CC[eA[37]]++), (DC[-eA[4]] & eA[51]) == eA[1]) return DC[-eA[4]];
-                 if ((DC[-eA[4]] & eA[58]) == eA[55]) {
-                   if (tA(DC[eA[59]] = KC(), DC[eA[54]] = (DC[-eA[4]] & eA[60]) << eA[48] | DC[eA[59]]), DC[eA[54]] >= eA[51]) return DC[eA[54]];
-                   throw Error(eA[61])
-                 }
-                 if ((DC[-eA[4]] & eA[62]) == eA[58]) {
-                   if (tA(DC[eA[59]] = KC(), DC[eA[28]] = KC(), DC[eA[54]] = (DC[-eA[4]] & eA[63]) << eA[49] | DC[eA[59]] << eA[48] | DC[eA[28]]), DC[eA[54]] >= eA[98]) return oC(DC[eA[54]]), DC[eA[54]];
-                   throw Error(eA[61])
-                 }
-                 if ((DC[-eA[4]] & eA[99]) == eA[62] && (tA(DC[eA[59]] = KC(), DC[eA[28]] = KC(), DC[-eA[64]] = KC(), DC[eA[54]] = (DC[-eA[4]] & eA[65]) << eA[66] | DC[eA[59]] << eA[49] | DC[eA[28]] << eA[48] | DC[-eA[64]]), DC[eA[54]] >= eA[42] && DC[eA[54]] <= eA[100])) return D … [truncated]
-                 throw Error(eA[101])
-               }
+     function VK() {}
```

#### 474. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4599-L4602` → after: `L4662-L4696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4662-L4696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4662-L4696) · [Before (L4599-L4602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4599-L4602)

```diff
-               function vC(...oC) {
-                 for (tA(oC[eA[0]] = eA[4], CC[eA[21]] = DC(oC[eA[1]]), CC[eA[2]] = CC[eA[21]].length, CC[eA[37]] = eA[1], oC[eA[4]] = [], oC[eA[3]] = eA[5]);
-                   (oC[eA[3]] = LC()) !== eA[16];) oC[eA[4]].push(oC[eA[3]]);
-                 return lC(oC[eA[4]])
+     function EK() {
+       EK = function() {}
+     }
+     qK = function(ss) {
+       let Qs = arguments[mK[0]] > mK[2] && arguments[mK[2]] !== mK[17] ? arguments[mK[2]] : () => ("pysRd5" in VK && function(...ss) {
+           ss[mK[0]] = mK[1]
+         }(), mK[18]),
+         fs = arguments[mK[0]] > mK[8] && arguments[mK[8]] !== mK[17] ? arguments[mK[8]] : mK[18],
+         Ts = arguments[mK[0]] > mK[13] && arguments[mK[13]] !== mK[17] ? arguments[mK[13]] : "";
+       const ws = window,
+         Ds = (0, Xw[mK[19]])("RXJyb3" + mK[107]),
+         Ks = (0, Xw[mK[19]])("c3RhY2" + mK[20]),
+         ls = (0, Xw[mK[19]])("Y2FwdHVyZVN0YWNrVHJhY2U="),
+         vs = (0, Xw[mK[19]])("c3RhY2tUcmFjZUxpbWl0"),
+         Us = (0, Xw[mK[19]])("bmF0aXZl"),
+         Hs = [(0, Xw[mK[19]])("bWFpbi5qcw=="), (0, Xw[mK[19]])("aW5kZXguanM="), (0, Xw[mK[19]])("dXNlcnNjcmlwdA=="), (0, Xw[mK[19]])("Y29udGVudC5q" + mK[21]), (0, Xw[mK[19]])("b3B0aW9ucy5q" + mK[21]), (0, Xw[mK[19]])("cG9wdXAuanM="), (0, Xw[mK[19]])("LnVzZXIuanM="), (0, Xw[mK[19] … [truncated]
+ ... (19 more added lines; see GitHub link above)
```

#### 475. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4604-L4605` → after: `L4698-L4699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4698-L4699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4698-L4699) · [Before (L4604-L4605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4604-L4605)

```diff
-               tA(CC[eA[0]] = eA[4], CC[-eA[43]] = String.fromCharCode), tA(CC[eA[21]] = eA[5], CC[eA[2]] = eA[5], CC[eA[37]] = eA[5]), tA(CC[eA[1]].version = eA[102], CC[eA[1]].encode = AC, CC[eA[1]].decode = vC)
-             }(typeof exports === eA[103] + eA[104] ? this.utf8 = {} : exports)
+               return mK[29]
+             }, console.log(ss[mK[28]]))
```

#### 476. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4607-L4615` → after: `L4701-L4709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4701-L4709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4701-L4709) · [Before (L4607-L4615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4607-L4615)

```diff
-           try {
-             return CC[eA[1]]()
-           } catch {
-             return eA[5]
-           }
-         },
-         nC = (...CC) => {
-           CC[eA[0]] = eA[4];
-           try {
+           let Qs = arguments[mK[0]] > mK[2] && arguments[mK[2]] !== mK[17] ? arguments[mK[2]] : mK[14];
+           const fs = ws[Ds],
+             Ts = fs;
+           Ts[vs] < mK[30] && (Ts[vs] = mK[30]);
+           let Fs = "string" === typeof(Us = (new fs)[Ks]) ? Us : `${Us}`;
+           var Us;
+           const as = {},
+             Bs = Ts[ls];
+           if (typeof Bs === mK[100] + mK[101]) {
```

#### 477. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4617` → after: `L4711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4711) · [Before (L4617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4617)

```diff
-               tA(CC[eA[0]] = eA[1], CC[eA[37]] = eA[67] + eA[68] + eA[69], CC[-eA[74]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)" + eA[70], CC[eA[8]] = eA[71] + eA[72] + eA[73] + eA[27], CC[eA[37]].match(CC[-eA[74]] + CC[eA[8]]))
+               ss[mK[0]] = mK[1]
```

#### 478. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4619-L4621` → after: `L4713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4713) · [Before (L4619-L4621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4619-L4621)

```diff
-             return "aCls5r" + eA[13] in qA && DC(), CC[eA[1]](), eA[36]
-           } catch {
-             return eA[16]
+             "nAIPQY" in VK && Ms(), (0, Xw[mK[102]])(Bs, fs, [as])
```

#### 479. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4623-L4637` → after: `L4715-L4716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4715-L4716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4715-L4716) · [Before (L4623-L4637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4623-L4637)

```diff
-         },
-         wC = (eA[1], ma[eA[13]])("a29qbzYzb25i"),
-         uC = (eA[1], ma[eA[75]])(eA[12]);
-       let jC = eA[12],
-         SC = eA[16],
-         BC = eA[16];
-       const sC = (eA[1], ma[eA[75]])(eA[12]);
-       let ZC = eA[1];
-       const UC = (eA[1], ma[eA[75]])(eA[12]);
-       let TC = eA[1];
-       const dC = (eA[1], ma[eA[75]])(eA[12]);
-       let MC = eA[16],
-         IC = eA[16];
-       const eC = (...DC) => {
-           if (DC[eA[0]] = eA[3], DC[eA[1]] === CC) {
+           let Os = as[Ks];
+           if (Qs) {
```

#### 480. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4639-L4650` → after: `L4718-L4722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4718-L4722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4718-L4722) · [Before (L4639-L4650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4639-L4650)

```diff
-               tA(CC[eA[0]] = eA[1], CC[-eA[78]] = function(...DC) {
-                 return DC[eA[0]] = eA[3], CC[-eA[76]]({}, DC[eA[1]], DC[eA[4]])
-               }, CC[-eA[76]] = function(...DC) {
-                 if (tA(DC[eA[0]] = eA[2], DC[-eA[62]] = {}), DC[eA[1]][DC[eA[4]] + DC[eA[3]]] !== eA[5]) return DC[eA[1]][DC[eA[4]] + DC[eA[3]]];
-                 if (DC[eA[4]] === DC[eA[3]]) return eA[36];
-                 for (DC[eA[21]] = eA[1]; DC[eA[21]] < DC[eA[4]].length; DC[eA[21]]++) DC[-eA[62]][DC[eA[4]][DC[eA[21]]]] === eA[5] && (DC[-eA[62]][DC[eA[4]][DC[eA[21]]]] = eA[1]), DC[-eA[62]][DC[eA[3]][DC[eA[21]]]] === eA[5] && (DC[-eA[62]][DC[eA[3]][DC[eA[21]]]] = eA[1]), tA(DC[ … [truncated]
-                 for (DC[eA[38]] in DC[-eA[62]])
-                   if (DC[-eA[62]][DC[eA[38]]] !== eA[1]) return DC[eA[1]][DC[eA[4]] + DC[eA[3]]] = eA[16], eA[16];
-                 for (DC[eA[77]] = eA[4]; DC[eA[77]] < DC[eA[4]].length; DC[eA[77]]++)
-                   if (CC[-eA[76]](DC[eA[1]], DC[eA[4]].substr(eA[1], DC[eA[77]]), DC[eA[3]].substr(eA[1], DC[eA[77]])) && CC[-eA[76]](DC[eA[1]], DC[eA[4]].substr(DC[eA[77]]), DC[eA[3]].substr(DC[eA[77]])) || CC[-eA[76]](DC[eA[1]], DC[eA[4]].substr(eA[1], DC[eA[77]]), DC[eA[3]].su … [truncated]
-                 return DC[eA[1]][DC[eA[4]] + DC[eA[3]]] = eA[16], eA[16]
-               }, console.log(CC[-eA[78]]))
+               EK(ss[mK[0]] = mK[1], ss[mK[33]] = function(...ss) {
+                 for (EK(ss[mK[0]] = mK[2], ss[mK[2]] = ss[mK[1]].length, ss[-mK[11]] = [], ss[mK[10]] = mK[1]), ss[mK[5]] = mK[1]; ss[mK[5]] < ss[mK[2]]; ss[mK[5]]++) ss[-mK[11]].push(ss[mK[5]] !== mK[1] && ss[mK[1]][ss[mK[5]]] > ss[mK[1]][ss[mK[5]] - mK[2]] ? ss[-mK[11]][ss[mK[5 … [truncated]
+                 for (ss[-mK[32]] = ss[mK[2]] - mK[2]; ss[-mK[32]] >= mK[1]; ss[-mK[32]]--) ss[-mK[32]] !== ss[mK[2]] - mK[2] && ss[mK[1]][ss[-mK[32]]] > ss[mK[1]][ss[-mK[32]] + mK[2]] && (ss[-mK[11]][ss[-mK[32]]] = Math.max(ss[-mK[11]][ss[-mK[32]]], ss[-mK[11]][ss[-mK[32]] + mK[2 … [truncated]
+                 return ss[mK[10]]
+               }, console.log(ss[mK[33]]))
```

#### 481. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4652-L4708` → after: `L4724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4724) · [Before (L4652-L4708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4652-L4708)

```diff
-             if ("KDizuux" in qA && PC(), jC === eA[12]) {
-               function AC() {
-                 ! function(...CC) {
-                   function DC(...CC) {
-                     for (tA(CC[eA[0]] = eA[4], CC[eA[4]] = [], CC[-eA[80]] = eA[1], CC[eA[28]] = CC[eA[1]].length, CC[eA[21]] = eA[5], CC[eA[54]] = eA[5]); CC[-eA[80]] < CC[eA[28]];) tA(CC[eA[21]] = CC[eA[1]].charCodeAt(CC[-eA[80]]++), CC[eA[21]] >= eA[45] && CC[eA[21]] <= eA[81] … [truncated]
-                     return CC[eA[4]]
-                   }
- 
-                   function lC(...CC) {
-                     if (CC[eA[0]] = eA[4], CC[eA[1]] >= eA[45] && CC[eA[1]] <= eA[87]) throw Error(eA[88] + eA[89] + eA[90] + CC[eA[1]].toString(eA[91]).toUpperCase() + " is not a scalar valu" + eA[54])
-                   }
- 
-                   function oC(...DC) {
-                     return DC[eA[0]] = eA[3], CC[eA[86]](DC[eA[1]] >> DC[eA[4]] & eA[50] | eA[51])
-                   }
- 
- ... (41 more removed lines; see GitHub link above)
+             "EjcQuv" + mK[75] in VK && ys(), Fs = (0, lK[mK[34]])(Fs), typeof Os === mK[62] && (Os = (0, lK[mK[34]])(Os))
```

#### 482. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4710-L4711` → after: `L4726-L4727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4726-L4727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4726-L4727) · [Before (L4710-L4711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4710-L4711)

```diff
-           const lC = uC[DC[eA[1]]];
-           if (!DC[eA[4]]) {
+           const As = ss ? Hs[mK[0]] : Hs[mK[0]] - mK[2];
+           for (let es = mK[1]; es < As; es++) {
```

#### 483. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4713-L4715` → after: `L4729-L4731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4729-L4731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4729-L4731) · [Before (L4713-L4715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4713-L4715)

```diff
-               tA(CC[eA[0]] = eA[1], CC[-eA[123]] = function(...CC) {
-                 function DC(...CC) {
-                   return CC[eA[0]] = eA[3], AC(aC(KC(CC[eA[1]]), KC(CC[eA[4]])))
+               EK(ss[mK[0]] = mK[1], ss[mK[47]] = function(...ss) {
+                 function fs(ss, Qs) {
+                   return Ks(ws(ls(ss), ls(Qs)))
```

#### 484. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4719-L4725` → after: `L4735-L4741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4735-L4741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4735-L4741) · [Before (L4719-L4725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4719-L4725)

```diff
-                   return CC[eA[0]] = eA[2],
-                     function(...CC) {
-                       var DC, lC, oC, aC;
-                       for (tA(CC[eA[0]] = eA[3], CC[eA[3]] = CC[eA[4]].length, CC[eA[2]] = Array()), CC[-eA[113]] = Array(Math.ceil(CC[eA[1]].length / eA[3])), DC = eA[1]; DC < CC[-eA[113]].length; DC++) CC[-eA[113]][DC] = CC[eA[1]].charCodeAt(DC * eA[3]) << eA[105] | CC[eA[1]].c … [truncated]
-                       for (; CC[-eA[113]].length > eA[1];) {
-                         for (tA(aC = Array(), oC = eA[1]), DC = eA[1]; DC < CC[-eA[113]].length; DC++) tA(oC = (oC << eA[91]) + CC[-eA[113]][DC], lC = Math.floor(oC / CC[eA[3]]), oC -= lC * CC[eA[3]]), (aC.length > eA[1] || lC > eA[1]) && (aC[aC.length] = lC);
-                         tA(CC[eA[2]][CC[eA[2]].length] = oC, CC[-eA[113]] = aC)
+                   return ss[mK[0]] = mK[13],
+                     function(ss, Qs) {
+                       var fs, Ts, ws, Ds, Ks, ls, Fs, vs, Us = Qs.length;
+                       for (fs = Array(), Ts = Array(Math.ceil(ss.length / mK[8])), Ks = mK[1]; Ks < Ts.length; Ks++) Ts[Ks] = ss.charCodeAt(Ks * mK[8]) << mK[35] | ss.charCodeAt(Ks * mK[8] + mK[2]);
+                       for (; Ts.length > mK[1];) {
+                         for (EK(vs = Array(), Fs = mK[1]), Ks = mK[1]; Ks < Ts.length; Ks++) EK(Fs = (Fs << mK[25]) + Ts[Ks], ls = Math.floor(Fs / Us), Fs -= ls * Us), (vs.length > mK[1] || ls > mK[1]) && (vs[vs.length] = ls);
+                         EK(fs[fs.length] = Fs, Ts = vs)
```

#### 485. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4727-L4730` → after: `L4743-L4746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4743-L4746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4743-L4746) · [Before (L4727-L4730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4727-L4730)

```diff
-                       for (CC[eA[8]] = "", DC = CC[eA[2]].length - eA[4]; DC >= eA[1]; DC--) CC[eA[8]] += CC[eA[4]].charAt(CC[eA[2]][DC]);
-                       for (CC[eA[114]] = Math.ceil(CC[eA[1]].length * eA[105] / (Math.log(CC[eA[4]].length) / Math.log(eA[3]))), DC = CC[eA[8]].length; DC < CC[eA[114]]; DC++) CC[eA[8]] = CC[eA[4]][eA[1]] + CC[eA[8]];
-                       return CC[eA[8]]
-                     }(aC(KC(CC[eA[1]]), KC(CC[eA[4]])), CC[eA[3]])
+                       for (ws = "", Ks = fs.length - mK[2]; Ks >= mK[1]; Ks--) ws += Qs.charAt(fs[Ks]);
+                       for (Ds = Math.ceil(ss.length * mK[35] / (Math.log(Qs.length) / Math.log(mK[8]))), Ks = ws.length; Ks < Ds; Ks++) ws = Qs[mK[1]] + ws;
+                       return ws
+                     }(ws(ls(ss[mK[1]]), ls(ss[mK[2]])), ss[mK[8]])
```

#### 486. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4734-L4740` → after: `L4750-L4754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4750-L4754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4750-L4754) · [Before (L4734-L4740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4734-L4740)

```diff
-                   tA(CC[eA[0]] = eA[3], CC[eA[26]] = LC(CC[eA[1]])), CC[eA[26]].length > eA[91] && (CC[eA[26]] = XC(CC[eA[26]], CC[eA[1]].length * eA[105]));
-                   var DC = Array(eA[91]),
-                     lC = Array(eA[91]);
-                   for (CC[eA[37]] = eA[1]; CC[eA[37]] < eA[91]; CC[eA[37]]++) tA(DC[CC[eA[37]]] = 909522486 ^ CC[eA[26]][CC[eA[37]]], lC[CC[eA[37]]] = 1549556828 ^ CC[eA[26]][CC[eA[37]]]);
-                   return CC[-eA[106]] = XC(DC.concat(LC(CC[eA[4]])), eA[108] + CC[eA[4]].length * eA[105]), vC(XC(lC.concat(CC[-eA[106]]), function(...CC) {
-                     if (CC[eA[0]] = eA[2], CC[eA[1]] === eA[107]) return CC[eA[4]] + CC[eA[3]]
-                   }(eA[107], eA[108], 256)))
+                   EK(ss[mK[0]] = mK[8], ss[mK[28]] = Fs(ss[mK[1]])), ss[mK[28]].length > mK[25] && (ss[mK[28]] = es(ss[mK[28]], ss[mK[1]].length * mK[35]));
+                   var Qs = Array(mK[25]),
+                     fs = Array(mK[25]);
+                   for (ss[mK[4]] = mK[1]; ss[mK[4]] < mK[25]; ss[mK[4]]++) EK(Qs[ss[mK[4]]] = 909522486 ^ ss[mK[28]][ss[mK[4]]], fs[ss[mK[4]]] = 1549556828 ^ ss[mK[28]][ss[mK[4]]]);
+                   return ss[mK[10]] = es(Qs.concat(Fs(ss[mK[2]])), mK[37] + ss[mK[2]].length * mK[35]), vs(es(fs.concat(ss[mK[10]]), iK(mK[36], mK[37], mK[88])))
```

#### 487. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4744` → after: `L4758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4758) · [Before (L4744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4744)

```diff
-                   DC[eA[0]] = eA[4];
+                   fs[mK[0]] = mK[2];
```

#### 488. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4746` → after: `L4760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4760) · [Before (L4746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4746)

```diff
-                     CC[eA[26]]
+                     ss[mK[28]]
```

#### 489. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4748` → after: `L4762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4762) · [Before (L4748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4748)

```diff
-                     CC[eA[26]] = eA[1]
+                     ss[mK[28]] = mK[1]
```

#### 490. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4750-L4751` → after: `L4764-L4765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4764-L4765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4764-L4765) · [Before (L4750-L4751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4750-L4751)

```diff
-                   for (tA(DC[eA[4]] = CC[eA[26]] ? eA[109] + "6789ABCDEF" : eA[109] + "6789abcdef", DC[eA[3]] = "", DC[eA[110]] = eA[5]), DC[eA[8]] = eA[1]; DC[eA[8]] < DC[eA[1]].length; DC[eA[8]]++) tA(DC[eA[110]] = DC[eA[1]].charCodeAt(DC[eA[8]]), DC[eA[3]] += DC[eA[4]].charAt( … [truncated]
-                   return DC[eA[3]]
+                   for (EK(fs[mK[2]] = ss[mK[28]] ? mK[38] + "6789ABCDEF" : mK[38] + "6789abcdef", fs[mK[8]] = "", fs[mK[13]] = mK[17]), fs[mK[12]] = mK[1]; fs[mK[12]] < fs[mK[1]].length; fs[mK[12]]++) EK(fs[mK[13]] = fs[mK[1]].charCodeAt(fs[mK[12]]), fs[mK[8]] += fs[mK[2]].charAt … [truncated]
+                   return fs[mK[8]]
```

#### 491. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4755` → after: `L4769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4769) · [Before (L4755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4755)

```diff
-                   DC[eA[0]] = eA[4];
+                   fs[mK[0]] = mK[2];
```

#### 492. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4761-L4763` → after: `L4775-L4777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4775-L4777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4775-L4777) · [Before (L4761-L4763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4761-L4763)

```diff
-                   for (tA(DC[-eA[112]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", DC[eA[37]] = "", DC[eA[28]] = DC[eA[1]].length), DC[eA[8]] = eA[1]; DC[eA[8]] < DC[eA[28]]; DC[eA[8]] += eA[2])
-                     for (DC[eA[99]] = DC[eA[1]].charCodeAt(DC[eA[8]]) << eA[91] | (DC[eA[8]] + eA[4] < DC[eA[28]] ? DC[eA[1]].charCodeAt(DC[eA[8]] + eA[4]) << eA[105] : eA[1]) | (DC[eA[8]] + eA[3] < DC[eA[28]] ? DC[eA[1]].charCodeAt(DC[eA[8]] + eA[3]) : eA[1]), DC[eA[111]] = eA[1 … [truncated]
-                   return DC[eA[37]]
+                   for (EK(fs[mK[2]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", fs[mK[42]] = "", fs[mK[13]] = fs[mK[1]].length), fs[mK[40]] = mK[1]; fs[mK[40]] < fs[mK[13]]; fs[mK[40]] += mK[13])
+                     for (fs[mK[43]] = fs[mK[1]].charCodeAt(fs[mK[40]]) << mK[25] | (fs[mK[40]] + mK[2] < fs[mK[13]] ? fs[mK[1]].charCodeAt(fs[mK[40]] + mK[2]) << mK[35] : mK[1]) | (fs[mK[40]] + mK[8] < fs[mK[13]] ? fs[mK[1]].charCodeAt(fs[mK[40]] + mK[8]) : mK[1]), fs[mK[41]] = m … [truncated]
+                   return fs[mK[42]]
```

#### 493. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4768-L4769` → after: `L4782-L4783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4782-L4783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4782-L4783) · [Before (L4768-L4769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4768-L4769)

```diff
-                   for (tA(CC[eA[0]] = eA[4], CC[eA[4]] = "", CC[eA[3]] = -eA[4]); ++CC[eA[3]] < CC[eA[1]].length;) tA(DC = CC[eA[1]].charCodeAt(CC[eA[3]]), lC = CC[eA[3]] + eA[4] < CC[eA[1]].length ? CC[eA[1]].charCodeAt(CC[eA[3]] + eA[4]) : eA[1]), eA[45] <= DC && DC <= eA[81] & … [truncated]
-                   return CC[eA[4]]
+                   for (EK(ss[mK[0]] = mK[2], ss[mK[2]] = "", ss[mK[4]] = -mK[2]); ++ss[mK[4]] < ss[mK[1]].length;) EK(Qs = ss[mK[1]].charCodeAt(ss[mK[4]]), fs = ss[mK[4]] + mK[2] < ss[mK[1]].length ? ss[mK[1]].charCodeAt(ss[mK[4]] + mK[2]) : mK[1]), mK[69] <= Qs && Qs <= mK[70] & … [truncated]
+                   return ss[mK[2]]
```

#### 494. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4773-L4775` → after: `L4787-L4789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4787-L4789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4787-L4789) · [Before (L4773-L4775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4773-L4775)

```diff
-                   for (tA(CC[eA[0]] = eA[4], CC[eA[117]] = Array(CC[eA[1]].length >> eA[3])), CC[eA[37]] = eA[1]; CC[eA[37]] < CC[eA[117]].length; CC[eA[37]]++) CC[eA[117]][CC[eA[37]]] = eA[1];
-                   for (CC[eA[37]] = eA[1]; CC[eA[37]] < CC[eA[1]].length * eA[105]; CC[eA[37]] += eA[105]) CC[eA[117]][CC[eA[37]] >> eA[38]] |= (CC[eA[1]].charCodeAt(CC[eA[37]] / eA[105]) & eA[57]) << eA[118] - CC[eA[37]] % eA[119];
-                   return CC[eA[117]]
+                   for (EK(ss[mK[0]] = mK[2], ss[mK[52]] = Array(ss[mK[1]].length >> mK[8])), ss[mK[4]] = mK[1]; ss[mK[4]] < ss[mK[52]].length; ss[mK[4]]++) ss[mK[52]][ss[mK[4]]] = mK[1];
+                   for (ss[mK[4]] = mK[1]; ss[mK[4]] < ss[mK[1]].length * mK[35]; ss[mK[4]] += mK[35]) ss[mK[52]][ss[mK[4]] >> mK[43]] |= (ss[mK[1]].charCodeAt(ss[mK[4]] / mK[35]) & mK[50]) << mK[53] - ss[mK[4]] % mK[54];
+                   return ss[mK[52]]
```

#### 495. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4779-L4780` → after: `L4793-L4794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4793-L4794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4793-L4794) · [Before (L4779-L4780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4779-L4780)

```diff
-                   for (tA(CC[eA[0]] = eA[4], CC[-eA[120]] = ""), CC[eA[3]] = eA[1]; CC[eA[3]] < CC[eA[1]].length * eA[119]; CC[eA[3]] += eA[105]) CC[-eA[120]] += String.fromCharCode(CC[eA[1]][CC[eA[3]] >> eA[38]] >>> eA[118] - CC[eA[3]] % eA[119] & eA[57]);
-                   return CC[-eA[120]]
+                   for (EK(ss[mK[0]] = mK[2], ss[mK[2]] = ""), ss[mK[8]] = mK[1]; ss[mK[8]] < ss[mK[1]].length * mK[54]; ss[mK[8]] += mK[35]) ss[mK[2]] += String.fromCharCode(ss[mK[1]][ss[mK[8]] >> mK[43]] >>> mK[53] - ss[mK[8]] % mK[54] & mK[50]);
+                   return ss[mK[2]]
```

#### 496. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4784` → after: `L4798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4798) · [Before (L4784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4784)

```diff
-                   return CC[eA[0]] = eA[3], CC[eA[1]] >>> CC[eA[4]] | CC[eA[1]] << eA[119] - CC[eA[4]]
+                   return ss[mK[0]] = mK[8], ss[mK[1]] >>> ss[mK[2]] | ss[mK[1]] << mK[54] - ss[mK[2]]
```

#### 497. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4788` → after: `L4802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4802) · [Before (L4788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4788)

```diff
-                   return CC[eA[0]] = eA[3], CC[eA[1]] >>> CC[eA[4]]
+                   return ss[mK[0]] = mK[8], ss[mK[1]] >>> ss[mK[2]]
```

#### 498. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4791-L4792` → after: `L4805-L4806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4805-L4806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4805-L4806) · [Before (L4791-L4792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4791-L4792)

```diff
-                 function hC(...CC) {
-                   return CC[eA[0]] = eA[2], CC[eA[1]] & CC[eA[4]] ^ ~CC[eA[1]] & CC[eA[3]]
+                 function as(ss, Qs, fs) {
+                   return ss & Qs ^ ~ss & fs
```

#### 499. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4796` → after: `L4810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4810) · [Before (L4796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4796)

```diff
-                   return CC[eA[0]] = eA[2], CC[eA[1]] & CC[eA[4]] ^ CC[eA[1]] & CC[eA[3]] ^ CC[eA[4]] & CC[eA[3]]
+                   return ss[mK[0]] = mK[13], ss[mK[1]] & ss[mK[2]] ^ ss[mK[1]] & ss[mK[8]] ^ ss[mK[2]] & ss[mK[8]]
```

#### 500. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4800` → after: `L4814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4814) · [Before (L4800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4800)

```diff
-                   return CC[eA[0]] = eA[4], bC(CC[eA[1]], eA[3]) ^ bC(CC[eA[1]], eA[175]) ^ bC(CC[eA[1]], 22)
+                   return ss[mK[0]] = mK[2], Us(ss[mK[1]], mK[8]) ^ Us(ss[mK[1]], mK[138]) ^ Us(ss[mK[1]], 22)
```

#### 501. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4804` → after: `L4818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4818) · [Before (L4804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4804)

```diff
-                   return CC[eA[0]] = eA[4], bC(CC[eA[1]], eA[48]) ^ bC(CC[eA[1]], eA[174]) ^ bC(CC[eA[1]], 25)
+                   return ss[mK[0]] = mK[2], Us(ss[mK[1]], mK[44]) ^ Us(ss[mK[1]], mK[137]) ^ Us(ss[mK[1]], 25)
```

#### 502. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4807-L4808` → after: `L4821-L4822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4821-L4822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4821-L4822) · [Before (L4807-L4808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4807-L4808)

```diff
-                 function yC(...CC) {
-                   return CC[eA[0]] = eA[4], bC(CC[eA[1]], eA[65]) ^ bC(CC[eA[1]], eA[66]) ^ cC(CC[eA[1]], eA[2])
+                 function Ms(ss) {
+                   return Us(ss, mK[55]) ^ Us(ss, mK[56]) ^ Hs(ss, mK[13])
```

#### 503. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4812` → after: `L4826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4826) · [Before (L4812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4812)

```diff
-                   return CC[eA[0]] = eA[4], bC(CC[eA[1]], 17) ^ bC(CC[eA[1]], eA[121]) ^ cC(CC[eA[1]], eA[44])
+                   return ss[mK[0]] = mK[2], Us(ss[mK[1]], 17) ^ Us(ss[mK[1]], mK[58]) ^ Hs(ss[mK[1]], mK[57])
```

#### 504. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4817-L4819` → after: `L4831-L4833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4831-L4833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4831-L4833) · [Before (L4817-L4819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4817-L4819)

```diff
-                   for (tA(DC[eA[0]] = eA[3], DC[eA[3]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), DC[eA[2]] = new Array(eA[122])), tA(DC[eA[1]][DC[eA[4]] >> eA[38]] |= eA[51] << eA[118] - DC[eA[4]] % eA[119], DC[ … [truncated]
-                     for (tA(lC = DC[eA[3]][eA[1]], oC = DC[eA[3]][eA[4]], aC = DC[eA[3]][eA[3]], PC = DC[eA[3]][eA[2]], AC = DC[eA[3]][eA[21]], KC = DC[eA[3]][eA[38]], LC = DC[eA[3]][eA[48]], vC = DC[eA[3]][eA[65]]), cC = eA[1]; cC < eA[122]; cC++) tA(cC < eA[91] ? DC[eA[2]][cC]  … [truncated]
-                     tA(DC[eA[3]][eA[1]] = RC(lC, DC[eA[3]][eA[1]]), DC[eA[3]][eA[4]] = RC(oC, DC[eA[3]][eA[4]]), DC[eA[3]][eA[3]] = RC(aC, DC[eA[3]][eA[3]]), DC[eA[3]][eA[2]] = RC(PC, DC[eA[3]][eA[2]]), DC[eA[3]][eA[21]] = RC(AC, DC[eA[3]][eA[21]]), DC[eA[3]][eA[38]] = RC(KC, DC[ … [truncated]
+                   for (EK(Qs[mK[0]] = mK[8], Qs[mK[8]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), Qs[mK[47]] = new Array(mK[59])), EK(Qs[mK[1]][Qs[mK[2]] >> mK[43]] |= mK[48] << mK[53] - Qs[mK[2]] % mK[54], Qs[mK … [truncated]
+                     for (EK(fs = Qs[mK[8]][mK[1]], Ts = Qs[mK[8]][mK[2]], ws = Qs[mK[8]][mK[8]], Ds = Qs[mK[8]][mK[13]], Ks = Qs[mK[8]][mK[5]], ls = Qs[mK[8]][mK[43]], Fs = Qs[mK[8]][mK[44]], vs = Qs[mK[8]][mK[55]]), Hs = mK[1]; Hs < mK[59]; Hs++) EK(Qs[mK[47]][Hs] = Hs < mK[25]  … [truncated]
+                     EK(Qs[mK[8]][mK[1]] = ns(fs, Qs[mK[8]][mK[1]]), Qs[mK[8]][mK[2]] = ns(Ts, Qs[mK[8]][mK[2]]), Qs[mK[8]][mK[8]] = ns(ws, Qs[mK[8]][mK[8]]), Qs[mK[8]][mK[13]] = ns(Ds, Qs[mK[8]][mK[13]]), Qs[mK[8]][mK[5]] = ns(Ks, Qs[mK[8]][mK[5]]), Qs[mK[8]][mK[43]] = ns(ls, Qs[ … [truncated]
```

#### 505. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4821` → after: `L4835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4835) · [Before (L4821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4821)

```diff
-                   return DC[eA[3]]
+                   return Qs[mK[8]]
```

#### 506. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4825` → after: `L4839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4839) · [Before (L4825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4825)

```diff
-                   return tA(CC[eA[0]] = eA[3], CC[eA[26]] = (CC[eA[1]] & eA[84]) + (CC[eA[4]] & eA[84]), CC[eA[2]] = (CC[eA[1]] >> eA[91]) + (CC[eA[4]] >> eA[91]) + (CC[eA[26]] >> eA[91])), CC[eA[2]] << eA[91] | CC[eA[26]] & eA[84]
+                   return EK(ss[mK[0]] = mK[8], ss[mK[61]] = (ss[mK[1]] & mK[60]) + (ss[mK[2]] & mK[60]), ss[mK[13]] = (ss[mK[1]] >> mK[25]) + (ss[mK[2]] >> mK[25]) + (ss[mK[61]] >> mK[25])), ss[mK[13]] << mK[25] | ss[mK[61]] & mK[60]
```

#### 507. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4827` → after: `L4841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4841) · [Before (L4827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4827)

```diff
-                 return tA(CC[eA[0]] = eA[1], CC[eA[26]] = eA[1], CC[eA[4]] = ""), CC[eA[28]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -16800 … [truncated]
+                 return EK(ss[mK[0]] = mK[1], ss[mK[28]] = mK[1], ss[mK[4]] = ""), ss[mK[8]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -168007 … [truncated]
```

#### 508. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4829-L4830` → after: `L4843-L4844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4843-L4844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4843-L4844) · [Before (L4829-L4830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4829-L4830)

```diff
-                     return CC[eA[0]] = eA[4], PC(function(...CC) {
-                       return CC[eA[0]] = eA[4], vC(XC(LC(CC[eA[1]]), CC[eA[1]].length * eA[105]))
+                     return ss[mK[0]] = mK[2], Ds(function(...ss) {
+                       return ss[mK[0]] = mK[2], vs(es(Fs(ss[mK[1]]), ss[mK[1]].length * mK[35]))
```

#### 509. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4835-L4836` → after: `L4849-L4850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4849-L4850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4849-L4850) · [Before (L4835-L4836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4835-L4836)

```diff
-                   hex_hmac: function(...CC) {
-                     return CC[eA[0]] = eA[3], PC(aC(KC(CC[eA[1]]), KC(CC[eA[4]])))
+                   hex_hmac: function(ss, Qs) {
+                     return Ds(ws(ls(ss), ls(Qs)))
```

#### 510. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4841` → after: `L4855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4855) · [Before (L4841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4841)

```diff
-               }(), console.log(CC[-eA[123]]))
+               }(), console.log(ss[mK[47]]))
```

#### 511. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4843-L4844` → after: `L4857-L4862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4857-L4862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4857-L4862) · [Before (L4843-L4844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4843-L4844)

```diff
-             if ("L62gCE" in qA && KC(), lC) {
-               function LC(...CC) {
+             if ("lI6u09" in VK && ns(), dK(Fs, Hs[es])) return {
+               [mK[63]]: Fs,
+               [mK[64]]: Hs[es]
+             };
+             if (typeof Os === mK[62] && dK(Os, Hs[es])) {
+               function Ns() {
```

#### 512. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4846` → after: `L4864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4864) · [Before (L4846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4846)

```diff
-                   if (CC[eA[0]] = eA[4], !CC[eA[1]]) return -eA[4];
+                   if (Qs[mK[0]] = mK[2], !Qs[mK[1]]) return -mK[2];
```

#### 513. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4850-L4851` → after: `L4868-L4869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4868-L4869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4868-L4869) · [Before (L4850-L4851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4850-L4851)

```diff
-                   if (lC === 1 / 0 || oC === 1 / 0 || aC > eA[4]) return 1 / 0;
-                   return Math.max(lC, oC) + eA[4]
+                   if (fs === 1 / 0 || Ts === 1 / 0 || ws > mK[2]) return 1 / 0;
+                   return Math.max(fs, Ts) + mK[2]
```

#### 514. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4853` → after: `L4871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4871) · [Before (L4853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4853)

```diff
-                 CC[eA[0]] = eA[1], window.__GLOBAL__HELPERS__ = {
+                 window["__GLOBAL__HELPERS_" + mK[118]] = {
```

#### 515. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4855` → after: `L4873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4873) · [Before (L4855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4855)

```diff
-                     CC[eA[0]] = eA[4];
+                     ss[mK[0]] = mK[2];
```

#### 516. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4857` → after: `L4875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4875) · [Before (L4857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4857)

```diff
-                     for (let lC of CC[eA[1]].replace(/[^w]/g, "").toLowerCase()) DC[lC] = DC[lC] + eA[4] || eA[4];
+                     for (let fs of ss[mK[1]].replace(/[^w]/g, "").toLowerCase()) Qs[fs] = Qs[fs] + mK[2] || mK[2];
```

#### 517. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4861` → after: `L4879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4879) · [Before (L4861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4861)

```diff
-                     CC[eA[0]] = eA[3];
+                     ss[mK[0]] = mK[8];
```

#### 518. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4863` → after: `L4881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4881) · [Before (L4863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4863)

```diff
-                       lC = buildCharMap(CC[eA[4]]);
+                       fs = buildCharMap(ss[mK[2]]);
```

#### 519. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4865-L4866` → after: `L4883-L4884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4883-L4884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4883-L4884) · [Before (L4865-L4866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4865-L4866)

```diff
-                       if (DC[oC] !== lC[oC]) return eA[16];
-                     return Object.keys(DC).length !== Object.keys(lC).length ? eA[16] : eA[36]
+                       if (Qs[Ts] !== fs[Ts]) return mK[14];
+                     return Object.keys(Qs).length !== Object.keys(fs).length ? mK[14] : mK[29]
```

#### 520. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4869` → after: `L4887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4887) · [Before (L4869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4869)

```diff
-                     return CC[eA[0]] = eA[4], DC(CC[eA[1]]) !== 1 / 0
+                     return Qs[mK[0]] = mK[2], ss(Qs[mK[1]]) !== 1 / 0
```

#### 521. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4874-L4898` → after: `L4892-L4895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4892-L4895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4892-L4895) · [Before (L4874-L4898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4874-L4898)

```diff
-               "hYSYrs" + eA[75] in qA && LC(), BC = eA[36]
-             }
-             return
-           }
-           if (DC[eA[1]] !== wC) return void(uC[DC[eA[1]]] = DC[eA[4]]);
-           uC[DC[eA[1]]] = eA[36];
-           const aC = typeof DC[eA[4]] === eA[23] ? DC[eA[4]] : "" + DC[eA[4]];
-           if (!dC[aC])
-             if ((eA[1], oA[eA[147]])(aC)) IC = eA[36];
-             else if ((eA[1], oA[eA[13]])(aC)) ZC < 8 ? tA(dC[aC] = eA[36], sC[ZC++] = aC, MC ||= (eA[1], oA[eA[75]])(aC)) : !MC && (eA[1], oA[eA[75]])(aC) && tA(dC[aC] = eA[36], sC[8 - eA[4]] = aC, MC = eA[36]);
-           else {
-             function vC(...CC) {
-               tA(CC[eA[0]] = eA[1], CC[-eA[126]] = function(...CC) {
-                 for (tA(CC[eA[0]] = eA[4], CC[eA[4]] = CC[eA[1]].length, CC[eA[125]] = [], CC[eA[121]] = eA[1], CC[eA[124]] = eA[1], CC[eA[1]].sort(((CC, DC) => CC - DC))), CC[eA[54]] = eA[1]; CC[eA[54]] < CC[eA[4]]; CC[eA[54]]++)
-                   if (!(CC[eA[54]] > eA[1] && CC[eA[1]][CC[eA[54]]] === CC[eA[1]][CC[eA[54]] - eA[4]]))
-                     for (tA(CC[eA[121]] = CC[eA[54]] + eA[4], CC[eA[124]] = CC[eA[4]] - eA[4]); CC[eA[121]] < CC[eA[124]];)
- ... (9 more removed lines; see GitHub link above)
+               return "A6NrL0" in VK && Ns(), {
+                 [mK[63]]: Os,
+                 [mK[64]]: Hs[es]
+               }
```

#### 522. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4903-L4905` → after: `L4900-L4910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4900-L4910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4900-L4910) · [Before (L4903-L4905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4903-L4905)

```diff
-         qC = (eA[1], PA[eA[18]])(CC),
-         tC = qC ? qC.replaced : (() => {
-           [][eA[0]] = eA[1], "UslMKe" in qA && function(...CC) {
+         Bs = function(ss) {
+           return as(ss, arguments[mK[0]] > mK[2] && arguments[mK[2]] !== mK[17] ? arguments[mK[2]] : mK[14]) !== mK[18]
+         };
+       let Os = mK[18],
+         As = mK[18],
+         Ms = mK[18],
+         ys = mK[18];
+       const es = (...ss) => {
+         ss[mK[0]] = mK[2];
+         try {
+           function Qs(...ss) {
```

#### 523. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4907-L4908` → after: `L4912-L4913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4912-L4913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4912-L4913) · [Before (L4907-L4908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4907-L4908)

```diff
-             tA(CC[eA[0]] = eA[1], DC = function(...CC) {
-               tA(CC[eA[0]] = eA[4], this.mc = CC[eA[1]], this.length = eA[1], this.map = {}, this.head = eA[12], this.tail = eA[12])
+             EK(ss[mK[0]] = mK[1], Qs = function(ss) {
+               EK(this.gH = ss, this.length = mK[1], this.map = {}, this.head = mK[18], this.tail = mK[18])
```

#### 524. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4911` → after: `L4916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4916) · [Before (L4911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4911)

```diff
-               return tA(CC[eA[0]] = eA[4], DC = this.map[CC[eA[1]]]), DC ? (this.remove(DC), this.insert(DC.key, DC.val), DC.val) : -eA[4]
+               return EK(ss[mK[0]] = mK[2], Qs = this.map[ss[mK[1]]]), Qs ? (this.remove(Qs), this.insert(Qs.key, Qs.val), Qs.val) : -mK[2]
```

#### 525. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4913-L4915` → after: `L4918-L4921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4918-L4921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4918-L4921) · [Before (L4913-L4915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4913-L4915)

```diff
-               tA(CC[eA[0]] = eA[3], this.map[CC[eA[1]]] ? (this.remove(this.map[CC[eA[1]]]), this.insert(CC[eA[1]], CC[eA[4]])) : this.length === this.mc ? (this.remove(this.head), this.insert(CC[eA[1]], CC[eA[4]])) : (this.insert(CC[eA[1]], CC[eA[4]]), this.length++))
-             }, DC.prototype.remove = function(...CC) {
-               tA(CC[eA[0]] = eA[4], CC[eA[4]] = CC[eA[1]].prev, CC[eA[3]] = CC[eA[1]].next), CC[eA[3]] && (CC[eA[3]].prev = CC[eA[4]]), CC[eA[4]] && (CC[eA[4]].next = CC[eA[3]]), this.head === CC[eA[1]] && (this.head = CC[eA[3]]), this.tail === CC[eA[1]] && (this.tail = CC[eA[4]] … [truncated]
+               EK(ss[mK[0]] = mK[8], this.map[ss[mK[1]]] ? (this.remove(this.map[ss[mK[1]]]), this.insert(ss[mK[1]], ss[mK[2]])) : this.length === this.gH ? (this.remove(this.head), this.insert(ss[mK[1]], ss[mK[2]])) : (this.insert(ss[mK[1]], ss[mK[2]]), this.length++))
+             }, Qs.prototype.remove = function(ss) {
+               var Qs, fs = ss.prev;
+               (Qs = ss.next) && (Qs.prev = fs), fs && (fs.next = Qs), this.head === ss && (this.head = Qs), this.tail === ss && (this.tail = fs), delete this.map[ss.key]
```

#### 526. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4917` → after: `L4923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L4923) · [Before (L4917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4917)

```diff
-               tA(CC[eA[0]] = eA[3], CC[-eA[127]] = new List(CC[eA[1]], CC[eA[4]]), this.tail ? (this.tail.next = CC[-eA[127]], CC[-eA[127]].prev = this.tail, this.tail = CC[-eA[127]]) : (this.tail = CC[-eA[127]], this.head = CC[-eA[127]]), this.map[CC[eA[1]]] = CC[-eA[127]])
+               EK(ss[mK[0]] = mK[8], ss[mK[32]] = new List(ss[mK[1]], ss[mK[2]]), this.tail ? (this.tail.next = ss[mK[32]], ss[mK[32]].prev = this.tail, this.tail = ss[mK[32]]) : (this.tail = ss[mK[32]], this.head = ss[mK[32]]), this.map[ss[mK[1]]] = ss[mK[32]])
```

#### 527. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4923` → after: `L5183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5183) · [Before (L4923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4923)

```diff
-             return eA[5]
+             return mK[17]
```

#### 528. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4928-L4932` → after: `L5188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5188) · [Before (L4928-L4932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4928-L4932)

```diff
-         })), typeof tC === eA[128] + eA[129]) {
-         function GD(...CC) {
-           CC[eA[0]] = eA[1]
-         }
-         "KqyB4f" in qA && GD();
+         })), typeof is === mK[100] + mK[101]) {
```

#### 529. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4934-L4941` → after: `L5190-L5191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5190-L5191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5190-L5191) · [Before (L4934-L4941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4934-L4941)

```diff
-         nC(((...CC) => {
-           CC[eA[0]] = eA[1], "SIrBqp" in qA && function(...CC) {
-             tA(CC[eA[0]] = eA[1], CC[eA[26]] = function(...CC) {
-               for (tA(CC[eA[0]] = eA[4], CC[eA[134]] = CC[eA[1]].length, CC[eA[3]] = [], CC[eA[28]] = eA[1]), CC[eA[76]] = eA[1]; CC[eA[76]] < CC[eA[134]]; CC[eA[76]]++) CC[eA[3]].push(CC[eA[76]] !== eA[1] && CC[eA[1]][CC[eA[76]]] > CC[eA[1]][CC[eA[76]] - eA[4]] ? CC[eA[3]][CC[eA … [truncated]
-               for (CC[eA[54]] = CC[eA[134]] - eA[4]; CC[eA[54]] >= eA[1]; CC[eA[54]]--) CC[eA[54]] !== CC[eA[134]] - eA[4] && CC[eA[1]][CC[eA[54]]] > CC[eA[1]][CC[eA[54]] + eA[4]] && (CC[eA[3]][CC[eA[54]]] = Math.max(CC[eA[3]][CC[eA[54]]], CC[eA[3]][CC[eA[54]] + eA[4]] + eA[4])), … [truncated]
-               return CC[eA[28]]
-             }, console.log(CC[eA[26]]))
-           }(), gD(eC)
+         Gs((() => {
+           ss(qs)
```

#### 530. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4955` → after: `L5197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5197) · [Before (L4955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4955)

```diff
-           for (const DC in YD)(eA[1], ma[eA[79]])(ma[eA[156]], YD, [DC]) && DC !== CC && eC(DC, YD[DC])
+           for (const fs in Qs)(0, Xw[mK[102]])(Xw[mK[116]], Qs, [fs]) && fs !== ss && qs(fs, Qs[fs])
```

#### 531. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4958-L4980` → after: `L5200-L5204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5200-L5204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5200-L5204) · [Before (L4958-L4980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4958-L4980)

```diff
-       const FC = qC ? eA[3] : eA[4];
-       let JC = eA[16];
-       const OC = (...DC) => (DC[eA[0]] = eA[1], "FgKKzN" in qA && function(...CC) {
-           function DC(...CC) {
-             return CC[eA[0]] = eA[4], CC[eA[1]][eA[4]] * eA[7] + (CC[eA[1]][eA[1]] < eA[1] ? eA[6] | CC[eA[1]][eA[1]] : CC[eA[1]][eA[1]])
-           }
- 
-           function lC(...CC) {
-             switch (CC[eA[0]] = eA[4], ((CC[eA[1]] & eA[6]) !== eA[1]) * eA[4] + (CC[eA[1]] < eA[1]) * eA[3]) {
-               case eA[1]:
-                 return [CC[eA[1]] % eA[6], Math.trunc(CC[eA[1]] / eA[7])];
-               case eA[4]:
-                 return [CC[eA[1]] % eA[6] - eA[6], Math.trunc(CC[eA[1]] / eA[7]) + eA[4]];
-               case eA[3]:
-                 return [((CC[eA[1]] + eA[6]) % eA[6] + eA[6]) % eA[6], Math.round(CC[eA[1]] / eA[7])];
-               case eA[2]:
- ... (7 more removed lines; see GitHub link above)
+       const Vs = ms ? mK[8] : mK[2];
+       let Es = mK[14];
+       const zs = (...Qs) => (Qs[mK[0]] = mK[1], Zs ? mK[29] : (EK(Qs[mK[28]] = mK[14], Es = !Gs((() => {
+           Qs[mK[28]] = ws[ss] !== qs
+         }))), Qs[mK[28]])),
```

#### 532. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4983-L4984` → after: `L5207-L5208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5207-L5208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5207-L5208) · [Before (L4983-L4984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4983-L4984)

```diff
-           const lC = (eA[1], ma.O)(aC, CC);
-           return (lC === eA[12] || lC === void eA[1] ? void eA[1] : lC.configurable) !== eA[16] || typeof lC[eA[169]] !== eA[128] + eA[129] || jC !== FC
+           const fs = (0, Xw[mK[103]])(ws, ss);
+           return (fs === mK[18] || void 0 === fs ? void 0 : fs.configurable) !== mK[14] || typeof fs[mK[129]] !== mK[100] + mK[101] || hs !== Vs
```

#### 533. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4989` → after: `L5213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5213) · [Before (L4989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4989)

```diff
-             return navigator[eA[164] + "tSub"]
+             return navigator[mK[124] + "tSub"]
```

#### 534. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4996-L5000` → after: `L5220-L5224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5220-L5224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5220-L5224) · [Before (L4996-L5000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L4996-L5000)

```diff
-         GC = fC === eA[12] ? ((...CC) => {
-           CC[eA[0]] = eA[1];
-           const DC = eA[20];
-           tA(CC[eA[26]] = eA[16], CC[-eA[142]] = DC - eA[4]);
-           const lC = TextDecoder[eA[143] + eA[144]][eA[145]],
+         Rs = Xs === mK[18] ? (() => {
+           const ss = mK[16];
+           let Qs = mK[14],
+             fs = ss - mK[2];
+           const Ts = TextDecoder[mK[104] + mK[105]][mK[106]],
```

#### 535. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5002` → after: `L5226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5226) · [Before (L5002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5002)

```diff
-               CC[-eA[142]]++, CC[-eA[142]] === DC && (BA((() => kC(eA[16], eA[36]))) && (CC[eA[26]] = eA[36]), CC[-eA[142]] = eA[1]);
+               fs++, fs === ss && (tK((() => Bs(mK[14], mK[29]))) && (Qs = mK[29]), fs = mK[1]);
```

#### 536. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5004` → after: `L5228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5228) · [Before (L5004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5004)

```diff
-               return (eA[1], ma[eA[79]])(lC, this, aC)
+               return (0, Xw[mK[102]])(Ts, this, Ds)
```

#### 537. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5007-L5012` → after: `L5231-L5236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5231-L5236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5231-L5236) · [Before (L5007-L5012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5007-L5012)

```diff
-             TextDecoder[eA[143] + eA[144]][eA[145]] = oC
-           })), () => CC[eA[26]] ? eA[3] : ZA((() => TextDecoder[eA[143] + eA[144]][eA[145]] !== oC ? eA[48] : eA[1]))
-         })() : () => ZA((() => fC[eA[162] + eA[163]]())),
-         gC = (eA[1], Dl[eA[10]])(),
-         zC = (eA[1], ma[eA[75]])(eA[12]),
-         YC = (eA[1], ma[eA[75]])(eA[12]);
+             TextDecoder[mK[104] + mK[105]][mK[106]] = ws
+           })), () => Qs ? mK[8] : rK((() => TextDecoder[mK[104] + mK[105]][mK[106]] !== ws ? mK[44] : mK[1]))
+         })() : () => rK((() => Xs[mK[122] + mK[123]]())),
+         Ps = (0, Tf[mK[75]])(),
+         os = (0, Xw[mK[87]])(mK[18]),
+         Ss = (0, Xw[mK[87]])(mK[18]);
```

#### 538. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5016-L5019` → after: `L5240-L5243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5240-L5243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5240-L5243) · [Before (L5016-L5019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5016-L5019)

```diff
-       const DD = (eA[1], ma[eA[75]])(eA[12]),
-         lD = (eA[1], ma[eA[75]])(eA[12]);
-       let oD = eA[12],
-         aD = (eA[1], ma[eA[75]])(eA[12]);
+       const TQ = (0, Xw[mK[87]])(mK[18]),
+         wQ = (0, Xw[mK[87]])(mK[18]);
+       let DQ = mK[18],
+         KQ = (0, Xw[mK[87]])(mK[18]);
```

#### 539. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5021` → after: `L5245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5245) · [Before (L5021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5021)

```diff
-           tA(CC[eA[0]] = eA[3], zC[NC] = CC[eA[1]], YC[NC] = CC[eA[4]], NC++)
+           EK(ss[mK[0]] = mK[8], os[sQ] = ss[mK[1]], Ss[sQ] = ss[mK[2]], sQ++)
```

#### 540. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5023-L5025` → after: `L5247-L5249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5247-L5249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5247-L5249) · [Before (L5023-L5025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5023-L5025)

```diff
-         AD = (...CC) => (tA(CC[eA[0]] = eA[4], CC[eA[26]] = eA[5]), (CC[eA[26]] = (YC[CC[eA[1]]] ? lD : DD)[zC[CC[eA[1]]]]) !== eA[12] && CC[eA[26]] !== void eA[1] ? CC[eA[26]] : -eA[4]),
-         KD = (eA[1], ma[eA[13]])("d2lvNjQz"),
-         LD = (eA[1], ma[eA[13]])("amtsa2plZndu"),
+         FQ = (...ss) => (EK(ss[mK[0]] = mK[2], ss[mK[28]] = mK[17]), (ss[mK[28]] = (Ss[ss[mK[1]]] ? wQ : TQ)[os[ss[mK[1]]]]) !== mK[18] && void 0 !== ss[mK[28]] ? ss[mK[28]] : -mK[2]),
+         vQ = (0, Xw[mK[19]])("d2lvNjQz"),
+         UQ = (0, Xw[mK[19]])("amtsa2plZndu"),
```

#### 541. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5027-L5029` → after: `L5251-L5253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5251-L5253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5251-L5253) · [Before (L5027-L5029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5027-L5029)

```diff
-           [(eA[1], ma[eA[13]])("aW9qZndlODNq"), "2"],
-           [(eA[1], ma[eA[13]])("a3Bq"), "4"],
-           [(eA[1], ma[eA[13]])("dXJocmZm"), "5"]
+           [(0, Xw[mK[19]])("aW9qZndlODNq"), "2"],
+           [(0, Xw[mK[19]])("a3Bq"), "4"],
+           [(0, Xw[mK[19]])("dXJocmZm"), "5"]
```

#### 542. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5032-L5033` → after: `L5256-L5257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5256-L5257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5256-L5257) · [Before (L5032-L5033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5032-L5033)

```diff
-           [(eA[1], ma[eA[13]])(eA[148] + eA[146]), eA[147]],
-           [(eA[1], ma[eA[13]])(eA[148] + "w="), eA[75]]
+           [(0, Xw[mK[19]])(mK[109] + mK[107]), mK[108]],
+           [(0, Xw[mK[19]])(mK[109] + "w="), mK[110]]
```

#### 543. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5035-L5037` → after: `L5259-L5261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5259-L5261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5259-L5261) · [Before (L5035-L5037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5035-L5037)

```diff
-         cD = (eA[1], ma[eA[13]])("eTR5bnM="),
-         hD = (eA[1], ma[eA[13]])("aHRleWpldA=="),
-         kD = (eA[1], ma[eA[13]])("c2RmbGpneGxmY2pr"),
+         BQ = (0, Xw[mK[19]])("eTR5bnM="),
+         OQ = (0, Xw[mK[19]])("aHRleWpldA=="),
+         AQ = (0, Xw[mK[19]])("c2RmbGpneGxmY2pr"),
```

#### 544. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5039-L5043` → after: `L5263-L5267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5263-L5267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5263-L5267) · [Before (L5039-L5043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5039-L5043)

```diff
-           [(eA[1], ma[eA[13]])("a3NhZmR1"), eA[149]],
-           [(eA[1], ma[eA[13]])("ZGZnYWFzZGFz"), eA[13]],
-           [kD, eA[151]],
-           [(eA[1], ma[eA[13]])("bGFzZWRraGFz"), eA[172]],
-           [(eA[1], ma[eA[13]])("cW16ZjhrM24="), eA[26]]
+           [(0, Xw[mK[19]])("a3NhZmR1"), mK[87]],
+           [(0, Xw[mK[19]])("ZGZnYWFzZGFz"), mK[19]],
+           [AQ, mK[111]],
+           [(0, Xw[mK[19]])("bGFzZWRraGFz"), mK[133]],
+           [(0, Xw[mK[19]])("cW16ZjhrM24="), mK[28]]
```

#### 545. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5046-L5048` → after: `L5270-L5272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5270-L5272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5270-L5272) · [Before (L5046-L5048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5046-L5048)

```diff
-           [cD, eA[150]],
-           [hD, eA[170]],
-           [(eA[1], ma[eA[13]])("bmI3ZnEy"), eA[37]]
+           [BQ, mK[130]],
+           [OQ, mK[131]],
+           [(0, Xw[mK[19]])("bmI3ZnEy"), mK[4]]
```

#### 546. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5051-L5054` → after: `L5275-L5278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5275-L5278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5275-L5278) · [Before (L5051-L5054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5051-L5054)

```diff
-           [eA[25]]: (eA[1], ma[eA[13]])("dHE3bn" + eA[152]),
-           [eA[153]]: eA[151],
-           [eA[154]]: (eA[1], ma[eA[75]])(eA[12]),
-           [eA[155]]: -eA[4]
+           [mK[64]]: (0, Xw[mK[19]])("dHE3bn" + mK[112]),
+           [mK[113]]: mK[111],
+           [mK[114]]: (0, Xw[mK[87]])(mK[18]),
+           [mK[115]]: -mK[2]
```

#### 547. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5056-L5059` → after: `L5280-L5283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5280-L5283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5280-L5283) · [Before (L5056-L5059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5056-L5059)

```diff
-           [eA[25]]: (eA[1], ma[eA[13]])("cHE3bn" + eA[152]),
-           [eA[153]]: eA[147],
-           [eA[154]]: (eA[1], ma[eA[75]])(eA[12]),
-           [eA[155]]: -eA[4]
+           [mK[64]]: (0, Xw[mK[19]])("cHE3bn" + mK[112]),
+           [mK[113]]: mK[108],
+           [mK[114]]: (0, Xw[mK[87]])(mK[18]),
+           [mK[115]]: -mK[2]
```

#### 548. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5061-L5063` → after: `L5285-L5287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5285-L5287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5285-L5287) · [Before (L5061-L5063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5061-L5063)

```diff
-         iD = (eA[1], ma[eA[75]])(eA[12]),
-         XD = (eA[1], ma[eA[13]])("bGtxM20="),
-         RD = (eA[1], ma[eA[13]])("bWtxN3" + eA[146]),
+         nQ = (0, Xw[mK[87]])(mK[18]),
+         NQ = (0, Xw[mK[19]])("bGtxM20="),
+         cQ = (0, Xw[mK[19]])("bWtxN3" + mK[107]),
```

#### 549. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5068` → after: `L5292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5292) · [Before (L5068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5068)

```diff
-             return CC[eA[26]] = eA[5], (CC[eA[26]] = aC[(eA[1], ma[eA[13]])("V2ViU29ja2V0")]) === eA[12] || CC[eA[26]] === void eA[1] ? void eA[1] : CC[eA[26]][eA[143] + eA[144]]
+             return ss[mK[4]] = mK[17], (ss[mK[4]] = ws[(0, Xw[mK[19]])("V2ViU29ja2V0")]) === mK[18] || void 0 === ss[mK[4]] ? void 0 : ss[mK[4]][mK[104] + mK[105]]
```

#### 550. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5070` → after: `L5294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5294) · [Before (L5070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5070)

```diff
-             return eA[5]
+             return mK[17]
```

#### 551. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5073-L5075` → after: `L5297-L5299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5297-L5299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5297-L5299) · [Before (L5073-L5075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5073-L5075)

```diff
-         nD = ["send", "close", "addEventListener", "removeEventListener", eA[159] + eA[158] + eA[151]],
-         wD = ["onmessage", "onopen", "onclos" + eA[54], "onerro" + eA[149]];
-       let uD = eA[16];
+         CQ = ["send", "close", "addEventListener", "removeEventListener", mK[120] + mK[119] + mK[111]],
+         kQ = ["onmessage", "onopen", "onclos" + mK[75], "onerro" + mK[87]];
+       let hQ = mK[14];
```

#### 552. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5079-L5080` → after: `L5303-L5304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5303-L5304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5303-L5304) · [Before (L5079-L5080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5079-L5080)

```diff
-           lC === eA[12] || uD || (uD = XC((() => {
-             if (xD !== eA[5] && (eA[1], ma.S)(lC) !== xD) return eA[36];
+           fs === mK[18] || hQ || (hQ = es((() => {
+             if (jQ !== mK[17] && (0, Xw.J)(fs) !== jQ) return mK[29];
```

#### 553. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5082` → after: `L5306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5306) · [Before (L5082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5082)

```diff
-               if ((eA[1], ma[eA[79]])(ma[eA[156]], lC, [nD[CC]])) return eA[36];
+               if ((0, Xw[mK[102]])(Xw[mK[116]], fs, [CQ[ss]])) return mK[29];
```

#### 554. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5084-L5085` → after: `L5308-L5309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5308-L5309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5308-L5309) · [Before (L5084-L5085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5084-L5085)

```diff
-               if (lC[wD[CC]] !== eA[12] && lC[wD[CC]] !== eA[5]) return eA[36];
-             return eA[16]
+               if (fs[kQ[ss]] !== mK[18] && fs[kQ[ss]] !== mK[17]) return mK[29];
+             return mK[14]
```

#### 555. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5088-L5089` → after: `L5312-L5313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5312-L5313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5312-L5313) · [Before (L5088-L5089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5088-L5089)

```diff
-         SD = (eA[1], ma[eA[13]])("RXZlbnQ=");
-       let BD = Bl[eA[157]][eA[173]],
+         LQ = (0, Xw[mK[19]])("RXZlbnQ=");
+       let dQ = tf[mK[117]][mK[136]],
```

#### 556. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5091-L5092` → after: `L5315-L5316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5315-L5316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5315-L5316) · [Before (L5091-L5092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5091-L5092)

```diff
-       const ZD = () => sD++ === eA[38] ? (sD = eA[1], kC(eA[16]) ? Bl[eA[8]].CheckFuncHit : eA[1]) : eA[1],
-         UD = (eA[1], ma[eA[75]])(eA[12]),
+       const JQ = () => tQ++ === mK[43] ? (tQ = mK[1], Bs(mK[14]) ? tf[mK[75]].CheckFuncHit : mK[1]) : mK[1],
+         rQ = (0, Xw[mK[87]])(mK[18]),
```

#### 557. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5095-L5096` → after: `L5319-L5320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5319-L5320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5319-L5320) · [Before (L5095-L5096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5095-L5096)

```diff
-         const pD = (eA[1], ma[eA[79]])(ma.hb, oC, [ND]);
-         UD[ND] = pD >= 99 && pD <= 122 ? pD : eA[1]
+         const ss = (0, Xw[mK[102]])(Xw[mK[118]], Ts, [Fs]);
+         rQ[Fs] = ss >= 99 && ss <= 122 ? ss : mK[1]
```

#### 558. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5099` → after: `L5323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5323) · [Before (L5099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5099)

```diff
-           return CC[eA[0]] = eA[3], typeof CC[eA[1]] === eA[128] + eA[129] && (eA[1], ma[eA[79]])(ma.W, CC[eA[4]], [(DC = CC[eA[1]], (0, ma.k)(ma.B, DC, []))]) !== eA[12];
+           return ss[mK[0]] = mK[8], typeof ss[mK[1]] === mK[100] + mK[101] && (0, Xw[mK[102]])(Xw.R, ss[mK[2]], [(Qs = ss[mK[1]], (0, Xw.n)(Xw.v, Qs, []))]) !== mK[18];
```

#### 559. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5105-L5107` → after: `L5329-L5331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5329-L5331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5329-L5331) · [Before (L5105-L5107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5105-L5107)

```diff
-           [dA["Dispat" + eA[158] + eA[151]], () => !dD(EventTarget[eA[143] + eA[144]][eA[159] + eA[158] + eA[151]], MD)],
-           [dA.PerformanceNow, () => !dD(performance[eA[160]], ID)],
-           [dA.DateNow, () => !dD(Date[eA[160]], ID)]
+           [pK["Dispat" + mK[119] + mK[111]], () => !IQ(EventTarget[mK[104] + mK[105]][mK[120] + mK[119] + mK[111]], pQ)],
+           [pK.PerformanceNow, () => !IQ(performance[mK[121]], xQ)],
+           [pK.DateNow, () => !IQ(Date[mK[121]], xQ)]
```

#### 560. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5109` → after: `L5333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5333) · [Before (L5109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5109)

```diff
-         qD = (eA[1], ma[eA[75]])(eA[12]);
+         mQ = (0, Xw[mK[87]])(mK[18]);
```

#### 561. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5113-L5114` → after: `L5337-L5338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5337-L5338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5337-L5338) · [Before (L5113-L5114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5113-L5114)

```diff
-           tA(CC[eA[0]] = eA[1], CC[-eA[48]] = eA[12]);
-           const DC = BA((() => (CC[-eA[48]] = hC(eA[36]), CC[-eA[48]] !== eA[12])));
+           EK(ss[mK[0]] = mK[1], ss[mK[28]] = mK[18]);
+           const Qs = tK((() => (ss[mK[28]] = as(mK[29]), ss[mK[28]] !== mK[18])));
```

#### 562. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5116` → after: `L5340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5340) · [Before (L5116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5116)

```diff
-           return CC[-eA[48]] !== eA[12] && QC === eA[12] && (lC = CC[-eA[48]][eA[24]], oC = CC[-eA[48]][eA[25]], QC = (0, oA.x)(xA(lC, oC))), DC
+           return ss[mK[28]] !== mK[18] && Os === mK[18] && (fs = ss[mK[28]][mK[63]], Ts = ss[mK[28]][mK[64]], Os = (0, KK.y)(CK(fs, Ts))), Qs
```

#### 563. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5118` → after: `L5342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5342) · [Before (L5118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5118)

```diff
-         [eA[162] + eA[163]]: (...CC) => {
+         [mK[122] + mK[123]]: (...ss) => {
```

#### 564. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5121-L5124` → after: `L5345-L5348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5345-L5348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5345-L5348) · [Before (L5121-L5124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5121-L5124)

```diff
-           if (DC === eA[3]) return eA[3];
-           if (uC[KD]) return eA[2];
-           const lC = ZA((() => aC[LD] ? eA[21] : eA[1]));
-           return lC !== eA[1] ? lC === eA[21] ? eA[21] : eA[1] : DC === sA ? eA[1] : DC === eA[48] ? eA[48] : (EC(), oC = Function[eA[143] + eA[144]], PC = eA[168], AC = (...CC) => (CC[eA[0]] = eA[4], CC[eA[1]].writable !== eA[36]), BA((() => {
+           if (Qs === mK[8]) return mK[8];
+           if (ks[vQ]) return mK[13];
+           const fs = rK((() => ws[UQ] ? mK[5] : mK[1]));
+           return fs !== mK[1] ? fs === mK[5] ? mK[5] : mK[1] : Qs === JK ? mK[1] : Qs === mK[44] ? mK[44] : (Ns(), Ts = Function[mK[104] + mK[105]], Ds = mK[128], Ks = ss => ss.writable !== mK[29], tK((() => {
```

#### 565. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5127` → after: `L5351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5351) · [Before (L5127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5127)

```diff
-           })) ? eA[65] : eA[1]);
+           })) ? mK[55] : mK[1]);
```

#### 566. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5131-L5132` → after: `L5355-L5356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5355-L5356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5355-L5356) · [Before (L5131-L5132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5131-L5132)

```diff
-         [eA[164] + "tSubChanged"]: (...CC) => {
-           if (CC[eA[0]] = eA[1], mC === HC || JC) return eA[16];
+         [mK[124] + "tSubChanged"]: (...ss) => {
+           if (ss[mK[0]] = mK[1], Ws === gs || Es) return mK[14];
```

#### 567. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5136-L5137` → after: `L5360-L5361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5360-L5361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5360-L5361) · [Before (L5136-L5137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5136-L5137)

```diff
-         eK: (...CC) => {
-           tA(CC[eA[0]] = eA[1], CC[-eA[161]] = TD);
+         Vl: (...ss) => {
+           EK(ss[mK[0]] = mK[1], ss[mK[28]] = uQ);
```

#### 568. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5140` → after: `L5364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5364) · [Before (L5140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5140)

```diff
-             lC[eA[1]] < CC[-eA[161]] && XC(lC[eA[4]]) && (CC[-eA[161]] = lC[eA[1]])
+             fs[mK[1]] < ss[mK[28]] && es(fs[mK[2]]) && (ss[mK[28]] = fs[mK[1]])
```

#### 569. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5142` → after: `L5366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5366) · [Before (L5142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5142)

```diff
-           return CC[-eA[161]] < TD ? UD[CC[-eA[161]]] : eA[1]
+           return ss[mK[28]] < uQ ? rQ[ss[mK[28]]] : mK[1]
```

#### 570. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5144-L5148` → after: `L5368-L5371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5368-L5371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5368-L5371) · [Before (L5144-L5148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5144-L5148)

```diff
-         CK: () => gC ? Dl.i : eA[105],
-         [eA[165] + eA[166] + "Subs"]: (...CC) => {
-           CC[eA[0]] = eA[1];
-           const DC = LC[eA[10]].BX[eA[165] + eA[166]];
-           return typeof DC === eA[167] && DC > eA[1] ? DC > eA[84] ? eA[84] : DC : eA[1]
+         wl: () => Ps ? Tf[mK[95]] : mK[35],
+         [mK[125] + mK[126] + "Subs"]: () => {
+           const ss = Fs[mK[67]].jy[mK[125] + mK[126]];
+           return typeof ss === mK[127] && ss > mK[1] ? ss > mK[60] ? mK[60] : ss : mK[1]
```

#### 571. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5150-L5156` → after: `L5373-L5379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5373-L5379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5373-L5379) · [Before (L5150-L5156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5150-L5156)

```diff
-         ["getCom" + eA[179]]: (...CC) => {
-           tA(CC[eA[0]] = eA[1], CC[-eA[49]] = eA[5], NC = eA[1]);
-           for (let lC = eA[1]; lC < ZC; lC++) PD(sC[lC], eA[36]);
-           for (let lC = eA[1]; lC < vD[eA[0]]; lC++) uC[vD[lC][eA[1]]] && PD(vD[lC][eA[4]], eA[36]);
-           const DC = ZA((() => SA(atob[eA[168]](), bC) ? eA[1] : eA[4]));
-           DC === eA[4] && PD(eA[9], eA[36]), EC();
-           const oC = DC === sA ? sA : ZA(((...CC) => {
+         ["getCom" + mK[143]]: (...ss) => {
+           EK(ss[mK[0]] = mK[1], ss[-mK[135]] = mK[17], sQ = mK[1]);
+           for (let fs = mK[1]; fs < ts; fs++) lQ(ds[fs], mK[29]);
+           for (let fs = mK[1]; fs < HQ[mK[0]]; fs++) ks[HQ[fs][mK[1]]] && lQ(HQ[fs][mK[2]], mK[29]);
+           const Qs = rK((() => dK(atob[mK[128]](), Us) ? mK[1] : mK[2]));
+           Qs === mK[2] && lQ(mK[95], mK[29]), Ns();
+           const Ts = Qs === JK ? JK : rK(((...ss) => {
```

#### 572. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5159` → after: `L5382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5382) · [Before (L5159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5159)

```diff
-             return DC === eA[5] ? sA : DC[eA[169]] !== eA[5] ? eA[4] : eA[1]
+             return Qs === mK[17] ? JK : Qs[mK[129]] !== mK[17] ? mK[2] : mK[1]
```

#### 573. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5161` → after: `L5384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5384) · [Before (L5161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5161)

```diff
-           oC === eA[4] && PD(eA[18], eA[36]);
+           Ts === mK[2] && lQ(mK[41], mK[29]);
```

#### 574. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5163` → after: `L5386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5386) · [Before (L5163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5163)

```diff
-           for (let lC = eA[1]; lC < bD[eA[0]] && !aC; lC++) uC[bD[lC][eA[1]]] && PD(bD[lC][eA[4]], eA[36]);
+           for (let fs = mK[1]; fs < aQ[mK[0]] && !ws; fs++) ks[aQ[fs][mK[1]]] && lQ(aQ[fs][mK[2]], mK[29]);
```

#### 575. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5165-L5166` → after: `L5388-L5389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5388-L5389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5388-L5389) · [Before (L5165-L5166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5165-L5166)

```diff
-           CC[eA[37]] = eA[12], ZC === eA[1] && (TC > eA[1] ? CC[eA[37]] = UC[eA[1]] : IC ? CC[eA[37]] = "fp" : PC || (CC[eA[37]] = uC[cD] ? eA[150] : uC[hD] ? eA[170] : eA[12]));
-           for (let lC = eA[1]; lC < QD[eA[0]] && !aC; lC++) uC[QD[lC][eA[1]]] && PD(QD[lC][eA[4]], eA[36]);
+           ss[mK[10]] = mK[18], ts === mK[1] && (us > mK[1] ? ss[mK[10]] = rs[mK[1]] : xs ? ss[mK[10]] = "fp" : Ds || (ss[mK[10]] = ks[BQ] ? mK[130] : ks[OQ] ? mK[131] : mK[18]));
+           for (let fs = mK[1]; fs < MQ[mK[0]] && !ws; fs++) ks[MQ[fs][mK[1]]] && lQ(MQ[fs][mK[2]], mK[29]);
```

#### 576. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5168-L5173` → after: `L5391-L5396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5391-L5396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5391-L5396) · [Before (L5168-L5173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5168-L5173)

```diff
-             KC = (eA[1], LA[eA[28]])(),
-             LC = KC !== eA[12] && (eA[1], FD[eA[75]])(KC);
-           LC && !aC && PD(KC, eA[16]), VC && PD("ix", eA[16]), BC && PD("il", eA[16]);
-           for (let lC = eA[1]; lC < TC; lC++) PD(UC[lC], eA[36]);
-           for (let lC = eA[1]; lC < rD[eA[0]]; lC++) uC[rD[lC][eA[1]]] && PD(rD[lC][eA[4]], eA[36]);
-           uC[XD] && PD("mk:lk", eA[36]);
+             ls = (0, HK[mK[10]])(),
+             Fs = ls !== mK[18] && (0, VQ[mK[131]])(ls);
+           Fs && !ws && lQ(ls, mK[14]), Ys && lQ("ix", mK[14]), Ls && lQ("il", mK[14]);
+           for (let fs = mK[1]; fs < us; fs++) lQ(rs[fs], mK[29]);
+           for (let fs = mK[1]; fs < yQ[mK[0]]; fs++) ks[yQ[fs][mK[1]]] && lQ(yQ[fs][mK[2]], mK[29]);
+           ks[NQ] && lQ("mk:lk", mK[29]);
```

#### 577. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5175` → after: `L5398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5398) · [Before (L5175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5175)

```diff
-             CC[eA[0]] = eA[4];
+             ss[mK[0]] = mK[2];
```

#### 578. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5178` → after: `L5401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5401) · [Before (L5178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5178)

```diff
-             return eA[12]
+             return mK[18]
```

#### 579. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5180-L5183` → after: `L5403-L5406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5403-L5406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5403-L5406) · [Before (L5180-L5183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5180-L5183)

```diff
-           if (vC !== eA[12] && PD(vC, eA[36]), lC !== eA[12] && xC(lC.emitReplaced) === eA[36] && PD("mk:em", eA[36]), uD && PD("3s", eA[16]), ma.Y && PD("3b", eA[16]), EC(), RC && PD("3d", eA[16]), aC && PD("3g", eA[16]), KC === eA[12] || LC || PD(KC, eA[16]), QC !== eA[12] && P … [truncated]
-             const CC = xC(lC[eA[162] + "mMeshHitStac" + eA[79]]);
-             typeof CC === eA[23] && (iC = function(CC, DC, lC) {
-               const oC = (0, aA.f)(CC);
+           if (vs !== mK[18] && lQ(vs, mK[29]), fs !== mK[18] && cs(fs.emitReplaced) === mK[29] && lQ("mk:em", mK[29]), hQ && lQ("3s", mK[14]), Xw[mK[132]] && lQ("3b", mK[14]), Ns(), ns && lQ("3d", mK[14]), ws && lQ("3g", mK[14]), ls === mK[18] || Fs || lQ(ls, mK[14]), Os !== mK[1 … [truncated]
+             const ss = cs(fs[mK[122] + "mMeshHitStac" + mK[67]]);
+             typeof ss === mK[62] && (ys = function(ss, Qs, fs) {
+               const Ts = (0, lK.h)(ss);
```

#### 580. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5186-L5187` → after: `L5409-L5410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5409-L5410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5409-L5410) · [Before (L5186-L5187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5186-L5187)

```diff
-               return (0, oA.l)(xA(oC, aC < lC ? DC[aC] : null))
-             }(CC, cC, cC[eA[0]] - eA[4]))
+               return (0, KK.k)(CK(Ts, ws < fs ? Qs[ws] : null))
+             }(ss, Hs, Hs[mK[0]] - mK[2]))
```

#### 581. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5189-L5190` → after: `L5412-L5413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5412-L5413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5412-L5413) · [Before (L5189-L5190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5189-L5190)

```diff
-           var hC;
-           if (iC !== eA[12] && PD(iC, eA[16]), rC === eA[12] && Dl[eA[54]] !== eA[12] && tA((hC = Dl[eA[54]], rC = (0, oA.j)(uA(hC).reader)), yC = jA(Dl[eA[54]], xC((() => Dl[eA[28]] === eA[12] ? eA[12] : (eA[1], ma.kb)(Dl[eA[28]]))))), rC !== eA[12] && PD(rC, eA[16]), yC !== eA[ … [truncated]
+           var as;
+           if (ys !== mK[18] && lQ(ys, mK[14]), As === mK[18] && Tf[mK[12]] !== mK[18] && EK((as = Tf[mK[12]], As = (0, KK.j)(ZK(as).reader)), Ms = LK(Tf[mK[12]], cs((() => Tf[mK[4]] === mK[18] ? mK[18] : (0, Xw.$)(Tf[mK[4]]))))), As !== mK[18] && lQ(As, mK[14]), Ms !== mK[18] &&  … [truncated]
```

#### 582. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5193-L5194` → after: `L5416-L5417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5416-L5417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5416-L5417) · [Before (L5193-L5194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5193-L5194)

```diff
-             if (CC[eA[155]] < eA[1]) {
-               const DC = uC[CC[eA[25]]];
+             if (ss[mK[115]] < mK[1]) {
+               const Qs = ks[ss[mK[64]]];
```

#### 583. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5196-L5197` → after: `L5419-L5420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5419-L5420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5419-L5420) · [Before (L5196-L5197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5196-L5197)

```diff
-               CC[eA[155]] = (eA[1], oA[eA[150]])(CC[eA[153]], DC, CC[eA[154]]);
-               for (let lC = eA[1]; lC < CC[eA[155]]; lC++) iD[CC[eA[154]][lC]] = eA[1]
+               ss[mK[115]] = (0, KK[mK[133]])(ss[mK[113]], Qs, ss[mK[114]]);
+               for (let fs = mK[1]; fs < ss[mK[115]]; fs++) nQ[ss[mK[114]][fs]] = mK[1]
```

#### 584. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5199` → after: `L5422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5422) · [Before (L5199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5199)

```diff
-             for (let DC = eA[1]; DC < CC[eA[155]]; DC++) iD[CC[eA[154]][DC]] < oA[eA[28]] && PD(CC[eA[154]][DC], eA[16])
+             for (let Qs = mK[1]; Qs < ss[mK[115]]; Qs++) nQ[ss[mK[114]][Qs]] < KK[mK[4]] && lQ(ss[mK[114]][Qs], mK[14])
```

#### 585. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5201-L5203` → after: `L5424-L5426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5424-L5426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5424-L5426) · [Before (L5201-L5203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5201-L5203)

```diff
-           if (CC[eA[37]] === eA[12] && YC[eA[1]] && !(eA[1], oA[eA[75]])(zC[eA[1]]))
-             for (let lC = eA[4]; lC < AC; lC++)
-               if (YC[lC] && (eA[1], oA[eA[75]])(zC[lC])) {
+           if (ss[mK[10]] === mK[18] && Ss[mK[1]] && !(0, KK[mK[94]])(os[mK[1]]))
+             for (let fs = mK[2]; fs < Ks; fs++)
+               if (Ss[fs] && (0, KK[mK[94]])(os[fs])) {
```

#### 586. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5205-L5206` → after: `L5428-L5429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5428-L5429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5428-L5429) · [Before (L5205-L5206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5205-L5206)

```diff
-                 for (let DC = lC; DC > eA[1]; DC--) tA(zC[DC] = zC[DC - eA[4]], YC[DC] = YC[DC - eA[4]]);
-                 tA(zC[eA[1]] = CC, YC[eA[1]] = eA[36]);
+                 for (let Qs = fs; Qs > mK[1]; Qs--) EK(os[Qs] = os[Qs - mK[2]], Ss[Qs] = Ss[Qs - mK[2]]);
+                 EK(os[mK[1]] = ss, Ss[mK[1]] = mK[29]);
```

#### 587. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5208-L5210` → after: `L5431-L5433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5431-L5433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5431-L5433) · [Before (L5208-L5210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5208-L5210)

```diff
-               } if (tA(CC[eA[28]] = eA[1], CC[eA[2]] = CC[eA[37]] === eA[12] ? eA[1] : AC), CC[eA[2]] > eA[1] && KC !== eA[12] && LC && !aC) {
-             for (let DC = CC[eA[2]]; DC > eA[1]; DC--) tA(zC[DC] = zC[DC - eA[4]], YC[DC] = YC[DC - eA[4]]);
-             tA(zC[eA[1]] = KC, YC[eA[1]] = eA[16], CC[eA[28]] = eA[4], CC[eA[2]]++)
+               } if (EK(ss[mK[8]] = mK[1], ss[mK[5]] = ss[mK[10]] === mK[18] ? mK[1] : Ks), ss[mK[5]] > mK[1] && ls !== mK[18] && Fs && !ws) {
+             for (let Qs = ss[mK[5]]; Qs > mK[1]; Qs--) EK(os[Qs] = os[Qs - mK[2]], Ss[Qs] = Ss[Qs - mK[2]]);
+             EK(os[mK[1]] = ls, Ss[mK[1]] = mK[14], ss[mK[8]] = mK[2], ss[mK[5]]++)
```

#### 588. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5212-L5219` → after: `L5435-L5442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5435-L5442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5435-L5442) · [Before (L5212-L5219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5212-L5219)

```diff
-           if (CC[eA[54]] = eA[1], pC++ % eA[3] === eA[4])
-             for (let lC = eA[4]; lC < NC; lC++) AD(lC) < AD(CC[eA[54]]) && (CC[eA[54]] = lC);
-           const kC = zC[CC[eA[54]]];
-           (YC[CC[eA[54]]] ? lD : DD)[kC] = CD++, YC[CC[eA[54]]] || iD[kC] === eA[5] || iD[kC]++;
-           const XC = CC[eA[54]] >= CC[eA[28]] && CC[eA[54]] < CC[eA[2]];
-           if (!YC[CC[eA[54]]] || kC === CC[eA[37]] || CC[eA[54]] === eA[1] && !XC) return kC === eA[151] ? (eA[1], oA[eA[171]])(uC[kD], oA[eA[54]]) : kC;
-           const nC = (CC[-eA[49]] = CC[eA[37]]) !== eA[12] && CC[-eA[49]] !== void eA[1] ? CC[-eA[49]] : zC[eA[1]];
-           return nC !== oD && tA(oD = nC, aD = (eA[1], ma[eA[75]])(eA[12])), aD[kC] ??= (eA[1], oA[eA[172]])(kC, nC)
+           if (ss[-mK[134]] = mK[1], QQ++ % mK[8] === mK[2])
+             for (let fs = mK[2]; fs < sQ; fs++) FQ(fs) < FQ(ss[-mK[134]]) && (ss[-mK[134]] = fs);
+           const Bs = os[ss[-mK[134]]];
+           (Ss[ss[-mK[134]]] ? wQ : TQ)[Bs] = fQ++, Ss[ss[-mK[134]]] || nQ[Bs] === mK[17] || nQ[Bs]++;
+           const es = ss[-mK[134]] >= ss[mK[8]] && ss[-mK[134]] < ss[mK[5]];
+           if (!Ss[ss[-mK[134]]] || Bs === ss[mK[10]] || ss[-mK[134]] === mK[1] && !es) return Bs === mK[111] ? (0, KK.C)(ks[AQ], KK[mK[75]]) : Bs;
+           const Gs = (ss[-mK[135]] = ss[mK[10]]) !== mK[18] && void 0 !== ss[-mK[135]] ? ss[-mK[135]] : os[mK[1]];
+           return Gs !== DQ && EK(DQ = Gs, KQ = (0, Xw[mK[87]])(mK[18])), KQ[Bs] ??= (0, KK[mK[131]])(Bs, Gs)
```

#### 589. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5222-L5223` → after: `L5445-L5446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5445-L5446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5445-L5446) · [Before (L5222-L5223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5222-L5223)

```diff
-       let OD = Bl[eA[157]][eA[173]];
-       const VD = () => BD !== Bl[eA[157]][eA[173]] ? BD : OD;
+       let zQ = tf[mK[117]][mK[136]];
+       const YQ = () => dQ !== tf[mK[117]][mK[136]] ? dQ : zQ;
```

#### 590. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5225` → after: `L5448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5448) · [Before (L5225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5225)

```diff
-         WD = eA[3],
+         bQ = mK[8],
```

#### 591. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5231` → after: `L5454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5454) · [Before (L5231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5231)

```diff
-           CC[eA[0]] = eA[4];
+           ss[mK[0]] = mK[2];
```

#### 592. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5234-L5235` → after: `L5457-L5458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5457-L5458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5457-L5458) · [Before (L5234-L5235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5234-L5235)

```diff
-             if (typeof DC === eA[128] + eA[129] && !(CC[eA[1]] instanceof DC) && !(eA[1], ma.H)(CC[eA[1]])) return BD = Bl[eA[157]].NotEvent, eA[1];
-             if (CC[eA[1]].isTrusted === eA[16]) return eA[1];
+             if (typeof Qs === mK[100] + mK[101] && !(ss[mK[1]] instanceof Qs) && !(0, Xw.z)(ss[mK[1]])) return dQ = tf[mK[117]].NotEvent, mK[1];
+             if (ss[mK[1]].isTrusted === mK[14]) return mK[1];
```

#### 593. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5238` → after: `L5461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5461) · [Before (L5238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5238)

```diff
-             return lC < eA[44] ? (BD = Bl[eA[157]]["FewPropertie" + eA[13]], eA[1]) : ZD()
+             return fs < mK[57] ? (dQ = tf[mK[117]]["FewPropertie" + mK[19]], mK[1]) : JQ()
```

#### 594. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5251` → after: `L5474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5474) · [Before (L5251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5251)

```diff
-           tA(CC[eA[0]] = eA[3], CC[eA[3]] = eA[5]);
+           EK(ss[mK[0]] = mK[8], ss[mK[139]] = mK[17]);
```

#### 595. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5253` → after: `L5476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5476) · [Before (L5253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5253)

```diff
-             CC[eA[3]] = CC[eA[4]]()
+             ss[mK[139]] = ss[mK[2]]()
```

#### 596. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5255` → after: `L5478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5478) · [Before (L5255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5255)

```diff
-           qD[tD++] = [CC[eA[1]], () => !DC || CC[eA[4]]() !== CC[eA[3]]]
+           mQ[iQ++] = [ss[mK[1]], () => !Qs || ss[mK[2]]() !== ss[mK[139]]]
```

#### 597. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5257` → after: `L5480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5480) · [Before (L5257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5257)

```diff
-         jc: (...CC) => {
+         kH: (...ss) => {
```

#### 598. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5261-L5266` → after: `L5484-L5489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5484-L5489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5484-L5489) · [Before (L5261-L5266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5261-L5266)

```diff
-             if (tA(CC[eA[0]] = eA[4], CC[eA[26]] = eA[5], CC[eA[3]] = eA[5]), lC !== eA[12]) {
-               const DC = xC(lC.Hb),
-                 oC = "v3" === DC ? eA[2] : "v5" === DC ? eA[38] : "v6" === DC ? eA[48] : eA[3];
-               oC !== eA[3] && (WD = oC);
-               const aC = xC(lC["inbuil" + eA[177] + eA[178]]);
-               typeof aC === eA[167] && aC >= eA[1] && aC <= eA[174] && (aC | eA[1]) === aC && (mD = aC), tA(CC[eA[26]] = xC(lC.reflectApplyHit), CC[eA[3]] = xC(lC.definerHit))
+             if (EK(ss[mK[0]] = mK[2], ss[mK[28]] = mK[17], ss[-mK[61]] = mK[17]), fs !== mK[18]) {
+               const Qs = cs(fs.gU),
+                 Ts = "v3" === Qs ? mK[13] : "v5" === Qs ? mK[43] : "v6" === Qs ? mK[44] : mK[8];
+               Ts !== mK[8] && (bQ = Ts);
+               const ws = cs(fs["inbuil" + mK[141] + mK[142]]);
+               typeof ws === mK[127] && ws >= mK[1] && ws <= mK[137] && (ws | mK[1]) === ws && (WQ = ws), EK(ss[mK[28]] = cs(fs.reflectApplyHit), ss[-mK[61]] = cs(fs.definerHit))
```

#### 599. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5268` → after: `L5491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5491) · [Before (L5268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5268)

```diff
-             const DC = CC[eA[1]] ? eA[63] : "11" === CC[eA[3]] ? eA[174] : "13" === CC[eA[3]] ? eA[175] : CC[eA[26]] !== eA[5] && CC[eA[26]] !== eA[12] ? eA[3] : "10" === CC[eA[3]] ? eA[44] : "12" === CC[eA[3]] ? eA[49] : eA[1];
+             const Qs = ss[mK[1]] ? mK[39] : "11" === ss[-mK[61]] ? mK[137] : "13" === ss[-mK[61]] ? mK[138] : ss[mK[28]] !== mK[17] && ss[mK[28]] !== mK[18] ? mK[8] : "10" === ss[-mK[61]] ? mK[57] : "12" === ss[-mK[61]] ? mK[49] : mK[1];
```

#### 600. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5270-L5271` → after: `L5493-L5494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5493-L5494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5493-L5494) · [Before (L5270-L5271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5270-L5271)

```diff
-           })(DC), HD++ % 10 === eA[1] && (jD(), BA((() => !SA(aC[PC][eA[168]][eA[168]](), bC))) && (OD = OD === Bl[eA[157]][eA[176]] ? Bl[eA[157]][eA[176]] : Bl[eA[157]].Fr), BA((() => !SA(aC[PC][eA[168]](), bC))) && (OD = Bl[eA[157]][eA[176]])), {
-             flags: DC ? Bl[eA[8]].Butto : eA[1],
+           })(Qs), gQ++ % 10 === mK[1] && (ZQ(), tK((() => !dK(ws[Ds][mK[128]][mK[128]](), Us))) && (zQ = zQ === tf[mK[117]][mK[140]] ? tf[mK[117]][mK[140]] : tf[mK[117]].Fr), tK((() => !dK(ws[Ds][mK[128]](), Us))) && (zQ = tf[mK[117]][mK[140]])), {
+             flags: Qs ? tf[mK[75]].Butto : mK[1],
```

#### 601. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5273-L5276` → after: `L5496-L5499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5496-L5499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5496-L5499) · [Before (L5273-L5276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5273-L5276)

```diff
-               [Bl[eA[9]].PhysicsVersion, WD],
-               [Bl[eA[9]]["Inbuil" + eA[177] + eA[178]], mD],
-               [Bl[eA[9]]["AltCom" + eA[179]], fD],
-               [Bl[eA[9]]["ProbeUsedPro" + eA[147]], VD()]
+               [tf[mK[34]].PhysicsVersion, bQ],
+               [tf[mK[34]]["Inbuil" + mK[141] + mK[142]], WQ],
+               [tf[mK[34]]["AltCom" + mK[143]], XQ],
+               [tf[mK[34]]["ProbeUsedPro" + mK[108]], YQ()]
```

#### 602. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5283` → after: `L5506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5506) · [Before (L5283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5283)

```diff
-     (0, El.n)(SP.E);
+     (0, jf.o)(dD.H);
```

#### 603. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5285` → after: `L5508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5508) · [Before (L5285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5285)

```diff
-       OA = Vl.h,
+       gK = bf.f,
```

#### 604. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5373` → after: `L5596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5596) · [Before (L5373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5373)

```diff
-         if (this.stopped) return xl.e;
+         if (this.stopped) return Cf.d;
```

#### 605. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5402` → after: `L5625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5625) · [Before (L5402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5402)

```diff
-               aC = nl(oC > 0 ? DC / oC : DC > 0 ? LC.volume : 0),
+               ws = kf(Ts > 0 ? Qs / Ts : Qs > 0 ? Fs.volume : 0),
```

#### 606. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5432` → after: `L5655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5655) · [Before (L5432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5432)

```diff
-     }((0, ll.e)(), !0);
+     }((0, wf.b)(), !0);
```

#### 607. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5435` → after: `L5658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5658) · [Before (L5435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5435)

```diff
-         client: String(UD.c)
+         client: String(rQ.d)
```

#### 608. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5481` → after: `L5704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5704) · [Before (L5481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5481)

```diff
-           return 0 === PC.size ? DC : DC.catch((() => AC(CC, "join")))
+           return 0 === Ds.size ? Qs : Qs.catch((() => Ks(ss, "join")))
```

#### 609. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5485` → after: `L5708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5708) · [Before (L5485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5485)

```diff
-       load: CC => (0, WC.p)(yK, CC),
+       load: ss => (0, bs.o)(Nl, ss),
```

#### 610. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5488` → after: `L5711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5711) · [Before (L5488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5488)

```diff
-       markLoaded: QC.r
+       markLoaded: Os.q
```

#### 611. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5521` → after: `L5744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5744) · [Before (L5521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5521)

```diff
-           console.error(`${FA} a startup listener threw`, DC)
+           console.error(`${zK} a startup listener threw`, Qs)
```

#### 612. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5602` → after: `L5825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5825) · [Before (L5602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5602)

```diff
-       console.warn(`${FA} chunk cancels from the server this session: ${CC}`)
+       console.warn(`${zK} chunk cancels from the server this session: ${ss}`)
```

#### 613. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5618` → after: `L5841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5841) · [Before (L5618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5618)

```diff
-     const yv = new so.d(new fl.e);
+     const Nv = new JT.e(new Pf.c);
```

#### 614. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5634` → after: `L5857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5857) · [Before (L5634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5634)

```diff
-           const DC = sl.X.PlayerBound | sl._.PlayerChunk;
+           const Qs = Jf._.PlayerBound | Jf.cb.PlayerChunk;
```

#### 615. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5638` → after: `L5861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5861) · [Before (L5638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5638)

```diff
-     }(Zo.k);
+     }(rT.f);
```

#### 616. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5643` → after: `L5866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5866) · [Before (L5643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5643)

```diff
-         this.zb = CC, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.eK = !1
+         this.oU = ss, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.Vl = !1
```

#### 617. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5654` → after: `L5877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5877) · [Before (L5654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5654)

```diff
-         this.lastFrameMs = lC, this.lossPending && DC && (0, Ll.e)(CC) ? (null === this.undrawnSinceMs || oC > 1e3) && (this.undrawnSinceMs = lC) : this.undrawnSinceMs = null, this.show(this.eK || null !== this.undrawnSinceMs && lC - this.undrawnSinceMs >= 2e3)
+         this.lastFrameMs = fs, this.lossPending && Qs && (0, Uf.f)(ss) ? (null === this.undrawnSinceMs || Ts > 1e3) && (this.undrawnSinceMs = fs) : this.undrawnSinceMs = null, this.show(this.Vl || null !== this.undrawnSinceMs && fs - this.undrawnSinceMs >= 2e3)
```

#### 618. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5657` → after: `L5880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5880) · [Before (L5657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5657)

```diff
-         this.eK = CC, this.show(CC || this.shown)
+         this.Vl = ss, this.show(ss || this.shown)
```

#### 619. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5660` → after: `L5883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5883) · [Before (L5660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5660)

```diff
-         this.eK = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
+         this.Vl = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
```

#### 620. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5663` → after: `L5886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5886) · [Before (L5663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5663)

```diff
-         CC !== this.shown && (this.shown = CC, this.zb(CC))
+         ss !== this.shown && (this.shown = ss, this.oU(ss))
```

#### 621. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5666` → after: `L5889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5889) · [Before (L5666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5666)

```diff
-       LC.h.zb(QC.q, CC)
+       Fs.k.oU(Os.o, ss)
```

#### 622. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5671-L5672` → after: `L5894-L5895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5894-L5895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5894-L5895) · [Before (L5671-L5672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5671-L5672)

```diff
-           let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kl.g;
-           this.zb = CC, this.hidden = DC, this.countdown = null, this.stuckJoins = 0, this.stuck = null
+           let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Af.i;
+           this.oU = ss, this.hidden = Qs, this.countdown = null, this.stuckJoins = 0, this.stuck = null
```

#### 623. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5687` → after: `L5910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5910) · [Before (L5687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5687)

```diff
-           CC !== this.stuck && (this.stuck = CC, this.zb(CC))
+           ss !== this.stuck && (this.stuck = ss, this.oU(ss))
```

#### 624. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5690` → after: `L5913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5913) · [Before (L5690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5690)

```diff
-         LC.h.zb(QC.g, CC)
+         Fs.k.oU(Os.f, ss)
```

#### 625. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5695` → after: `L5918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5918) · [Before (L5695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5695)

```diff
-           this.Pc = CC, this.now = DC, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
+           this.KH = ss, this.now = Qs, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
```

#### 626. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5705` → after: `L5928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5928) · [Before (L5705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5705)

```diff
-           (0, Ll.e)(CC) && DC && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
+           (0, Uf.f)(ss) && Qs && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
```

#### 627. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5712` → after: `L5935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5935) · [Before (L5712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5712)

```diff
-           return null !== DC && CC - DC.atMs < 3e4 ? DC : null
+           return null !== Qs && ss - Qs.atMs < 3e4 ? Qs : null
```

#### 628. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5722` → after: `L5945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5945) · [Before (L5722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5722)

```diff
-               firstLostAtMs: null !== (DC = null === oC || void 0 === oC ? void 0 : oC.firstLostAtMs) && void 0 !== DC ? DC : CC.lostAtMs,
+               firstLostAtMs: null !== (Qs = null === Ts || void 0 === Ts ? void 0 : Ts.firstLostAtMs) && void 0 !== Qs ? Qs : ss.lostAtMs,
```

#### 629. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5726` → after: `L5949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5949) · [Before (L5726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5726)

```diff
-             this.Pc(`webgl_restored_${aC}_${CC.delay}`, `WebGL2 context restored (${aC}, wasm)`)
+             this.KH(`webgl_restored_${ws}_${ss.delay}`, `WebGL2 context restored (${ws}, wasm)`)
```

#### 630. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5734` → after: `L5957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5957) · [Before (L5734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5734)

```diff
-               oC = null === lC ? CC.delay : (0, vl.o)(this.now() - lC.firstLostAtMs),
+               Ts = null === fs ? ss.delay : (0, Hf.m)(this.now() - fs.firstLostAtMs),
```

#### 631. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5736` → after: `L5959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5959) · [Before (L5736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5736)

```diff
-             this.Pc(`webgl_rejoin_${aC}_${oC}`, "WebGL2 context not restored: rejoining (wasm)")
+             this.KH(`webgl_rejoin_${ws}_${Ts}`, "WebGL2 context not restored: rejoining (wasm)")
```

#### 632. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5744` → after: `L5967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5967) · [Before (L5744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5744)

```diff
-             delay: (0, vl.o)(this.now() - CC),
+             delay: (0, Hf.m)(this.now() - ss),
```

#### 633. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5752` → after: `L5975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L5975) · [Before (L5752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5752)

```diff
-           this.deps = CC, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage =  … [truncated]
+           this.deps = ss, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage =  … [truncated]
```

#### 634. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5787` → after: `L6010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6010) · [Before (L5787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5787)

```diff
-             oC = () => this.lastLostAtMs + al.e + 5e3,
+             Ts = () => this.lastLostAtMs + Kf.d + 5e3,
```

#### 635. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5805` → after: `L6028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6028) · [Before (L5805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5805)

```diff
-           const DC = (0, bl.h)(this.storage);
+           const Qs = (0, af.e)(this.storage);
```

#### 636. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5823-L5824` → after: `L6046-L6047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6046-L6047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6046-L6047) · [Before (L5823-L5824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5823-L5824)

```diff
-             } = (0, bl.o)(CC, DC - lC);
-             this.deps.Pc(oC, aC)
+             } = (0, af.k)(ss, Qs - fs);
+             this.deps.KH(Ts, ws)
```

#### 637. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5834-L5835` → after: `L6057-L6058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6057-L6058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6057-L6058) · [Before (L5834-L5835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5834-L5835)

```diff
-         Pc: ho.reportRenderRecovery,
-         probe: () => hl("rust_webgl1" === (0, SP.E)()),
+         KH: AT.reportRenderRecovery,
+         probe: () => Of("rust_webgl1" === (0, dD.H)()),
```

#### 638. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5854` → after: `L6077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6077) · [Before (L5854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5854)

```diff
-         renderer: Rl.d[lC]
+         renderer: Gf.c[fs]
```

#### 639. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5856` → after: `L6079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6079) · [Before (L5856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5856)

```diff
-       return CC === DC ? oC : {
+       return ss === Qs ? Ts : {
```

#### 640. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5865` → after: `L6088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6088) · [Before (L5865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5865)

```diff
-       return cK ??= Promise.all([lC.e(173), lC.e(92), lC.e(227), lC.e(246), lC.e(157), lC.e(154), lC.e(251), lC.e(250), lC.e(226), lC.e(51), lC.e(249), lC.e(73)]).then((() => lC(54161))).then((CC => (bK = CC, Object.assign(globalThis, {
+       return Al ??= Promise.all([fs.e(173), fs.e(92), fs.e(227), fs.e(246), fs.e(157), fs.e(154), fs.e(251), fs.e(250), fs.e(226), fs.e(51), fs.e(249), fs.e(73)]).then((() => fs(54103))).then((ss => (Ol = ss, Object.assign(globalThis, {
```

#### 641. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5873-L5874` → after: `L6096-L6097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6096-L6097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6096-L6097) · [Before (L5873-L5874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5873-L5874)

```diff
-       return vK ??= lC.e(71).then((() => lC(55438))).catch((CC => {
-         throw vK = null, new WC.c(CC)
+       return Bl ??= fs.e(71).then((() => fs(55410))).catch((ss => {
+         throw Bl = null, new bs.d(ss)
```

#### 642. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5899-L5900` → after: `L6122-L6123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6122-L6123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6122-L6123) · [Before (L5899-L5900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5899-L5900)

```diff
-       LK || (LK = !0, EP.h.setHost(new ev), (0, yo.o)(), yP.d.setFollower(zb), Object.assign(globalThis, {
-         bloxdPreviews: EP.h
+       al || (al = !0, jD.i.setHost(new iv), (0, nT.p)(), nD.e.setFollower(sH), Object.assign(globalThis, {
+         bloxdPreviews: jD.i
```

#### 643. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5913` → after: `L6136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6136) · [Before (L5913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5913)

```diff
-       KK = !0, Bv = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), sv = !Bv, console.info(`${FA} starting`), AK || (AK = !0, (0, QC.bb)(new yl(vb, ib, dv)), (0, hC.n)(new il), (0, QC.ab)(new Xl((() => performance.now() - DL))), (0, QC.T)()) … [truncated]
+       Hl = !0, Jv = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), rv = !Jv, console.info(`${zK} starting`), Ul || (Ul = !0, (0, Os.db)(new ef(BU, cU, xv)), (0, as.l)(new nf), (0, Os.$)(new Nf((() => performance.now() - DF))), (0, Os.R)()), … [truncated]
```

#### 644. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5916` → after: `L6139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6139) · [Before (L5916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5916)

```diff
-         DC = IA("hqnp2vl8ecu", (() => {
+         Qs = qK("o9s9crdalhh", (() => {
```

#### 645. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5918` → after: `L6141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6141) · [Before (L5918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5918)

```diff
-           return null !== (CC = null === (DC = jK) || void 0 === DC ? void 0 : DC.ws) && void 0 !== CC ? CC : null
+           return null !== (ss = null === (Qs = dl) || void 0 === Qs ? void 0 : Qs.ws) && void 0 !== ss ? ss : null
```

#### 646. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5921` → after: `L6144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6144) · [Before (L5921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5921)

```diff
-         console.error(`${FA} probes`, aC)
+         console.error(`${zK} probes`, ws)
```

#### 647. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5924-L5925` → after: `L6147-L6148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6147-L6148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6147-L6148) · [Before (L5924-L5925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5924-L5925)

```diff
-         const CC = (0, ea.m)(),
-           DC = (0, ea.g)();
+         const ss = (0, mw.q)(),
+           Qs = (0, mw.k)();
```

#### 648. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5938` → after: `L6161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6161) · [Before (L5938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5938)

```diff
-             lobby: null !== (DC = lC.get("lobby")) && void 0 !== DC ? DC : null
+             lobby: null !== (Qs = fs.get("lobby")) && void 0 !== Qs ? Qs : null
```

#### 649. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5941` → after: `L6164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6164) · [Before (L5941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5941)

```diff
-         if (CC) return (0, TD.l)(CC.game) && Nb().request(), void Vv(CC.game, CC.lobby);
+         if (ss) return (0, uQ.i)(ss.game) && fH().request(), void bv(ss.game, ss.lobby);
```

#### 650. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5947` → after: `L6170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6170) · [Before (L5947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5947)

```diff
-               await (0, WC.k)(CC), wL = nb(new WebSocket(DC)), null !== wL && iP.e.setGame(null), Jv()
+               await (0, bs.l)(ss), ZF = hU(new WebSocket(Qs)), null !== ZF && ND.e.setGame(null), Yv()
```

#### 651. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5949` → after: `L6172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6172) · [Before (L5949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5949)

```diff
-               console.error(`${FA} ?ws=${DC} did not attach`, aC)
+               console.error(`${zK} ?ws=${Qs} did not attach`, ws)
```

#### 652. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5956-L5958` → after: `L6179-L6181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6179-L6181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6179-L6181) · [Before (L5956-L5958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5956-L5958)

```diff
-         const bC = (0, SP.S)();
-         let hC = await (0, SP.L)();
-         if (Jb(hC) && function() {
+         const Us = (0, dD.ab)();
+         let as = await (0, dD.T)();
+         if (YU(as) && function() {
```

#### 653. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5960` → after: `L6183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6183) · [Before (L5960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5960)

```diff
-             return !(0, HD.t)((0, HD.w)(), Vb, CC, HD.b) && (0, HD.q)(Vb, CC, HD.b)
+             return !(0, gQ.t)((0, gQ.v)(), bU, ss, gQ.e) && (0, gQ.p)(bU, ss, gQ.e)
```

#### 654. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5962` → after: `L6185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6185) · [Before (L5962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5962)

```diff
-           const CC = Hb(hC, bC),
+           const ss = WU(as, Us),
```

#### 655. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5969` → after: `L6192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6192) · [Before (L5969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5969)

```diff
-               console.warn(`${FA} ${lC}: waiting for a WebGL context`);
+               console.warn(`${zK} ${fs}: waiting for a WebGL context`);
```

#### 656. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5972` → after: `L6195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6195) · [Before (L5972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5972)

```diff
-                   sleep: (CC, DC) => (0, ND.b)(CC, DC).catch((() => {})),
+                   sleep: (ss, Qs) => (0, sf.d)(ss, Qs).catch((() => {})),
```

#### 657. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5974` → after: `L6197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6197) · [Before (L5974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5974)

```diff
-                     const CC = await (0, SP.W)();
+                     const ss = await (0, dD.db)();
```

#### 658. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5976` → after: `L6199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6199) · [Before (L5976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5976)

```diff
-                       yk: CC
+                       aB: ss
```

#### 659. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5980` → after: `L6203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6203) · [Before (L5980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5980)

```diff
-                     const lC = (0, uD.f)("blockedAfterLoss" === DC ? "graphicsLost" : "noContext");
+                     const fs = (0, hQ.k)("blockedAfterLoss" === Qs ? "graphicsLost" : "noContext");
```

#### 660. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5994` → after: `L6217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6217) · [Before (L5994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L5994)

```diff
-                   detail: `${lC}; ${CC}`,
+                   detail: `${fs}; ${ss}`,
```

#### 661. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6001` → after: `L6224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6224) · [Before (L6001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6001)

```diff
-                 } : ((0, cD.f)("/"), null)
+                 } : ((0, BQ.g)("/"), null)
```

#### 662. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6004` → after: `L6227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6227) · [Before (L6004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6004)

```diff
-                 yk: KC
+                 aB: ls
```

#### 663. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6006` → after: `L6229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6229) · [Before (L6006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6006)

```diff
-               if (!(0, Vl.u)(KC)) {
+               if (!(0, bf.m)(ls)) {
```

#### 664. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6008` → after: `L6231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6231) · [Before (L6008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6008)

```diff
-                 const CC = null !== (LC = null === KC || void 0 === KC ? void 0 : KC.backend) && void 0 !== LC ? LC : "none";
+                 const ss = null !== (Fs = null === ls || void 0 === ls ? void 0 : ls.backend) && void 0 !== Fs ? Fs : "none";
```

#### 665. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6019` → after: `L6242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6242) · [Before (L6019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6019)

```diff
-                 }), null !== KC && (0, SP.Q)(KC.backend)
+                 }), null !== ls && (0, dD.$)(ls.backend)
```

#### 666. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6028` → after: `L6251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6251) · [Before (L6028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6028)

```diff
-           hC = DC.yk
+           as = Qs.aB
```

#### 667. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6031` → after: `L6254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6254) · [Before (L6031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6031)

```diff
-           const lC = (0, Vl.u)(CC) ? Hb(CC, DC) : null;
+           const fs = (0, bf.m)(ss) ? WU(ss, Qs) : null;
```

#### 668. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6033` → after: `L6256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6256) · [Before (L6033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6033)

```diff
-           console.warn(`${FA} ${lC.detail}: picking again in ${Fb} ms`), await new Promise((CC => {
+           console.warn(`${zK} ${fs.detail}: picking again in ${zU} ms`), await new Promise((ss => {
```

#### 669. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6036-L6037` → after: `L6259-L6260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6259-L6260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6259-L6260) · [Before (L6036-L6037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6036-L6037)

```diff
-           const oC = await (0, SP.W)();
-           if (!(0, Vl.u)(oC)) {
+           const Ts = await (0, dD.db)();
+           if (!(0, bf.m)(Ts)) {
```

#### 670. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6041-L6042` → after: `L6264-L6265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6264-L6265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6264-L6265) · [Before (L6041-L6042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6041-L6042)

```diff
-               backend: null !== (aC = null === oC || void 0 === oC ? void 0 : oC.backend) && void 0 !== aC ? aC : "none"
-             }), null !== oC && (0, SP.Q)(oC.backend)
+               backend: null !== (ws = null === Ts || void 0 === Ts ? void 0 : Ts.backend) && void 0 !== ws ? ws : "none"
+             }), null !== Ts && (0, dD.$)(Ts.backend)
```

#### 671. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6045-L6046` → after: `L6268-L6269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6268-L6269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6268-L6269) · [Before (L6045-L6046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6045-L6046)

```diff
-         }(hC, bC);
-         if ((0, ho.setCrashBackend)((0, Vl.u)(kC) ? "unsupported" : null !== (DC = null === kC || void 0 === kC ? void 0 : kC.backend) && void 0 !== DC ? DC : "none"), (0, Vl.u)(kC)) return function(CC) {
+         }(as, Us);
+         if ((0, AT.setCrashBackend)((0, bf.m)(Bs) ? "unsupported" : null !== (Qs = null === Bs || void 0 === Bs ? void 0 : Bs.backend) && void 0 !== Qs ? Qs : "none"), (0, bf.m)(Bs)) return function(ss) {
```

#### 672. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6053` → after: `L6276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6276) · [Before (L6053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6053)

```diff
-           if (aC && (0, VD.t)()) return (0, ho.reportNoBackendRetry)("reload", DC, lC, oC), void Wb(`${lC}, again after ${Fb} ms`);
+           if (ws && (0, YQ.s)()) return (0, AT.reportNoBackendRetry)("reload", Qs, fs, Ts), void XU(`${fs}, again after ${zU} ms`);
```

#### 673. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6056` → after: `L6279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6279) · [Before (L6056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6056)

```diff
-             afterReload: String(VD.C)
+             afterReload: String(YQ.z)
```

#### 674. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6059` → after: `L6282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6282) · [Before (L6059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6059)

```diff
-         if ((0, Vo.s)("render")) try {
+         if ((0, YT.o)("render")) try {
```

#### 675. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6062` → after: `L6285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6285) · [Before (L6062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6062)

```diff
-           } = await Promise.all([lC.e(92), lC.e(58)]).then((() => lC(5795)));
+           } = await Promise.all([fs.e(92), fs.e(58)]).then((() => fs(5790)));
```

#### 676. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6067` → after: `L6290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6290) · [Before (L6067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6067)

```diff
-         if ((0, Vo.s)("renderlite")) try {
+         if ((0, YT.o)("renderlite")) try {
```

#### 677. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6070` → after: `L6293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6293) · [Before (L6070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6070)

```diff
-           } = await Promise.all([lC.e(313), lC.e(59)]).then((() => lC(55446)));
+           } = await Promise.all([fs.e(313), fs.e(59)]).then((() => fs(55417)));
```

#### 678. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6075` → after: `L6298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6298) · [Before (L6075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6075)

```diff
-         if ((0, Vo.s)("renderprobe")) try {
+         if ((0, YT.o)("renderprobe")) try {
```

#### 679. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6078` → after: `L6301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6301) · [Before (L6078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6078)

```diff
-           } = await lC.e(60).then((() => lC(55448)));
+           } = await fs.e(60).then((() => fs(55422)));
```

#### 680. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6083` → after: `L6306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6306) · [Before (L6083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6083)

```diff
-         if ("webgl" === (null === kC || void 0 === kC ? void 0 : kC.backend) && Bv && "address" !== VD.y.reason) {
+         if ("webgl" === (null === Bs || void 0 === Bs ? void 0 : Bs.backend) && Jv && "address" !== YQ.w.reason) {
```

#### 681. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6085` → after: `L6308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6308) · [Before (L6085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6085)

```diff
-           null !== CC && (0, WD.h)(CC)
+           null !== ss && (0, bQ.k)(ss)
```

#### 682. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6087-L6092` → after: `L6310-L6315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6310-L6315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6310-L6315) · [Before (L6087-L6092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6087-L6092)

```diff
-         const rC = null !== (oC = null === kC || void 0 === kC ? void 0 : kC.backend) && void 0 !== oC ? oC : null;
-         GL.adapter = null !== (PC = null === kC || void 0 === kC ? void 0 : kC.adapter) && void 0 !== PC ? PC : null, GL.boundAtMs = null, GL.indirectHangs = null, GL.restoresSkipped = null;
-         const yC = !(0, Vl.Z)();
-         null === kC || (0, Vl.H)(kC.reason) || console.info(`${FA} drawing with ${kC.backend}: ${kC.reason}`);
-         const iC = (0, SP.A)();
-         sC("previews"), nK(!0), (0, WC.s)((CC => {
+         const As = null !== (Ts = null === Bs || void 0 === Bs ? void 0 : Bs.backend) && void 0 !== Ts ? Ts : null;
+         oF.adapter = null !== (Ds = null === Bs || void 0 === Bs ? void 0 : Bs.adapter) && void 0 !== Ds ? Ds : null, oF.boundAtMs = null, oF.indirectHangs = null, oF.restoresSkipped = null;
+         const Ms = !(0, bf.fb)();
+         null === Bs || (0, bf.D)(Bs.reason) || console.info(`${zK} drawing with ${Bs.backend}: ${Bs.reason}`);
+         const ys = (0, dD.G)();
+         ds("previews"), hl(!0), (0, bs.u)((ss => {
```

#### 683. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6096` → after: `L6319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6319) · [Before (L6096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6096)

```diff
-               zL = CC.rasterText, jL = CC.setTextLocalPlayer, CC.setTextLocalPlayer(null !== (DC = null === (lC = uL) || void 0 === lC ? void 0 : lC.info.playerDbId) && void 0 !== DC ? DC : null), YL = CC.drainTextRerasters, NL = CC.loadTextIcons, CC.warmText((() => vv)), CC.text … [truncated]
+               sv = ss.rasterText, dF = ss.setTextLocalPlayer, ss.setTextLocalPlayer(null !== (Qs = null === (fs = LF) || void 0 === fs ? void 0 : fs.info.playerDbId) && void 0 !== Qs ? Qs : null), Qv = ss.drainTextRerasters, fv = ss.loadTextIcons, ss.warmText((() => Bv)), ss.text … [truncated]
```

#### 684. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6107` → after: `L6330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6330) · [Before (L6107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6107)

```diff
-           console.warn(`${FA} the game code did not load: a join asks again`, CC)
+           console.warn(`${zK} the game code did not load: a join asks again`, ss)
```

#### 685. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6109` → after: `L6332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6332) · [Before (L6109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6109)

```diff
-         const XC = (0, SP.h)(kC);
+         const es = (0, dD.l)(Bs);
```

#### 686. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6112-L6113` → after: `L6335-L6336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6335-L6336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6335-L6336) · [Before (L6112-L6113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6112-L6113)

```diff
-         const nC = (0, uo.b)();
-         "loading" === (0, ID.B)() && (UC(), sC("load"));
+         const Gs = (0, ZT.c)();
+         "loading" === (0, xQ.E)() && (rs(), ds("load"));
```

#### 687. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6117-L6119` → after: `L6340-L6342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6340-L6342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6340-L6342) · [Before (L6117-L6119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6117-L6119)

```diff
-               const DC = null !== CC && void 0 !== CC ? CC : document.createElement("canvas");
-               DC.id = "wasm-game-canvas", (0, tP.i)();
-               const lC = (0, rl.h)(),
+               const Qs = null !== ss && void 0 !== ss ? ss : document.createElement("canvas");
+               Qs.id = "wasm-game-canvas", (0, VD.j)();
+               const fs = (0, yf.f)(),
```

#### 688. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6121` → after: `L6344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6344) · [Before (L6121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6121)

```diff
-               DC.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, qP.f)(DC, oC), (0, rl.d)(DC, lC), DC.width = oC.bufferWidth, DC.height = oC.bufferHeight;
+               Qs.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, iD.f)(Qs, Ts), (0, yf.b)(Qs, fs), Qs.width = Ts.bufferWidth, Qs.height = Ts.bufferHeight;
```

#### 689. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6124` → after: `L6347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6347) · [Before (L6124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6124)

```diff
-             }(CC), EC = Yo(RC, nC, "webgl" === rC, null === CC && null === (0, SP.H)()), jv.watch(EC, Zc), Sv.watch(EC, Zc),
+             }(ss), Ns = ST(ns, Gs, "webgl" === As, null === ss && null === (0, dD.O)()), dv.watch(Ns, uH), tv.watch(Ns, uH),
```

#### 690. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6133` → after: `L6356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6356) · [Before (L6133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6133)

```diff
-                   null === (CC = Av) || void 0 === CC || CC.glContextLost(DC, lC, null !== (oC = null !== (aC = !1 === (null === (PC = hK) || void 0 === PC ? void 0 : PC.isStopped) ? hK.addDistanceInUse() : null) && void 0 !== aC ? aC : null === (AC = ec()) || void 0 === AC ? voi … [truncated]
+                   null === (ss = Uv) || void 0 === ss || ss.glContextLost(Qs, fs, null !== (Ts = null !== (ws = !1 === (null === (Ds = Ml) || void 0 === Ds ? void 0 : Ds.isStopped) ? Ml.addDistanceInUse() : null) && void 0 !== ws ? ws : null === (Ks = iH()) || void 0 === Ks ? voi … [truncated]
```

#### 691. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6142` → after: `L6365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6365) · [Before (L6142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6142)

```diff
-             (0, ho.showUnsupported)((0, uD.o)("fetch"), YP.f.fetch, `the previews did not load: ${String(aC)}`)
+             (0, AT.showUnsupported)((0, hQ.o)("fetch"), sK.d.fetch, `the previews did not load: ${String(ws)}`)
```

#### 692. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6146` → after: `L6369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6369) · [Before (L6146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6146)

```diff
-         UC(), sC("loading" === (0, ID.B)() ? "load" : "build");
+         rs(), ds("loading" === (0, xQ.E)() ? "load" : "build");
```

#### 693. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6154` → after: `L6377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6377) · [Before (L6154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6154)

```diff
-             (0, ho.showUnsupported)((0, uD.o)("fetch"), YP.f.fetch, `the ${null!==rC&&void 0!==rC?rC:"client"} build did not load: ${String(aC)}`)
+             (0, AT.showUnsupported)((0, hQ.o)("fetch"), sK.d.fetch, `the ${null!==As&&void 0!==As?As:"client"} build did not load: ${String(ws)}`)
```

#### 694. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6157-L6160` → after: `L6380-L6383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6380-L6383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6380-L6383) · [Before (L6157-L6160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6157-L6160)

```diff
-         const uC = (0, SP.f)(),
-           jC = !uC && !0 !== cl.m.getItem(JA),
-           SC = !uC && "loading" === (0, ID.B)();
-         sC("load"), await (0, BP.d)(wC, {
+         const ks = (0, dD.g)(),
+           hs = !ks && !0 !== Bf.o.getItem(YK),
+           Zs = !ks && "loading" === (0, xQ.E)();
+         ds("load"), await (0, tD.c)(Cs, {
```

#### 695. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6162` → after: `L6385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6385) · [Before (L6162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6162)

```diff
-         }), SC && !(0, ID.U)() && await (0, BP.d)(wC, {
+         }), Zs && !(0, xQ.V)() && await (0, tD.c)(Cs, {
```

#### 696. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6167-L6170` → after: `L6390-L6393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6390-L6393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6390-L6393) · [Before (L6167-L6170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6167-L6170)

```diff
-         const MC = (0, ID.r)();
-         if (!(0, ID.U)() && ("compile" === MC || "instantiate" === MC) && (0, ID.Q)()) {
-           const CC = (0, ID.j)();
-           console.warn(`${FA} the wasm client did not ${MC} here (${CC}): loading it again`);
+         const ps = (0, xQ.t)();
+         if (!(0, xQ.V)() && ("compile" === ps || "instantiate" === ps) && (0, xQ.R)()) {
+           const ss = (0, xQ.k)();
+           console.warn(`${zK} the wasm client did not ${ps} here (${ss}): loading it again`);
```

#### 697. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6197-L6201` → after: `L6420-L6424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6420-L6424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6420-L6424) · [Before (L6197-L6201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6197-L6201)

```diff
-             sleep: CC => (0, ND.b)(CC),
-             outOfMemory: () => (0, Ul.c)((0, ID.p)()),
-             retryable: ID.Q,
-             stepDownMemory: () => "instantiate" !== (0, ID.r)() || !mb() || (0, Lo.v)() ? "none" : "halve" === (0, Lo.t)() ? "halved" : "spent",
-             retry: BP.g
+             sleep: ss => (0, sf.d)(ss),
+             outOfMemory: () => (0, uf.e)((0, xQ.q)()),
+             retryable: xQ.R,
+             stepDownMemory: () => "instantiate" !== (0, xQ.t)() || !RU() || (0, HT.l)() ? "none" : "halve" === (0, HT.k)() ? "halved" : "spent",
+             retry: tD.f
```

#### 698. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6207` → after: `L6430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6430) · [Before (L6207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6207)

```diff
-           } = DC, aC = oC ? CC : (0, ID.j)();
+           } = Qs, ws = Ts ? ss : (0, xQ.k)();
```

#### 699. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6219-L6224` → after: `L6442-L6447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6442-L6447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6442-L6447) · [Before (L6219-L6224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6219-L6224)

```diff
-         if (!(0, ID.U)()) {
-           (0, ID.S)() && "compile" !== MC && "instantiate" !== MC && cl.m.setItem(JA, !0);
-           const CC = (0, ID.r)();
-           if (TC("instantiate" === CC || null === CC ? `instantiate_${ZC((0,ID.p)())}` : CC), "call" === CC) Tc({
-             site: Wl.q,
-             error: (0, ID.p)(),
+         if (!(0, xQ.V)()) {
+           (0, xQ.S)() && "compile" !== ps && "instantiate" !== ps && Bf.o.setItem(YK, !0);
+           const ss = (0, xQ.t)();
+           if (us("instantiate" === ss || null === ss ? `instantiate_${ts((0,xQ.q)())}` : ss), "call" === ss) pH({
+             site: Xf.t,
+             error: (0, xQ.q)(),
```

#### 700. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6228` → after: `L6451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6451) · [Before (L6228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6228)

```diff
-             const DC = null !== CC && void 0 !== CC ? CC : "instantiate",
+             const Qs = null !== ss && void 0 !== ss ? ss : "instantiate",
```

#### 701. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6230` → after: `L6453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6453) · [Before (L6230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6230)

```diff
-                 (0, ho.showUnsupported)((0, uD.o)(DC), YP.f[DC], (0, ID.j)())
+                 (0, AT.showUnsupported)((0, hQ.o)(Qs), sK.d[Qs], (0, xQ.k)())
```

#### 702. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6232` → after: `L6455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6455) · [Before (L6232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6232)

```diff
-               oC = "compile" === MC || "instantiate" === MC ? MC : CC;
+               Ts = "compile" === ps || "instantiate" === ps ? ps : ss;
```

#### 703. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6234-L6238` → after: `L6457-L6461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6457-L6461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6457-L6461) · [Before (L6234-L6238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6234-L6238)

```diff
-               const CC = BC || (0, Ul.c)((0, ID.p)());
-               if (Bv && (CC && mb() ? !dC && "spent" !== (0, Lo.t)(Date.now(), !0) : (0, VD.t)())) {
-                 const DC = (0, ID.j)();
-                 return (0, ho.reportLoadReload)((0, uD.o)(oC), YP.f[oC], DC), Wb(`the wasm client ${CC?"ran out of memory to":"did not"} ${oC} here (${DC})`), null
-               }(0, ho.showUnsupported)(CC ? "memory" : (0, uD.o)(oC), YP.f[oC], (0, ID.j)())
+               const ss = Ls || (0, uf.e)((0, xQ.q)());
+               if (Jv && (ss && RU() ? !Is && "spent" !== (0, HT.k)(Date.now(), !0) : (0, YQ.s)())) {
+                 const Qs = (0, xQ.k)();
+                 return (0, AT.reportLoadReload)((0, hQ.o)(Ts), sK.d[Ts], Qs), XU(`the wasm client ${ss?"ran out of memory to":"did not"} ${Ts} here (${Qs})`), null
+               }(0, AT.showUnsupported)(ss ? "memory" : (0, hQ.o)(Ts), sK.d[Ts], (0, xQ.k)())
```

#### 704. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6240` → after: `L6463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6463) · [Before (L6240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6240)

```diff
-               const CC = [wC.url().href, JD.f.url().href];
+               const ss = [Cs.url().href, EQ.h.url().href];
```

#### 705. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6243` → after: `L6466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6466) · [Before (L6243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6243)

```diff
-                 error: (0, ID.j)(),
+                 error: (0, xQ.k)(),
```

#### 706. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6251` → after: `L6474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6474) · [Before (L6251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6251)

```diff
-         }(0, qD.Y)(wC.url()) && (0, ho.reportUnstreamedCoreLoad)();
+         }(0, mQ.T)(Cs.url()) && (0, AT.reportUnstreamedCoreLoad)();
```

#### 707. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6258` → after: `L6481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6481) · [Before (L6258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6258)

```diff
-             wasm: eC.Vc()
+             wasm: qs.EH()
```

#### 708. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6261-L6263` → after: `L6484-L6486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6484-L6486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6484-L6486) · [Before (L6261-L6263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6261-L6263)

```diff
-             ai: CC
-           } = wC.bindings, DC = CC.MaC();
-           if (DC !== Bl.x) return TC("core_other"), Tc({
+             gM: ss
+           } = Cs.bindings, Qs = ss.DDs();
+           if (Qs !== tf.u) return us("core_other"), pH({
```

#### 709. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6265` → after: `L6488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6488) · [Before (L6265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6265)

```diff
-             error: `core ABI ${DC}, page ABI ${Bl.x}`,
+             error: `core ABI ${Qs}, page ABI ${tf.u}`,
```

#### 710. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6268` → after: `L6491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6491) · [Before (L6268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6268)

```diff
-           const [lC, oC] = (0, Bl.oe)();
+           const [fs, Ts] = (0, tf.Le)();
```

#### 711. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6271` → after: `L6494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6494) · [Before (L6271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6271)

```diff
-           return TC(`core_${ZC(aC)}`), Tc({
+           return us(`core_${ts(ws)}`), pH({
```

#### 712. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6278` → after: `L6501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6501) · [Before (L6278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6278)

```diff
-         const FC = new Wl.f(qC, ID.v, {
+         const Vs = new Xf.f(ms, xQ.B, {
```

#### 713. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6283` → after: `L6506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6506) · [Before (L6283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6283)

```diff
-                 if ("webgpu" !== DC || (0, SP.e)()) return !1;
+                 if ("webgpu" !== Qs || (0, dD.c)()) return !1;
```

#### 714. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6285-L6286` → after: `L6508-L6509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6508-L6509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6508-L6509) · [Before (L6285-L6286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6285-L6286)

```diff
-                   if (CC.site === Wl.e && (0, Vl.v)(CC.error)) return "frames_refused";
-                   return CC.site === OA && (0, Vl.z)(CC.error) ? "start_failed" : null
+                   if (ss.site === Xf.d && (0, bf.o)(ss.error)) return "frames_refused";
+                   return ss.site === gK && (0, bf.p)(ss.error) ? "start_failed" : null
```

#### 715. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6289-L6290` → after: `L6512-L6513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6512-L6513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6512-L6513) · [Before (L6289-L6290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6289-L6290)

```diff
-                 if (null !== (0, Vl.Y)(aC, oC, (0, Hl.b)(CC.error))) return (0, ho.countRenderLost)(aC, CC.error, GL), !1;
-                 return al.K.reloaded(null, !1), (0, ho.reportRenderReload)("webgpu", "start_failed" === aC ? 0 : 1, lC, {
+                 if (null !== (0, bf.bb)(ws, Ts, (0, Wf.b)(ss.error))) return (0, AT.countRenderLost)(ws, ss.error, oF), !1;
+                 return Kf.N.reloaded(null, !1), (0, AT.reportRenderReload)("webgpu", "start_failed" === ws ? 0 : 1, fs, {
```

#### 716. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6307-L6308` → after: `L6530-L6531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6530-L6531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6530-L6531) · [Before (L6307-L6308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6307-L6308)

```diff
-               return DC === Bl.J.RenderDeviceLost
-             })) && ((0, SP.u)(), (0, Pl.g)(), nv.deviceLost(), "webgpu" === rC && ((0, Hl.d)(gL), al.K.lost())), null === (lC = Av) || void 0 === lC || lC.coreErrors(CC);
+               return Qs === tf.B.RenderDeviceLost
+             })) && ((0, dD.y)(), (0, lf.g)(), hv.deviceLost(), "webgpu" === As && ((0, Wf.e)(SF), Kf.N.lost())), null === (fs = Uv) || void 0 === fs || fs.coreErrors(ss);
```

#### 717. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6312` → after: `L6535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6535) · [Before (L6312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6312)

```diff
-                 return CC === Bl.J.EnvUnknownSky ? (0, ho.unknownSkyWords)(mD.d.get("skyBox")) : CC === Bl.J.RenderDeviceLost ? (0, ho.deviceLossWords)(DC, GL.boundAtMs) : null === (lC = gL) || void 0 === lC ? void 0 : lC.IaC(CC, DC)
+                 return ss === tf.B.EnvUnknownSky ? (0, AT.unknownSkyWords)(WQ.b.get("skyBox")) : ss === tf.B.RenderDeviceLost ? (0, AT.deviceLossWords)(Qs, oF.boundAtMs) : null === (fs = SF) || void 0 === fs ? void 0 : fs.KDs(ss, Qs)
```

#### 718. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6319` → after: `L6542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6542) · [Before (L6319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6319)

```diff
-               return DC === Bl.J.EnvUnknownSky
+               return Qs === tf.B.EnvUnknownSky
```

#### 719. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6325-L6332` → after: `L6548-L6555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6548-L6555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6548-L6555) · [Before (L6325-L6332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6325-L6332)

```diff
-               if ((0, SP.e)()) return;
-               const KC = DC === Bl.Yc.WEBGPU,
-                 LC = oC === Bl.Yc.PIPELINE_FAILED ? "pipeline_failed" : "lost",
-                 vC = oC === Bl.Yc.RESTORE_LOST,
-                 bC = KC && (0, al.v)(GL.adapter, lC, "lost" === LC, vC),
-                 hC = (0, Hl.j)(gL);
-               null === (AC = Av) || void 0 === AC || AC.reload(KC, lC, LC, null === hC || void 0 === hC ? void 0 : hC.message);
-               const kC = KC ? (0, Vl.Y)(LC, aC, hC) : null;
+               if ((0, dD.c)()) return;
+               const ls = Qs === tf.gd.WEBGPU,
+                 Fs = Ts === tf.gd.PIPELINE_FAILED ? "pipeline_failed" : "lost",
+                 vs = Ts === tf.gd.RESTORE_LOST,
+                 Us = ls && (0, Kf.u)(oF.adapter, fs, "lost" === Fs, vs),
+                 as = (0, Wf.h)(SF);
+               null === (Ks = Uv) || void 0 === Ks || Ks.reload(ls, fs, Fs, null === as || void 0 === as ? void 0 : as.message);
+               const Bs = ls ? (0, bf.bb)(Fs, ws, as) : null;
```

#### 720. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6334-L6336` → after: `L6557-L6559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6557-L6559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6557-L6559) · [Before (L6334-L6336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6334-L6336)

```diff
-                 (0, ho.countRenderLost)(LC, hC, GL);
-                 const DC = void 0 === hC ? "" : ` (${hC.message})`;
-                 return void CC.crash(ho.RENDER_RELOAD_SITE, new Error(`${(0,ho.renderReloadMessage)("webgpu",LC,lC)} and ${kC}${DC}`))
+                 (0, AT.countRenderLost)(Fs, as, oF);
+                 const Qs = void 0 === as ? "" : ` (${as.message})`;
+                 return void ss.crash(AT.RENDER_RELOAD_SITE, new Error(`${(0,AT.renderReloadMessage)("webgpu",Fs,fs)} and ${Bs}${Qs}`))
```

#### 721. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6339` → after: `L6562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6562) · [Before (L6339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6339)

```diff
-               "lost" === LC && (0, SP.u)();
+               "lost" === Fs && (0, dD.y)();
```

#### 722. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6341-L6344` → after: `L6564-L6567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6564-L6567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6564-L6567) · [Before (L6341-L6344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6341-L6344)

```diff
-                 if (jv.gaveUp(), !(0, VD.t)()) {
-                   (0, ho.countRenderLost)(LC, hC, GL);
-                   const DC = void 0 === hC ? "" : ` (${hC.message})`;
-                   return void CC.crash(ho.RENDER_RELOAD_SITE, new ho.GraphicsLostError(`${(0,ho.renderReloadMessage)(QC,LC,lC)} and ${VD.d}${DC}`))
+                 if (dv.gaveUp(), !(0, YQ.s)()) {
+                   (0, AT.countRenderLost)(Fs, as, oF);
+                   const Qs = void 0 === as ? "" : ` (${as.message})`;
+                   return void ss.crash(AT.RENDER_RELOAD_SITE, new AT.GraphicsLostError(`${(0,AT.renderReloadMessage)(Os,Fs,fs)} and ${YQ.f}${Qs}`))
```

#### 723. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6346` → after: `L6569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6569) · [Before (L6346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6346)

```diff
-                 console.warn(`${FA} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
+                 console.warn(`${zK} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
```

#### 724. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6352` → after: `L6575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6575) · [Before (L6352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6352)

```diff
-                 error: hC,
+                 error: as,
```

#### 725. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6355-L6356` → after: `L6578-L6579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6578-L6579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6578-L6579) · [Before (L6355-L6356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6355-L6356)

```diff
-               }), (0, SP.o)();
-               const rC = (0, cC.c)();
+               }), (0, dD.s)();
+               const As = (0, Hs.i)();
```

#### 726. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6362` → after: `L6585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6585) · [Before (L6362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6362)

```diff
-               const RC = (0, cC.l)((() => {
+               const ns = (0, Hs.t)((() => {
```

#### 727. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6372` → after: `L6595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6595) · [Before (L6372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6372)

```diff
-             CC.kind === Bl.V.SkyImages ? null === (DC = HK) || void 0 === DC || DC.onEvent(CC.payload) : CC.kind === Bl.V.EnvLighting && (WK = 1 === CC.payload[0])
+             ss.kind === tf.R.SkyImages ? null === (Qs = Wl) || void 0 === Qs || Qs.onEvent(ss.payload) : ss.kind === tf.R.EnvLighting && (Xl = 1 === ss.payload[0])
```

#### 728. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6394` → after: `L6617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6617) · [Before (L6394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6394)

```diff
-                   !1 !== DC || CC.isStopped ? !0 === DC && console.info(`${FA} terrain textures handed over again after the renderer lost them`) : console.warn(`${FA} the terrain textures couldn't be handed over again: the terrain draws blank`)
+                   !1 !== Qs || ss.isStopped ? !0 === Qs && console.info(`${zK} terrain textures handed over again after the renderer lost them`) : console.warn(`${zK} the terrain textures couldn't be handed over again: the terrain draws blank`)
```

#### 729. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6406` → after: `L6629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmPlay.js#L6629) · [Before (L6406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmPlay.js#L6406)

```diff
-               if (CC.forEachNetOut(Bc), wc(CC), (0, Wl.G)(CC, {
+               if (ss.forEachNetOut(JH), ZH(ss), (0, Xf.L)(ss, {
```
