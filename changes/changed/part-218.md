# Changed — Bundle Modifications Report (Part 218 / 231)

- **Updated at**: `2026-12-07T06:03 JST`
- **Part**: `218 / 231` (**361** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 217](part-217.md) · [Part 219 →](part-219.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmPlay.js` (03psyh.04fd175c → g2svyd.62c6887b · continued)

- **File**: `bundles/bloxd.io/chunks/js/wasmPlay.js` (1235 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f)

#### 390. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3129-L3155` → after: `L3167-L3178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3167-L3178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3167-L3178) · [Before (L3129-L3155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3129-L3155)

```diff
-           }] = await Promise.all([Promise[ss[16] + ss[17]]()[ss[18]]((() => qs(1480))), Promise[ss[16] + ss[17]]()[ss[18]](((...Ps) => (Ps[ss[2]] = ss[0], "D_UAGE" in Ms && function(...Ms) {
-             zs(Ms[ss[2]] = ss[0], Ms[ss[23]] = function(qs) {
-               var Ps = [];
-               return (qs === ss[6] || qs >= ss[10]) && Ms[-ss[19]](Ps, [], qs, ss[0]), Ps
-             }, Ms[-ss[19]] = function(...qs) {
-               for (qs[ss[2]] = ss[10], qs[ss[10]] = qs[ss[29]]; qs[ss[10]] < qs[ss[4]]; qs[ss[10]]++) {
-                 if (qs[ss[6]].length !== qs[ss[10]]) return;
-                 for (qs[-ss[20]] = ss[0]; qs[-ss[20]] < qs[ss[4]]; qs[-ss[20]]++) Ms[ss[4]](qs[ss[6]], [qs[ss[10]], qs[-ss[20]]]) && (zs(qs[ss[6]].push([qs[ss[10]], qs[-ss[20]]]), Ms[-ss[19]](qs[ss[0]], qs[ss[6]], qs[ss[4]], qs[ss[10]] + ss[6])), qs[ss[6]].length === qs[ss[4]] && … [truncated]
-               }
-             }, Ms[-ss[21]] = function(Ms) {
-               var qs, Ps, as = [];
-               for (qs = Ms.length, Ps = ss[0]; Ps < qs; Ps++) {
-                 var Ys;
-                 for (as[Ps] = "", Ys = ss[0]; Ys < qs; Ys++) as[Ps] += Ms[Ps][ss[6]] === Ys ? "Q" : "."
-               }
-               return as
- ... (11 more removed lines; see GitHub link above)
+           }] = await Promise.all([Promise[ss[8] + ss[9]]()[ss[10]](((...ks) => (ks[ss[0]] = ss[2], "HGHlnlP" in Cs && function(...Cs) {
+             Cs[ss[0]] = ss[2]
+           }(), ts(1438)))), Promise[ss[8] + ss[9]]()[ss[10]](((...ks) => (ks[ss[0]] = ss[2], "WYyhjx" in Cs && function(...Cs) {
+             ps(Cs[ss[0]] = ss[2], Cs[ss[5]] = function(Cs) {
+               var ts, ks, os, Es, Ps = Cs.length;
+               for (ps(ts = [], ks = ss[2]), os = ss[2]; os < Ps; os++) ts.push(os !== ss[2] && Cs[os] > Cs[os - ss[1]] ? ts[os - ss[1]] + ss[1] : ss[1]);
+               for (Es = Ps - ss[1]; Es >= ss[2]; Es--) Es !== Ps - ss[1] && Cs[Es] > Cs[Es + ss[1]] && (ts[Es] = Math.max(ts[Es], ts[Es + ss[1]] + ss[1])), ks += ts[Es];
+               return ks
+             }, console.log(Cs[ss[5]]))
+           }(), ts(1350))))]), xs = Os.getHttpUrlFromWebSocketUrl(ks.endpoint), Ds = ks[ss[12] + ss[13]] === ss[7] ? ss[11] : await ks[ss[12] + ss[13]]();
+           await hs("" + xs + os, Es, {
+             retries: Ps
```

#### 391. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3159-L3178` → after: `L3182-L3186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3182-L3186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3182-L3186) · [Before (L3159-L3178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3159-L3178)

```diff
-         "xeBJeiU" in Ms && function(...Ms) {
-           zs(Ms[ss[2]] = ss[0], Ms[ss[28]] = function(...qs) {
-             return qs[ss[2]] = ss[4], Ms[ss[17]]({}, qs[ss[0]], qs[ss[6]])
-           }, Ms[ss[17]] = function(qs, Ps, as) {
-             var Ys, bs, gs, vs = {};
-             if (qs[Ps + as] !== ss[26]) return qs[Ps + as];
-             if (Ps === as) return ss[27];
-             for (Ys = ss[0]; Ys < Ps.length; Ys++) vs[Ps[Ys]] === ss[26] && (vs[Ps[Ys]] = ss[0]), vs[as[Ys]] === ss[26] && (vs[as[Ys]] = ss[0]), zs(vs[Ps[Ys]]++, vs[as[Ys]]--);
-             for (bs in vs)
-               if (vs[bs] !== ss[0]) return qs[Ps + as] = ss[22], ss[22];
-             for (gs = ss[6]; gs < Ps.length; gs++)
-               if (Ms[ss[17]](qs, Ps.substr(ss[0], gs), as.substr(ss[0], gs)) && Ms[ss[17]](qs, Ps.substr(gs), as.substr(gs)) || Ms[ss[17]](qs, Ps.substr(ss[0], gs), as.substr(as.length - gs)) && Ms[ss[17]](qs, Ps.substr(gs), as.substr(ss[0], as.length - gs))) return qs[Ps + as] = … [truncated]
-             return qs[Ps + as] = ss[22], ss[22]
-           }, console.log(Ms[ss[28]]))
-         }();
-         const as = function(ss, Ms, qs, Ps) {
- ... (4 more removed lines; see GitHub link above)
+         const os = function(ss, Cs, ts, ks) {
+           const os = [];
+           mo(os, ss), mo(os, Cs), mo(os, ts);
+           for (const Es of ks) os.push(Es);
+           return os
```

#### 392. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3181-L3198` → after: `L3189-L3192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3189-L3192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3189-L3192) · [Before (L3181-L3198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3181-L3198)

```diff
-           function Ys(...Ms) {
-             zs(Ms[ss[2]] = ss[0], Ms[ss[32]] = function(...qs) {
-               return qs[ss[2]] = ss[4], Ms[-ss[6]]({}, qs[ss[0]], qs[ss[6]])
-             }, Ms[-ss[6]] = function(...qs) {
-               if (zs(qs[ss[2]] = ss[29], qs[-ss[3]] = {}), qs[ss[0]][qs[ss[6]] + qs[ss[4]]] !== ss[26]) return qs[ss[0]][qs[ss[6]] + qs[ss[4]]];
-               if (qs[ss[6]] === qs[ss[4]]) return ss[27];
-               for (qs[-ss[30]] = ss[0]; qs[-ss[30]] < qs[ss[6]].length; qs[-ss[30]]++) qs[-ss[3]][qs[ss[6]][qs[-ss[30]]]] === ss[26] && (qs[-ss[3]][qs[ss[6]][qs[-ss[30]]]] = ss[0]), qs[-ss[3]][qs[ss[4]][qs[-ss[30]]]] === ss[26] && (qs[-ss[3]][qs[ss[4]][qs[-ss[30]]]] = ss[0]), zs( … [truncated]
-               for (qs[ss[5]] in qs[-ss[3]])
-                 if (qs[-ss[3]][qs[ss[5]]] !== ss[0]) return qs[ss[0]][qs[ss[6]] + qs[ss[4]]] = ss[22], ss[22];
-               for (qs[-ss[31]] = ss[6]; qs[-ss[31]] < qs[ss[6]].length; qs[-ss[31]]++)
-                 if (Ms[-ss[6]](qs[ss[0]], qs[ss[6]].substr(ss[0], qs[-ss[31]]), qs[ss[4]].substr(ss[0], qs[-ss[31]])) && Ms[-ss[6]](qs[ss[0]], qs[ss[6]].substr(qs[-ss[31]]), qs[ss[4]].substr(qs[-ss[31]])) || Ms[-ss[6]](qs[ss[0]], qs[ss[6]].substr(ss[0], qs[-ss[31]]), qs[ss[4]].su … [truncated]
-               return qs[ss[0]][qs[ss[6]] + qs[ss[4]]] = ss[22], ss[22]
-             }, console.log(Ms[ss[32]]))
-           }
-           "y7yiJn" + ss[63] in Ms && Ys(), await vs(qs, "/persisted/keep-alive", {
-             type: "hz",
- ... (2 more removed lines; see GitHub link above)
+           await zs(Cs, "/persisted/keep-alive", {
+             type: "lx",
+             data: os
+           }, ss[4])
```

#### 393. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3203-L3261` → after: `L3197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3197) · [Before (L3203-L3261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3203-L3261)

```diff
-       const Fs = (qs, Ps) => ("Rfs0y5T" in Ms && function() {
-         ! function(...Ms) {
-           function qs(...Ms) {
-             for (zs(Ms[ss[2]] = ss[6], Ms[ss[6]] = [], Ms[ss[4]] = ss[0], Ms[-ss[33]] = Ms[ss[0]].length, Ms[-ss[34]] = ss[26], Ms[ss[35]] = ss[26]); Ms[ss[4]] < Ms[-ss[33]];) zs(Ms[-ss[34]] = Ms[ss[0]].charCodeAt(Ms[ss[4]]++), Ms[-ss[34]] >= ss[41] && Ms[-ss[34]] <= 56319 && Ms[ … [truncated]
-             return Ms[ss[6]]
-           }
- 
-           function Ps(...qs) {
-             for (zs(qs[ss[2]] = ss[6], qs[ss[23]] = qs[ss[0]].length, qs[ss[37]] = -ss[6], qs[-ss[38]] = ss[26], qs[ss[40]] = ""); ++qs[ss[37]] < qs[ss[23]];) qs[-ss[38]] = qs[ss[0]][qs[ss[37]]], qs[-ss[38]] > 65535 && zs(qs[-ss[38]] -= ss[39], qs[ss[40]] += Ms[ss[23]](qs[-ss[38] … [truncated]
-             return qs[ss[40]]
-           }
- 
-           function as(...Ms) {
-             if (Ms[ss[2]] = ss[6], Ms[ss[0]] >= ss[41] && Ms[ss[0]] <= 57343) throw Error("Lone surrogate U+" + Ms[ss[0]].toString(16).toUpperCase() + " is not a scalar value")
-           }
- 
- ... (43 more removed lines; see GitHub link above)
+       const hs = (...Cs) => (Cs[ss[0]] = ss[3], Object.getOwnPropertyDescriptor(Cs[ss[2]], Cs[ss[1]]));
```

#### 394. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3266-L3288` → after: `L3202-L3218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3202-L3218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3202-L3218) · [Before (L3266-L3288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3266-L3288)

```diff
-       wa = (...qs) => {
-         if (qs[ss[2]] = ss[0], "G8_Dpe1" in Ms && function(...Ms) {
-             Ms[ss[2]] = ss[0]
-           }(), (ss[0], Na[ss[63]])(), Fs(navigator, Ps) !== ss[26]) {
-           function vs(...Ms) {
-             zs(Ms[ss[2]] = ss[0], Ms[-ss[67]] = function(...Ms) {
-               for (zs(Ms[ss[2]] = ss[6], Ms[ss[23]] = ss[0], Ms[ss[4]] = {}, Ms[ss[64]] = ss[0], Ms[ss[65]] = ss[0], Ms[ss[66]] = ss[0], Ms[ss[44]] = Ms[ss[0]].length), Ms[-ss[6]] = ss[0]; Ms[-ss[6]] < Ms[ss[44]]; Ms[-ss[6]]++) {
-                 for (zs(Ms[ss[4]] = {}, Ms[ss[64]] = ss[0], Ms[ss[65]] = ss[6]), Ms[ss[21]] = Ms[-ss[6]] + ss[6]; Ms[ss[21]] < Ms[ss[44]]; Ms[ss[21]]++) Ms[ss[0]][Ms[-ss[6]]].x !== Ms[ss[0]][Ms[ss[21]]].x || Ms[ss[0]][Ms[-ss[6]]].y !== Ms[ss[0]][Ms[ss[21]]].y ? (Ms[ss[0]][Ms[-ss[ … [truncated]
-                 zs(Ms[ss[64]] += Ms[ss[65]], Ms[ss[23]] = Math.max(Ms[ss[23]], Ms[ss[64]]))
-               }
-               return Ms[ss[23]]
-             }, console.log(Ms[-ss[67]]))
-           }
-           return "eRKHRrg" in Ms && vs(), Ys
-         }
-         if (Fs(window, as) === ss[26]) {
- ... (7 more removed lines; see GitHub link above)
+       sE = () => {
+         if ((0, No.I)(), hs(navigator, ks) !== ss[11]) {
+           function ts() {
+             function Cs(...Cs) {
+               return Cs[ss[0]] = ss[1], Cs[ss[2]][ss[1]] * ss[15] + (Cs[ss[2]][ss[2]] < ss[2] ? ss[14] | Cs[ss[2]][ss[2]] : Cs[ss[2]][ss[2]])
+             }
+ 
+             function ts(Cs) {
+               switch (((Cs & ss[14]) !== ss[2]) * ss[1] + (Cs < ss[2]) * ss[3]) {
+                 case ss[2]:
+                   return [Cs % ss[14], Math.trunc(Cs / ss[15])];
+                 case ss[1]:
+                   return [Cs % ss[14] - ss[14], Math.trunc(Cs / ss[15]) + ss[1]];
+                 case ss[3]:
+                   return [((Cs + ss[14]) % ss[14] + ss[14]) % ss[14], Math.round(Cs / ss[15])];
+                 case ss[4]:
+ ... (1 more added lines; see GitHub link above)
```

#### 395. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3290` → after: `L3220-L3227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3220-L3227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3220-L3227) · [Before (L3290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3290)

```diff
-             }, console.log(Ms[ss[23]]))
+             }
+             let ks = Cs([ss[3], ss[16]]),
+               os = Cs([ss[1], ss[3]]),
+               Es = ks + os,
+               Ps = Es - os,
+               Os = Ps * ss[3],
+               zs = Os / ss[3];
+             ps(console.log(ts(Es)), console.log(ts(Ps)), console.log(ts(Os)), console.log(ts(zs)))
```

#### 396. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3292` → after: `L3229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3229) · [Before (L3292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3292)

```diff
-           return "cp3pajK" in Ms && Xs(), bs
+           return "uqfc7_" in Cs && ts(), Es
```

#### 397. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3294` → after: `L3231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3231) · [Before (L3294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3294)

```diff
-         return gs
+         return hs(window, os) === ss[11] ? Ps : Os
```

#### 398. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3296-L3297` → after: `L3233-L3248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3233-L3248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3233-L3248) · [Before (L3296-L3297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3296-L3297)

```diff
-         "zZlNg2A" in Ms && function(...Ms) {
-           Ms[ss[2]] = ss[0]
+         "Q_TaTl" in Cs && function(...Cs) {
+           Cs[ss[0]] = ss[2];
+           const ts = require("path"),
+             {
+               version: ks
+             } = require("../../package"),
+             {
+               version: os
+             } = require("@redacted/enterprise-plugin/package"),
+             {
+               version: Es
+             } = require("@redacted/components/package"),
+             {
+               sdkVersion: Ps
+             } = require("@redacted/enterprise-plugin");
+           require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), ts.resolve(__dirname, "../redacted.js")
```

#### 399. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3300` → after: `L3251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3251) · [Before (L3300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3300)

```diff
-           const as = wa(),
+           const os = sE(),
```

#### 400. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3303-L3314` → after: `L3254-L3275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3254-L3275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3254-L3275) · [Before (L3303-L3314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3303-L3314)

```diff
-             } = await Promise[ss[16] + ss[17]]()[ss[18]]((() => ("L6G9SZC" in Ms && function(...Ms) {
-               Ms[ss[2]] = ss[0]
-             }(), qs(2161))));
-           await Ys(ss[76] + ss[77] + "post", ((...qs) => (qs[ss[2]] = ss[0], "cLcNY4p" in Ms && function(...Ms) {
-             zs(Ms[ss[2]] = ss[0], Ms[-ss[75]] = function(...Ms) {
-               for (zs(Ms[ss[2]] = ss[6], Ms[-ss[72]] = Ms[ss[0]].length, Ms[ss[73]] = [], Ms[ss[5]] = ss[0]), Ms[ss[10]] = ss[0]; Ms[ss[10]] < Ms[-ss[72]]; Ms[ss[10]]++) Ms[ss[73]].push(Ms[ss[10]] !== ss[0] && Ms[ss[0]][Ms[ss[10]]] > Ms[ss[0]][Ms[ss[10]] - ss[6]] ? Ms[ss[73]][Ms[ … [truncated]
-               for (Ms[ss[74]] = Ms[-ss[72]] - ss[6]; Ms[ss[74]] >= ss[0]; Ms[ss[74]]--) Ms[ss[74]] !== Ms[-ss[72]] - ss[6] && Ms[ss[0]][Ms[ss[74]]] > Ms[ss[0]][Ms[ss[74]] + ss[6]] && (Ms[ss[73]][Ms[ss[74]]] = Math.max(Ms[ss[73]][Ms[ss[74]]], Ms[ss[73]][Ms[ss[74]] + ss[6]] + ss[6] … [truncated]
-               return Ms[ss[5]]
-             }, console.log(Ms[-ss[75]]))
-           }(), vs(Ps, "/images/" + as + ".png", {
-             block: as
-           }, ss[0]))), 8e3)
+             } = await Promise[ss[8] + ss[9]]()[ss[10]](((...ks) => (ks[ss[0]] = ss[2], "RmTKjL" in Cs && function(...Cs) {
+               function ts(...Cs) {
+                 return Cs[ss[0]] = ss[1], Cs[ss[2]][ss[1]] * ss[15] + (Cs[ss[2]][ss[2]] < ss[2] ? ss[14] | Cs[ss[2]][ss[2]] : Cs[ss[2]][ss[2]])
+               }
+ 
+               function ks(...Cs) {
+                 switch (Cs[ss[0]] = ss[1], ((Cs[ss[2]] & ss[14]) !== ss[2]) * ss[1] + (Cs[ss[2]] < ss[2]) * ss[3]) {
+                   case ss[2]:
+                     return [Cs[ss[2]] % ss[14], Math.trunc(Cs[ss[2]] / ss[15])];
+                   case ss[1]:
+                     return [Cs[ss[2]] % ss[14] - ss[14], Math.trunc(Cs[ss[2]] / ss[15]) + ss[1]];
+                   case ss[3]:
+                     return [((Cs[ss[2]] + ss[14]) % ss[14] + ss[14]) % ss[14], Math.round(Cs[ss[2]] / ss[15])];
+                   case ss[4]:
+                     return [Cs[ss[2]] % ss[14], Math.trunc(Cs[ss[2]] / ss[15])]
+                 }
+ ... (6 more added lines; see GitHub link above)
```

#### 401. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3316-L3333` → after: `L3277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3277) · [Before (L3316-L3333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3316-L3333)

```diff
-           function Fs(...Ms) {
-             Ms[ss[2]] = ss[0];
-             const qs = require("path"),
-               {
-                 version: Ps
-               } = require("../../package"),
-               {
-                 version: as
-               } = require("@redacted/enterprise-plugin/package"),
-               {
-                 version: Ys
-               } = require("@redacted/components/package"),
-               {
-                 sdkVersion: bs
-               } = require("@redacted/enterprise-plugin");
-             require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), qs.resolve(__dirname, "../redacted.js")
- ... (2 more removed lines; see GitHub link above)
+           console.error(ss[20] + ss[21] + "post failed:", Es)
```

#### 402. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3337-L3338` → after: `L3281-L3282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3281-L3282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3281-L3282) · [Before (L3337-L3338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3337-L3338)

```diff
-     var ja = qs(44228);
-     const ma = 1e3 * ja.b.seatReservationSeconds - 3e3;
+     var tE = ts(44270);
+     const kE = 1e3 * tE.c.seatReservationSeconds - 3e3;
```

#### 403. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3341` → after: `L3285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3285) · [Before (L3341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3341)

```diff
-         var Ms, qs, Ps, as;
+         var Cs, ts, ks, os;
```

#### 404. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3343-L3344` → after: `L3287-L3288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3287-L3288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3287-L3288) · [Before (L3343-L3344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3343-L3344)

```diff
-         this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.use = "unused", this.wallNow  … [truncated]
-         const bs = null !== (as = Ys.fetch) && void 0 !== as ? as : fetch;
+         this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.use = "unused", this.wallNow  … [truncated]
+         const Ps = null !== (os = Es.fetch) && void 0 !== os ? os : fetch;
```

#### 405. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3366` → after: `L3310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3310) · [Before (L3366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3366)

```diff
-         (0, jM.r)(ss);
+         (0, mC.x)(ss);
```

#### 406. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3377-L3378` → after: `L3321-L3322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3321-L3322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3321-L3322) · [Before (L3377-L3378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3377-L3378)

```diff
-         } catch (as) {
-           if ((0, jM.r)(ss), !Ms) throw as;
+         } catch (os) {
+           if ((0, mC.x)(ss), !Cs) throw os;
```

#### 407. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3383` → after: `L3327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3327) · [Before (L3383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3383)

```diff
-         if ((0, jM.r)(ss), !(this.ageMs() > ma)) return this.use = "taken", Ps;
+         if ((0, mC.x)(ss), !(this.ageMs() > kE)) return this.use = "taken", ks;
```

#### 408. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3390-L3392` → after: `L3334-L3336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3334-L3336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3334-L3336) · [Before (L3390-L3392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3390-L3392)

```diff
-           const as = this.holdLeftMs();
-           if (!(qs instanceof PM.m) || qs.code !== Ps.b.duplicateLobbyNameError.code || 0 === as) throw qs;
-           return await this.sleep(as + 500, Ms), ss()
+           const os = this.holdLeftMs();
+           if (!(ts instanceof kC.t) || ts.code !== ks.b.duplicateLobbyNameError.code || 0 === os) throw ts;
+           return await this.sleep(os + 500, Cs), ss()
```

#### 409. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3403` → after: `L3347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3347) · [Before (L3403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3403)

```diff
-           bC: Math.round(this.ageMs())
+           ZJ: Math.round(this.ageMs())
```

#### 410. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3417` → after: `L3361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3361) · [Before (L3417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3417)

```diff
-         return Math.max(0, 1e3 * ja.b.seatReservationSeconds - qs)
+         return Math.max(0, 1e3 * tE.c.seatReservationSeconds - ts)
```

#### 411. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3423` → after: `L3367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3367) · [Before (L3423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3423)

```diff
-         (0, jM.i)(this.follow.controller, ss)
+         (0, mC.k)(this.follow.controller, ss)
```

#### 412. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3426` → after: `L3370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3370) · [Before (L3426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3426)

```diff
-     var MY = qs(44289);
+     var EE = ts(44328);
```

#### 413. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3454-L3456` → after: `L3398-L3400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3398-L3400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3398-L3400) · [Before (L3454-L3456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3454-L3456)

```diff
-         if (ss === lq.pe.Retire) return void(Ps && !Ps.gone && (this.endWorker(Ms), Ps.started = !1, this.giveUp(Ms, "had its tables trap twice", "every meshing worker's tables trapped twice")));
-         const as = null === Ps || void 0 === Ps ? void 0 : Ps.worker;
-         if (!as || !Ps.started) return;
+         if (ss === yt.ee.Retire) return void(ks && !ks.gone && (this.endWorker(Cs), ks.started = !1, this.giveUp(Cs, "had its tables trap twice", "every meshing worker's tables trapped twice")));
+         const os = null === ks || void 0 === ks ? void 0 : ks.worker;
+         if (!os || !ks.started) return;
```

#### 414. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3459` → after: `L3403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3403) · [Before (L3459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3459)

```diff
-         ss === lq.pe.Mesh && Ps.heapRetries > 0 && (Ps.heapRetries--, bs = this.pooled(Ys, !0)), bs ??= this.buffer(Ys), new Uint8Array(bs, 0, Ys).set(qs), as.postMessage({
+         ss === yt.ee.Mesh && ks.heapRetries > 0 && (ks.heapRetries--, Ps = this.pooled(Es, !0)), Ps ??= this.buffer(Es), new Uint8Array(Ps, 0, Es).set(ts), os.postMessage({
```

#### 415. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3504` → after: `L3448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3448) · [Before (L3504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3504)

```diff
-         let as;
+         let os;
```

#### 416. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3507` → after: `L3451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3451) · [Before (L3507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3507)

```diff
-           as = Ps.create()
+           os = ks.create()
```

#### 417. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3511` → after: `L3455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3455) · [Before (L3511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3511)

```diff
-         Ms.worker = as, as.onmessage = qs => {
+         Cs.worker = os, os.onmessage = ts => {
```

#### 418. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3515-L3519` → after: `L3459-L3463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3459-L3463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3459-L3463) · [Before (L3515-L3519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3515-L3519)

```diff
-           Ms.worker === as && this.onReply(ss, Ps)
-         }, as.onmessageerror = () => {
-           Ms.worker === as && this.lose(ss, "a reply could not be read")
-         }, as.onerror = qs => {
-           qs.preventDefault(), Ms.worker === as && this.lose(ss, qs.message || "its script failed")
+           Cs.worker === os && this.onReply(ss, ks)
+         }, os.onmessageerror = () => {
+           Cs.worker === os && this.lose(ss, "a reply could not be read")
+         }, os.onerror = ts => {
+           ts.preventDefault(), Cs.worker === os && this.lose(ss, ts.message || "its script failed")
```

#### 419. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3522` → after: `L3466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3466) · [Before (L3522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3522)

```diff
-           as.postMessage({
+           os.postMessage({
```

#### 420. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3528` → after: `L3472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3472) · [Before (L3528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3528)

```diff
-           return console.warn(`[bloxd-wasm-client] meshing worker ${ss} could not be sent the module`, Ys), as.terminate(), Ms.worker = null, void this.start(ss)
+           return console.warn(`[bloxd-wasm-client] meshing worker ${ss} could not be sent the module`, Es), os.terminate(), Cs.worker = null, void this.start(ss)
```

#### 421. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3530` → after: `L3474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3474) · [Before (L3530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3530)

```diff
-         Ms.watch = new MY.i(MY.e, (Ms => {
+         Cs.watch = new EE.h(EE.b, (Cs => {
```

#### 422. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3540` → after: `L3484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3484) · [Before (L3540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3540)

```diff
-             aY(qs), qs.started = !0, this.options.write(0, lq.le.WorkerStarted, 0, ss, 0, qY);
+             zE(ts), ts.started = !0, this.options.write(0, yt.ae.WorkerStarted, 0, ss, 0, PE);
```

#### 423. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3546-L3547` → after: `L3490-L3491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3490-L3491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3490-L3491) · [Before (L3546-L3547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3546-L3547)

```diff
-             var Ps, as;
-             null === (Ps = (as = this.options).onMemoryStats) || void 0 === Ps || Ps.call(as, ss, Ms.stats);
+             var ks, os;
+             null === (ks = (os = this.options).onMemoryStats) || void 0 === ks || ks.call(os, ss, Cs.stats);
```

#### 424. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3550` → after: `L3494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3494) · [Before (L3550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3550)

```diff
-             const Ps = Ms.status === lq.Ib.Trapped;
+             const ks = Cs.status === yt.Gb.Trapped;
```

#### 425. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3553` → after: `L3497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3497) · [Before (L3553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3553)

```diff
-               else if (qs.startsWithoutResult = 0, qs.trapsWithoutResult = 0, Ms.status === lq.Ib.Refused) {
+               else if (ts.startsWithoutResult = 0, ts.trapsWithoutResult = 0, Cs.status === yt.Gb.Refused) {
```

#### 426. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3560` → after: `L3504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3504) · [Before (L3560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3560)

```diff
-                 this.countFailedJob(yq.b.test(qs), "light_refused_input", qs), this.logRefusal(ss, qs)
+                 this.countFailedJob(Zt.d.test(ts), "light_refused_input", ts), this.logRefusal(ss, ts)
```

#### 427. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3562` → after: `L3506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3506) · [Before (L3562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3562)

```diff
-               Ms.status === lq.Ib.HeapRefused && (qs.heapRetries = Math.min(qs.heapRetries + 1, 4), this.logHeapRefusal(ss))
+               Cs.status === yt.Gb.HeapRefused && (ts.heapRetries = Math.min(ts.heapRetries + 1, 4), this.logHeapRefusal(ss))
```

#### 428. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3564` → after: `L3508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3508) · [Before (L3564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3564)

```diff
-             if (this.options.write(Ms.jobId, lq.le.JobResult, Ms.status, ss, Ms.workerUs, new Uint8Array(Ms.bytes, 0, Ms.len)), this.recycle(Ms.bytes), Ms.spare && this.recycle(Ms.spare), !Ps) break;
+             if (this.options.write(Cs.jobId, yt.ae.JobResult, Cs.status, ss, Cs.workerUs, new Uint8Array(Cs.bytes, 0, Cs.len)), this.recycle(Cs.bytes), Cs.spare && this.recycle(Cs.spare), !ks) break;
```

#### 429. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3566` → after: `L3510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3510) · [Before (L3566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3566)

```diff
-               this.lose(ss, `the tables trapped its wasm: ${Ms.trap}`);
+               this.lose(ss, `the tables trapped its wasm: ${Cs.trap}`);
```

#### 430. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3570-L3571` → after: `L3514-L3515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3514-L3515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3514-L3515) · [Before (L3570-L3571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3570-L3571)

```diff
-             const as = qs.trapsWithoutResult > 6;
-             qs.gone ||= as, this.lose(ss, `a job trapped its wasm: ${Ms.trap}`), as && this.giveUp(ss, `trapped ${qs.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
+             const os = ts.trapsWithoutResult > 6;
+             ts.gone ||= os, this.lose(ss, `a job trapped its wasm: ${Cs.trap}`), os && this.giveUp(ss, `trapped ${ts.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
```

#### 431. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3586-L3587` → after: `L3530-L3531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3530-L3531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3530-L3531) · [Before (L3586-L3587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3586-L3587)

```diff
-         const Ps = (null !== (qs = this.refusals.get(Ms)) && void 0 !== qs ? qs : 0) + 1;
-         this.refusals.set(Ms, Ps), (0, DP.x)(Ps) && console.warn(`[bloxd-wasm-client] meshing worker ${ss} refused a chunk (${Ps} so far for this reason): ${Ms}`)
+         const ks = (null !== (ts = this.refusals.get(Cs)) && void 0 !== ts ? ts : 0) + 1;
+         this.refusals.set(Cs, ks), (0, Ak.x)(ks) && console.warn(`[bloxd-wasm-client] meshing worker ${ss} refused a chunk (${ks} so far for this reason): ${Cs}`)
```

#### 432. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3597` → after: `L3541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3541) · [Before (L3597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3597)

```diff
-           }, console.warn(`[bloxd-wasm-client] meshing worker ${ss} ${Ms}: giving up on it`), this.slots.every((ss => ss.gone))) {
+           }, console.warn(`[bloxd-wasm-client] meshing worker ${ss} ${Cs}: giving up on it`), this.slots.every((ss => ss.gone))) {
```

#### 433. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3605` → after: `L3549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3549) · [Before (L3605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3605)

```diff
-               return `worker ${Ms} ${null!==(qs=null===(Ps=ss.goneFor)||void 0===Ps?void 0:Ps.why)&&void 0!==qs?qs:"went"}`
+               return `worker ${Cs} ${null!==(ts=null===(ks=ss.goneFor)||void 0===ks?void 0:ks.why)&&void 0!==ts?ts:"went"}`
```

#### 434. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3607` → after: `L3551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3551) · [Before (L3607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3607)

```diff
-           this.options.fail(1 === ss.size ? qs : `no meshing worker is left (${Ms.join(", ")})`)
+           this.options.fail(1 === ss.size ? ts : `no meshing worker is left (${Cs.join(", ")})`)
```

#### 435. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3611` → after: `L3555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3555) · [Before (L3611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3611)

```diff
-         console.warn(`[bloxd-wasm-client] meshing worker ${ss} was lost: ${Ms}`), this.endWorker(ss), this.stopped || (qs ? qs() : this.options.onWorkerLost(Ms), this.tellLost(ss), this.start(ss))
+         console.warn(`[bloxd-wasm-client] meshing worker ${ss} was lost: ${Cs}`), this.endWorker(ss), this.stopped || (ts ? ts() : this.options.onWorkerLost(Cs), this.tellLost(ss), this.start(ss))
```

#### 436. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3615-L3616` → after: `L3559-L3560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3559-L3560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3559-L3560) · [Before (L3615-L3616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3615-L3616)

```diff
-         const as = this.slots[ss];
-         aY(as), null === (Ms = as.worker) || void 0 === Ms || Ms.terminate(), as.worker = null, as.heapRetries = 0, null === (qs = (Ps = this.options).onMemoryGone) || void 0 === qs || qs.call(Ps, ss)
+         const os = this.slots[ss];
+         zE(os), null === (Cs = os.worker) || void 0 === Cs || Cs.terminate(), os.worker = null, os.heapRetries = 0, null === (ts = (ks = this.options).onMemoryGone) || void 0 === ts || ts.call(ks, ss)
```

#### 437. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3620` → after: `L3564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3564) · [Before (L3620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3620)

```diff
-         Ms.started && (Ms.started = !1, this.options.write(0, lq.le.WorkerLost, 0, ss, 0, qY))
+         Cs.started && (Cs.started = !1, this.options.write(0, yt.ae.WorkerLost, 0, ss, 0, PE))
```

#### 438. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3624` → after: `L3568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3568) · [Before (L3624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3624)

```diff
-         return null !== (Ms = this.pooled(ss)) && void 0 !== Ms ? Ms : new ArrayBuffer(Math.max(16384, ss))
+         return null !== (Cs = this.pooled(ss)) && void 0 !== Cs ? Cs : new ArrayBuffer(Math.max(16384, ss))
```

#### 439. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3629-L3631` → after: `L3573-L3575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3573-L3575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3573-L3575) · [Before (L3629-L3631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3629-L3631)

```diff
-         for (let as = 0; as < this.pool.length; as++) {
-           const Ps = this.pool[as].byteLength;
-           Ps >= ss && (qs < 0 || (Ms ? Ps > this.pool[qs].byteLength : Ps < this.pool[qs].byteLength)) && (qs = as)
+         for (let os = 0; os < this.pool.length; os++) {
+           const ks = this.pool[os].byteLength;
+           ks >= ss && (ts < 0 || (Cs ? ks > this.pool[ts].byteLength : ks < this.pool[ts].byteLength)) && (ts = os)
```

#### 440. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3646-L3652` → after: `L3590-L3596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3590-L3596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3590-L3596) · [Before (L3646-L3652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3646-L3652)

```diff
-     var YY = qs(38924),
-       bY = qs(38951),
-       gY = qs(44291),
-       vY = qs(44300),
-       FY = (qs(38974), qs(38728)),
-       zY = qs(44307),
-       XY = qs(39051);
+     var hE = ts(39081),
+       pE = ts(39099),
+       xE = ts(44337),
+       DE = ts(44345),
+       qE = (ts(39128), ts(38883)),
+       fE = ts(44351),
+       HE = ts(39214);
```

#### 441. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3660` → after: `L3604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3604) · [Before (L3660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3660)

```diff
-       const Ms = await (0, zY.k)(ss);
+       const Cs = await (0, fE.f)(ss);
```

#### 442. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3666` → after: `L3610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3610) · [Before (L3666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3666)

```diff
-         } = (0, XY.m)(Ms);
+         } = (0, HE.n)(Cs);
```

#### 443. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3679` → after: `L3623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3623) · [Before (L3679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3679)

```diff
-         this.session = ss, this.sources = Ms, this.warn = qs, this.load = Ps, this.nextPoll = 0, this.kB = !1, this.warned = new Set
+         this.session = ss, this.sources = Cs, this.warn = ts, this.load = ks, this.nextPoll = 0, this.Nf = !1, this.warned = new Set
```

#### 444. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3690` → after: `L3634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3634) · [Before (L3690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3690)

```diff
-         this.kB = !0
+         this.Nf = !0
```

#### 445. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3693` → after: `L3637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3637) · [Before (L3693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3693)

```diff
-         var qs, Ps, as, Ys, bs;
+         var ts, ks, os, Es, Ps;
```

#### 446. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3700-L3701` → after: `L3644-L3645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3644-L3645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3644-L3645) · [Before (L3700-L3701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3700-L3701)

```diff
-           const Ms = null !== (Fs = vs) && void 0 !== Fs ? Fs : `block image ${ss}`;
-           this.warned.has(Ms) || (this.warned.add(Ms), this.warn(`sun shadow plane texture ${Ms} didn't load: its blocks cast no shadow`, zs))
+           const Cs = null !== (hs = zs) && void 0 !== hs ? hs : `block image ${ss}`;
+           this.warned.has(Cs) || (this.warned.add(Cs), this.warn(`sun shadow plane texture ${Cs} didn't load: its blocks cast no shadow`, ps))
```

#### 447. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3703-L3714` → after: `L3647-L3658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3647-L3658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3647-L3658) · [Before (L3703-L3714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3703-L3714)

```diff
-         this.kB || this.session.setSunShadowTexture(ss, Ms, null !== (qs = null === (Ps = gs) || void 0 === Ps ? void 0 : Ps.width) && void 0 !== qs ? qs : 0, null !== (as = null === (Ys = gs) || void 0 === Ys ? void 0 : Ys.height) && void 0 !== as ? as : 0, null === (bs = gs) || … [truncated]
-       }
-     }
-     var OY = qs(38846),
-       JY = qs(39039),
-       iY = qs(44311),
-       DY = qs(44315),
-       tY = qs(39046),
-       GY = qs(39049),
-       ZY = qs(36505),
-       UY = qs(36294),
-       QY = qs(44322);
+         this.Nf || this.session.setSunShadowTexture(ss, Cs, null !== (ts = null === (ks = Os) || void 0 === ks ? void 0 : ks.width) && void 0 !== ts ? ts : 0, null !== (os = null === (Es = Os) || void 0 === Es ? void 0 : Es.height) && void 0 !== os ? os : 0, null === (Ps = Os) || … [truncated]
+       }
+     }
+     var XE = ts(39006),
+       AE = ts(39198),
+       SE = ts(44360),
+       uE = ts(44363),
+       nE = ts(39203),
+       vE = ts(39206),
+       lE = ts(36605),
+       VE = ts(36368),
+       GE = ts(44378);
```

#### 448. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3717-L3719` → after: `L3661-L3663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3661-L3663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3661-L3663) · [Before (L3717-L3719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3717-L3719)

```diff
-     const cY = new Set([...UY.c, "sceneDownload"]);
-     var SY = qs(38888),
-       pY = qs(44212);
+     const BE = new Set([...VE.b, "sceneDownload"]);
+     var bE = ts(39042),
+       cE = ts(44255);
```

#### 449. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3726` → after: `L3670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3670) · [Before (L3726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3726)

```diff
-         as = null,
+         os = null,
```

#### 450. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3730-L3731` → after: `L3674-L3675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3674-L3675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3674-L3675) · [Before (L3730-L3731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3730-L3731)

```diff
-         as = Ms, ss.showScreen(Ms.signal).then((ss => {
-           Ms.signal.aborted || (as === Ms && (as = null), Ps ||= !ss, Ys())
+         os = Cs, ss.showScreen(Cs.signal).then((ss => {
+           Cs.signal.aborted || (os === Cs && (os = null), ks ||= !ss, Es())
```

#### 451. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3737` → after: `L3681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3681) · [Before (L3737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3737)

```diff
-           null === as && bs();
+           null === os && Ps();
```

#### 452. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3767` → after: `L3711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3711) · [Before (L3767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3767)

```diff
-           null === (ss = as) || void 0 === ss || ss.abort(), as = null
+           null === (ss = os) || void 0 === ss || ss.abort(), os = null
```

#### 453. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3771` → after: `L3715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3715) · [Before (L3771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3771)

```diff
-     var IY = qs(44326);
+     var gE = ts(44385);
```

#### 454. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3777` → after: `L3721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3721) · [Before (L3777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3777)

```diff
-         aux: lq.sc.AdStart | (ss ? lq.sc.PreventMovement : 0),
+         aux: yt.pc.AdStart | (ss ? yt.pc.PreventMovement : 0),
```

#### 455. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3781-L3783` → after: `L3725-L3727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3725-L3727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3725-L3727) · [Before (L3781-L3783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3781-L3783)

```diff
-     var TY = qs(36265),
-       lY = qs(4592),
-       AY = qs(982);
+     var iE = ts(36338),
+       rE = ts(4671),
+       ZE = ts(912);
```

#### 456. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3787` → after: `L3731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3731) · [Before (L3787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3787)

```diff
-     var CY = qs(44335);
+     var YE = ts(44391);
```

#### 457. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3800-L3801` → after: `L3744-L3745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3744-L3745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3744-L3745) · [Before (L3800-L3801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3800-L3801)

```diff
-             var as;
-             null === Ps && ss || (null === (as = Ms) || void 0 === as || as(Ps))
+             var os;
+             null === ks && ss || (null === (os = Cs) || void 0 === os || os(ks))
```

#### 458. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3806` → after: `L3750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3750) · [Before (L3806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3806)

```diff
-           own: ss.includes(WP.b),
+           own: ss.includes(Vk.e),
```

#### 459. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3817` → after: `L3761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3761) · [Before (L3817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3817)

```diff
-         })), this.channel = (null !== (Ms = ss.openChannel) && void 0 !== Ms ? Ms : WP.x)(), null !== this.channel && (this.channel.onmessage = () => {
+         })), this.channel = (null !== (Cs = ss.openChannel) && void 0 !== Cs ? Cs : Vk.w)(), null !== this.channel && (this.channel.onmessage = () => {
```

#### 460. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3829-L3830` → after: `L3773-L3774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3773-L3774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3773-L3774) · [Before (L3829-L3830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3829-L3830)

```diff
-           })).catch((ss => (null !== Ms && (0, WP.r)(Ms), qs(ss), null)))
-         }((() => this.host.load(Ms).then((ss => (ss.setGamePackConfirm(this.confirm), this.landed = ss, ss)))), Ms ? this.host.store : null, this.host.mz), this.landRequest(this.requested), this.requested
+           })).catch((ss => (null !== Cs && (0, Vk.s)(Cs), ts(ss), null)))
+         }((() => this.host.load(Cs).then((ss => (ss.setGamePackConfirm(this.confirm), this.landed = ss, ss)))), Cs ? this.host.store : null, this.host.Rx), this.landRequest(this.requested), this.requested
```

#### 461. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3846-L3851` → after: `L3790-L3795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3790-L3795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3790-L3795) · [Before (L3846-L3851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3846-L3851)

```diff
-     var hY = qs(38738),
-       NY = qs(38922),
-       uY = qs(5866),
-       VY = qs(39210),
-       wY = qs(40986);
-     const rY = Aq.gb + 1,
+     var eE = ts(38888),
+       NE = ts(39078),
+       mE = ts(5955),
+       jE = ts(39342),
+       sP = ts(41027);
+     const CP = Wt.ab + 1,
```

#### 462. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3855` → after: `L3799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3799) · [Before (L3855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3855)

```diff
-         this.log = ss, this.take = Ms, this.fb = [], this.unshown = new Map, this.latest = new Map
+         this.log = ss, this.take = Cs, this.hO = [], this.unshown = new Map, this.latest = new Map
```

#### 463. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3859-L3862` → after: `L3803-L3806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3803-L3806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3803-L3806) · [Before (L3859-L3862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3859-L3862)

```diff
-         qs.length >= Aq.eb && qs[0] > 0 && (0, wP.k)("remesh", `${qs[0]} core records lost to a full log`);
-         const Ps = this.fb;
-         for (let as = Aq.eb; as + Aq.gb <= qs.length; as += Aq.gb) {
-           for (let ss = as; ss < as + Aq.gb; ss++) Ps.push(qs[ss]);
+         ts.length >= Wt.$ && ts[0] > 0 && (0, mk.k)("remesh", `${ts[0]} core records lost to a full log`);
+         const ks = this.hO;
+         for (let os = Wt.$; os + Wt.ab <= ts.length; os += Wt.ab) {
+           for (let ss = os; ss < os + Wt.ab; ss++) ks.push(ts[ss]);
```

#### 464. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3872-L3873` → after: `L3816-L3817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3816-L3817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3816-L3817) · [Before (L3872-L3873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3872-L3873)

```diff
-         const Ps = this.fb,
-           as = (0, wY.f)(Ps[ss + 1], Ps[ss + 2], Ps[ss + 3]),
+         const ks = this.hO,
+           os = (0, sP.i)(ks[ss + 1], ks[ss + 2], ks[ss + 3]),
```

#### 465. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3875` → after: `L3819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3819) · [Before (L3875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3875)

```diff
-           bs = Ps[ss + Aq.gb];
+           Ps = ks[ss + Wt.ab];
```

#### 466. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3877-L3878` → after: `L3821-L3822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3821-L3822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3821-L3822) · [Before (L3877-L3878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3877-L3878)

```diff
-           case Aq.Cb.Edit:
-             this.log.edit(as, bs);
+           case Wt.Kb.Edit:
+             this.log.edit(os, Ps);
```

#### 467. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3880-L3881` → after: `L3824-L3825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3824-L3825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3824-L3825) · [Before (L3880-L3881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3880-L3881)

```diff
-           case Aq.Cb.Sent:
-             this.latest.set(as, Ys), this.log.sent(as, Ys, Ps[ss + 5], Ps[ss + 6], Ps[ss + 7], null !== (qs = this.unshown.get(as)) && void 0 !== qs ? qs : wY.c, bs);
+           case Wt.Kb.Sent:
+             this.latest.set(os, Es), this.log.sent(os, Es, ks[ss + 5], ks[ss + 6], ks[ss + 7], null !== (ts = this.unshown.get(os)) && void 0 !== ts ? ts : sP.e, Ps);
```

#### 468. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3883` → after: `L3827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3827) · [Before (L3883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3883)

```diff
-           case Aq.Cb.Done: {
+           case Wt.Kb.Done: {
```

#### 469. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3885-L3886` → after: `L3829-L3830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3829-L3830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3829-L3830) · [Before (L3885-L3886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3885-L3886)

```diff
-             const Ms = this.unshown.get(as);
-             void 0 === Ms ? this.unshown.set(as, [Ys]) : Ms.push(Ys);
+             const Cs = this.unshown.get(os);
+             void 0 === Cs ? this.unshown.set(os, [Es]) : Cs.push(Es);
```

#### 470. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3889-L3891` → after: `L3833-L3835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3833-L3835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3833-L3835) · [Before (L3889-L3891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3889-L3891)

```diff
-           case Aq.Cb.Failed: {
-             const ss = this.latest.get(as);
-             void 0 !== ss && ss !== Ys ? this.log.reassign(as, Ys, ss) : this.log.failed(Ys), this.ended(as, Ys);
+           case Wt.Kb.Failed: {
+             const ss = this.latest.get(os);
+             void 0 !== ss && ss !== Es ? this.log.reassign(os, Es, ss) : this.log.failed(Es), this.ended(os, Es);
```

#### 471. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3894-L3895` → after: `L3838-L3839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3838-L3839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3838-L3839) · [Before (L3894-L3895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3894-L3895)

```diff
-           case Aq.Cb.Shown:
-             this.log.applied(as, Ys, Ms), this.ended(as, Ys);
+           case Wt.Kb.Shown:
+             this.log.applied(os, Es, Cs), this.ended(os, Es);
```

#### 472. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3897-L3898` → after: `L3841-L3842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3841-L3842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3841-L3842) · [Before (L3897-L3898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3897-L3898)

```diff
-           case Aq.Cb.Replaced:
-             this.log.reassign(as, Ys, Ps[ss + 5]), this.ended(as, Ys);
+           case Wt.Kb.Replaced:
+             this.log.reassign(os, Es, ks[ss + 5]), this.ended(os, Es);
```

#### 473. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3900-L3901` → after: `L3844-L3845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3844-L3845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3844-L3845) · [Before (L3900-L3901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3900-L3901)

```diff
-           case Aq.Cb.Emptied:
-             this.log.emptied(as, Ms);
+           case Wt.Kb.Emptied:
+             this.log.emptied(os, Cs);
```

#### 474. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3904` → after: `L3848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3848) · [Before (L3904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3904)

```diff
-             console.warn(`[debug:remesh] unknown core record kind ${Ps[ss]}`)
+             console.warn(`[debug:remesh] unknown core record kind ${ks[ss]}`)
```

#### 475. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3916-L3917` → after: `L3860-L3861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3860-L3861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3860-L3861) · [Before (L3916-L3917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3916-L3917)

```diff
-     var Mb = qs(5075),
-       qb = qs(42945);
+     var EP = ts(5165),
+       PP = ts(43012);
```

#### 476. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3923` → after: `L3867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3867) · [Before (L3923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3923)

```diff
-         this.options = ss, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.fb = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = … [truncated]
+         this.options = ss, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.hO = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = … [truncated]
```

#### 477. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3926-L3927` → after: `L3870-L3871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3870-L3871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3870-L3871) · [Before (L3926-L3927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3926-L3927)

```diff
-         if (!(this.gone || null === this.worker && null === this.fb))
-           if (ss === lq.pe.WorldgenSeed) {
+         if (!(this.gone || null === this.worker && null === this.hO))
+           if (ss === yt.ee.WorldgenSeed) {
```

#### 478. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3938` → after: `L3882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3882) · [Before (L3938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3938)

```diff
-           } else if (ss === lq.pe.Generate) {
+           } else if (ss === yt.ee.Generate) {
```

#### 479. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3940-L3941` → after: `L3884-L3885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3884-L3885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3884-L3885) · [Before (L3940-L3941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3940-L3941)

```diff
-           const ss = new DataView(Ms.buffer, Ms.byteOffset, lq.ge),
-             Ps = null !== (qs = this.pool.pop()) && void 0 !== qs ? qs : new ArrayBuffer(8192);
+           const ss = new DataView(Cs.buffer, Cs.byteOffset, yt.Zd),
+             ks = null !== (ts = this.pool.pop()) && void 0 !== ts ? ts : new ArrayBuffer(8192);
```

#### 480. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3956` → after: `L3900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3900) · [Before (L3956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3956)

```diff
-         this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, lq.le.WorldgenStarted, 0, 0, Yb)))
+         this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, yt.ae.WorldgenStarted, 0, 0, hP)))
```

#### 481. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3964` → after: `L3908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3908) · [Before (L3964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3964)

```diff
-         null !== this.fb ? this.fb.push({
+         null !== this.hO ? this.hO.push({
```

#### 482. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3973` → after: `L3917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3917) · [Before (L3973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3973)

```diff
-         this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.fb ??= [])
+         this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.hO ??= [])
```

#### 483. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3996-L3997` → after: `L3940-L3941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3940-L3941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3940-L3941) · [Before (L3996-L3997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L3996-L3997)

```diff
-         } catch (as) {
-           return console.warn("[bloxd-wasm-client] the world-gen worker did not start", as), this.lastLoss = `it did not start (${String(as)})`, void this.start()
+         } catch (os) {
+           return console.warn("[bloxd-wasm-client] the world-gen worker did not start", os), this.lastLoss = `it did not start (${String(os)})`, void this.start()
```

#### 484. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4011` → after: `L3955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3955) · [Before (L4011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4011)

```diff
-             bX: Ps.f.bX
+             Zx: ks.f.Zx
```

#### 485. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4013-L4014` → after: `L3957-L3958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3957-L3958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3957-L3958) · [Before (L4013-L4014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4013-L4014)

```diff
-         } catch (as) {
-           return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", as), this.lastLoss = `it could not be sent the module (${String(as)})`, qs.terminate(), this.worker = null, void this.start()
+         } catch (os) {
+           return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", os), this.lastLoss = `it could not be sent the module (${String(os)})`, ts.terminate(), this.worker = null, void this.start()
```

#### 486. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4016` → after: `L3960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3960) · [Before (L4016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4016)

```diff
-         this.watch = new MY.i(MY.f, (ss => {
+         this.watch = new EE.h(EE.d, (ss => {
```

#### 487. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4026` → after: `L3970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3970) · [Before (L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4026)

```diff
-             const Ms = this.fb;
+             const Cs = this.hO;
```

#### 488. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4028` → after: `L3972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3972) · [Before (L4028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4028)

```diff
-               this.coreWaits = !1, this.options.write(0, lq.le.WorldgenStarted, 0, 0, Yb);
+               this.coreWaits = !1, this.options.write(0, yt.ae.WorldgenStarted, 0, 0, hP);
```

#### 489. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4031` → after: `L3975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3975) · [Before (L4031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4031)

```diff
-             this.fb = null;
+             this.hO = null;
```

#### 490. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4047` → after: `L3991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3991) · [Before (L4047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4047)

```diff
-             this.generated = !0, Ms.status !== lq.Ib.Trapped && (this.startsWithoutResult = 0), this.options.write(Ms.ticket, lq.le.WorldgenResult, Ms.status, Ms.workerUs, new Uint8Array(Ms.bytes, 0, Ms.len)), this.recycle(Ms.bytes), Ms.spare && this.recycle(Ms.spare)
+             this.generated = !0, Cs.status !== yt.Gb.Trapped && (this.startsWithoutResult = 0), this.options.write(Cs.ticket, yt.ae.WorldgenResult, Cs.status, Cs.workerUs, new Uint8Array(Cs.bytes, 0, Cs.len)), this.recycle(Cs.bytes), Cs.spare && this.recycle(Cs.spare)
```

#### 491. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4051` → after: `L3995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3995) · [Before (L4051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4051)

```diff
-         console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${ss}`), this.lastLoss = ss, this.endWorker(), this.gone || (Ms ? Ms() : this.options.onWorkerLost(ss, this.generated), this.dropHeld(), this.fb = null, this.options.write(0, lq.le.WorldgenLost, lq.se.Lost,  … [truncated]
+         console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${ss}`), this.lastLoss = ss, this.endWorker(), this.gone || (Cs ? Cs() : this.options.onWorkerLost(ss, this.generated), this.dropHeld(), this.hO = null, this.options.write(0, yt.ae.WorldgenLost, yt.he.Lost,  … [truncated]
```

#### 492. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4054` → after: `L3998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3998) · [Before (L4054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4054)

```diff
-         this.gone = !0, this.dropHeld(), this.options.write(0, lq.le.WorldgenLost, lq.se.Gone, 0, Yb)
+         this.gone = !0, this.dropHeld(), this.options.write(0, yt.ae.WorldgenLost, yt.he.Gone, 0, hP)
```

#### 493. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4061` → after: `L4005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4005) · [Before (L4061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4061)

```diff
-         if (null !== this.fb) {
+         if (null !== this.hO) {
```

#### 494. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4065-L4066` → after: `L4009-L4010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4009-L4010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4009-L4010) · [Before (L4065-L4066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4065-L4066)

```diff
-             of this.fb) "generate" === ss.type && this.recycle(ss.bytes);
-           this.fb.length = 0
+             of this.hO) "generate" === ss.type && this.recycle(ss.bytes);
+           this.hO.length = 0
```

#### 495. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4073-L4079` → after: `L4017-L4023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4017-L4023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4017-L4023) · [Before (L4073-L4079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4073-L4079)

```diff
-     var gb = qs(40772),
-       vb = qs(47),
-       Fb = qs(2831),
-       zb = qs(44187),
-       Xb = qs(44341),
-       db = qs(38988),
-       ob = qs(40764);
+     var xP = ts(40808),
+       DP = ts(38),
+       qP = ts(2857),
+       fP = ts(44213),
+       HP = ts(44399),
+       TP = ts(39140),
+       MP = ts(40799);
```

#### 496. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4099` → after: `L4043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4043) · [Before (L4099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4099)

```diff
-         probe: (qs, Ps, as) => {
+         probe: (ts, ks, os) => {
```

#### 497. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4101` → after: `L4045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4045) · [Before (L4101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4101)

```diff
-             return ((qs, Ps, as) => {
+             return ((ts, ks, os) => {
```

#### 498. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4103` → after: `L4047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4047) · [Before (L4103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4103)

```diff
-                 case lq.Hc.StackCheck:
+                 case yt.Bc.StackCheck:
```

#### 499. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4105` → after: `L4049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4049) · [Before (L4105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4105)

```diff
-                 case lq.Hc.ConfirmMesh:
+                 case yt.Bc.ConfirmMesh:
```

#### 500. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4107` → after: `L4051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4051) · [Before (L4107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4107)

```diff
-                 case lq.Hc.IndexPassReplaced:
+                 case yt.Bc.IndexPassReplaced:
```

#### 501. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4109` → after: `L4053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4053) · [Before (L4109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4109)

```diff
-                 case lq.Hc.ProductSubChanged:
+                 case yt.Bc.ProductSubChanged:
```

#### 502. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4111-L4115` → after: `L4055-L4059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4055-L4059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4055-L4059) · [Before (L4111-L4115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4111-L4115)

```diff
-                 case lq.Hc.RenderStatus:
-                   return Ms.ob();
-                 case lq.Hc.Held:
-                   return Ms.fb();
-                 case lq.Hc.PlayerKilledSubs:
+                 case yt.Bc.RenderStatus:
+                   return Cs.LP();
+                 case yt.Bc.Held:
+                   return Cs.hO();
+                 case yt.Bc.PlayerKilledSubs:
```

#### 503. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4117` → after: `L4061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4061) · [Before (L4117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4117)

```diff
-                 case lq.sb: {
+                 case yt.pb: {
```

#### 504. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4119` → after: `L4063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4063) · [Before (L4119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4119)

```diff
-                   return null === qs ? 0 : (0, Na.n)(Na.x, Na.qb, [qs, new Na.c((0, Na.J)(ss()), Ps, as)]).written
+                   return null === ts ? 0 : (0, No.n)(No.z, No.Y, [ts, new No.c((0, No.G)(ss()), ks, os)]).written
```

#### 505. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4124` → after: `L4068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4068) · [Before (L4124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4124)

```diff
-             })(qs, Ps, as)
+             })(ts, ks, os)
```

#### 506. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4126` → after: `L4070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4070) · [Before (L4126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4126)

```diff
-             return lq.zc
+             return yt.uc
```

#### 507. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4133` → after: `L4077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4077) · [Before (L4133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4133)

```diff
-         this.write = ss, this.flagsWritten = 0, this.written = (0, Na.o)(null)
+         this.write = ss, this.flagsWritten = 0, this.written = (0, No.r)(null)
```

#### 508. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4141` → after: `L4085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4085) · [Before (L4141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4141)

```diff
-         this.setFlags(Ms | lq.g.Ready)
+         this.setFlags(Cs | yt.h.Ready)
```

#### 509. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4148` → after: `L4092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4092) · [Before (L4148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4148)

```diff
-         0 !== Ms && this.write(lq.i.Flags, Ms, Ms) && (this.flagsWritten |= Ms)
+         0 !== Cs && this.write(yt.l.Flags, Cs, Cs) && (this.flagsWritten |= Cs)
```

#### 510. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4151` → after: `L4095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4095) · [Before (L4151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4151)

```diff
-         return this.write(lq.i.Flags, lq.g.OriginStackHit, lq.g.OriginStackHit)
+         return this.write(yt.l.Flags, yt.h.OriginStackHit, yt.h.OriginStackHit)
```

#### 511. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4168` → after: `L4112-L4116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4112-L4116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4112-L4116) · [Before (L4168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4168)

```diff
-     const Qb = [1, "length", 2, void 0, null, 3, 0, "s", "c3RhY2", "cw==", 149, "a", 127, 1e5, 221, 143, 134, 13, 226, !1, "h", !0, "string", "stack", "name", "__GLOB", "AL__HE", "LPERS_", "_", 74, "c", "b", 23, 6, 237, 108, 182, 106, 204, 4, 67, 1023, 65536, 10, 55296, 56320, 12 … [truncated]
+     const GP = ["length", 1, 2, void 0, null, 3, 0, "u", "c3RhY2", "cw==", 4, 5, "a", 1e5, 60, !1, 121, !0, 146, "e", 8, 16, 241, "uGX4nh", 512, 30, "012345", 78, 15, 56, "d", "c", 6, 59, 96, 113, 136, "b", 1023, 63, 128, 12, 255, 118, 32, 24, 7, 18, 10, 19, 64, 210, 65535, 212,  … [truncated]
+ 
+     function aP(...ss) {
+       if (ss[GP[0]] = GP[5], ss[GP[6]] === GP[23]) return ss[GP[1]] + ss[GP[2]]
+     }
```

#### 512. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4176-L4181` → after: `L4124-L4129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4124-L4129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4124-L4129) · [Before (L4176-L4181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4176-L4181)

```diff
-       let Ms = arguments[Qb[1]] > Qb[0] && arguments[Qb[0]] !== Qb[3] ? arguments[Qb[0]] : () => Qb[4],
-         qs = arguments[Qb[1]] > Qb[2] && arguments[Qb[2]] !== Qb[3] ? arguments[Qb[2]] : Qb[4],
-         Ps = arguments[Qb[1]] > Qb[5] && arguments[Qb[5]] !== Qb[3] ? arguments[Qb[5]] : "";
-       const as = window,
-         Ys = (Qb[6], Na[Qb[7]])("RXJyb3" + Qb[139]),
-         bs = (Qb[6], Na[Qb[7]])(Qb[8] + Qb[117]),
+       let Cs = arguments[GP[0]] > GP[1] && arguments[GP[1]] !== GP[3] ? arguments[GP[1]] : () => GP[4],
+         ts = arguments[GP[0]] > GP[2] && arguments[GP[2]] !== GP[3] ? arguments[GP[2]] : GP[4],
+         ks = arguments[GP[0]] > GP[5] && arguments[GP[5]] !== GP[3] ? arguments[GP[5]] : "";
+       const os = window,
+         Es = (GP[6], No[GP[7]])("RXJyb3" + GP[244]),
+         Ps = (GP[6], No[GP[7]])(GP[8] + GP[247]),
```

#### 513. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4187-L4203` → after: `L4135-L4136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4135-L4136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4135-L4136) · [Before (L4187-L4203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4187-L4203)

```diff
-           "DmTHW8" + Qb[142] in Wb && function() {
-             var ss = function(...ss) {
-               Eb(ss[Qb[1]] = Qb[0], this.capacity = ss[Qb[6]], this.length = Qb[6], this.map = {}, this.head = Qb[4], this.tail = Qb[4])
-             };
-             Eb(ss.prototype.get = function(...ss) {
-               var Ms;
-               return Eb(ss[Qb[1]] = Qb[0], Ms = this.map[ss[Qb[6]]]), Ms ? (this.remove(Ms), this.insert(Ms.key, Ms.val), Ms.val) : -Qb[0]
-             }, ss.prototype.put = function(ss, Ms) {
-               this.map[ss] ? (this.remove(this.map[ss]), this.insert(ss, Ms)) : this.length === this.capacity ? (this.remove(this.head), this.insert(ss, Ms)) : (this.insert(ss, Ms), this.length++)
-             }, ss.prototype.remove = function(...ss) {
-               Eb(ss[Qb[1]] = Qb[0], ss[Qb[11]] = ss[Qb[6]].prev, ss[-Qb[10]] = ss[Qb[6]].next), ss[-Qb[10]] && (ss[-Qb[10]].prev = ss[Qb[11]]), ss[Qb[11]] && (ss[Qb[11]].next = ss[-Qb[10]]), this.head === ss[Qb[6]] && (this.head = ss[-Qb[10]]), this.tail === ss[Qb[6]] && (this.ta … [truncated]
-             }, ss.prototype.insert = function(...ss) {
-               Eb(ss[Qb[1]] = Qb[2], ss[-Qb[12]] = new List(ss[Qb[6]], ss[Qb[0]]), this.tail ? (this.tail.next = ss[-Qb[12]], ss[-Qb[12]].prev = this.tail, this.tail = ss[-Qb[12]]) : (this.tail = ss[-Qb[12]], this.head = ss[-Qb[12]]), this.map[ss[Qb[6]]] = ss[-Qb[12]])
-             }, console.log(ss))
-           }();
-           let Ms = arguments[Qb[1]] > Qb[0] && arguments[Qb[0]] !== Qb[3] ? arguments[Qb[0]] : Qb[19];
- ... (1 more removed lines; see GitHub link above)
+           let Cs = arguments[GP[0]] > GP[1] && arguments[GP[1]] !== GP[3] ? arguments[GP[1]] : GP[15];
+           const ts = os[Es],
```

#### 514. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4206` → after: `L4139-L4144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4139-L4144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4139-L4144) · [Before (L4206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4206)

```diff
-             Ps[Fs] < Qb[13] && (Ps[Fs] = Qb[13])
+             if (ks[hs] < GP[13]) {
+               function Ts(...ss) {
+                 ss[GP[0]] = GP[6]
+               }
+               "Bo8EJT" in FP && Ts(), ks[hs] = GP[13]
+             }
```

#### 515. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4210` → after: `L4148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4148) · [Before (L4210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4210)

```diff
-           let vs = "string" === typeof(zs = (new qs)[bs]) ? zs : `${zs}`;
+           let zs = "string" === typeof(ps = (new ts)[Ps]) ? ps : `${ps}`;
```

#### 516. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4214-L4223` → after: `L4152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4152) · [Before (L4214-L4223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4214-L4223)

```diff
-           if (typeof os === Qb[130] + Qb[131]) {
-             function is(...ss) {
-               Eb(ss[Qb[1]] = Qb[6], ss[Qb[11]] = function(...ss) {
-                 for (Eb(ss[Qb[1]] = Qb[0], ss[-Qb[15]] = ss[Qb[6]].length, ss[Qb[16]] = [], ss[Qb[18]] = Qb[6]), ss[Qb[14]] = Qb[6]; ss[Qb[14]] < ss[-Qb[15]]; ss[Qb[14]]++) ss[Qb[16]].push(ss[Qb[14]] !== Qb[6] && ss[Qb[6]][ss[Qb[14]]] > ss[Qb[6]][ss[Qb[14]] - Qb[0]] ? ss[Qb[16]][ … [truncated]
-                 for (ss[-Qb[17]] = ss[-Qb[15]] - Qb[0]; ss[-Qb[17]] >= Qb[6]; ss[-Qb[17]]--) ss[-Qb[17]] !== ss[-Qb[15]] - Qb[0] && ss[Qb[6]][ss[-Qb[17]]] > ss[Qb[6]][ss[-Qb[17]] + Qb[0]] && (ss[Qb[16]][ss[-Qb[17]]] = Math.max(ss[Qb[16]][ss[-Qb[17]]], ss[Qb[16]][ss[-Qb[17]] + Qb[ … [truncated]
-                 return ss[Qb[18]]
-               }, console.log(ss[Qb[11]]))
-             }
-             "sX5MECM" in Wb && is(), (Qb[6], Na[Qb[132]])(os, qs, [ds])
-           }
+           typeof qs === GP[214] + GP[215] && (GP[6], No[GP[216]])(qs, ts, [Ds]);
```

#### 517. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4227-L4254` → after: `L4156-L4167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4156-L4167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4156-L4167) · [Before (L4227-L4254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4227-L4254)

```diff
-               function Ms(...ss) {
-                 if (ss[Qb[1]] = Qb[0], !ss[Qb[6]]) return -Qb[0];
-                 const qs = Ms(ss[Qb[6]].left),
-                   Ps = Ms(ss[Qb[6]].right),
-                   as = Math.abs(qs - Ps);
-                 if (qs === 1 / 0 || Ps === 1 / 0 || as > Qb[0]) return 1 / 0;
-                 return Math.max(qs, Ps) + Qb[0]
-               }
-               ss[Qb[1]] = Qb[6], window[Qb[25] + Qb[26] + Qb[27] + Qb[28]] = {
-                 buildCharacterMap: function(...ss) {
-                   ss[Qb[1]] = Qb[0];
-                   const Ms = {};
-                   for (let qs of ss[Qb[6]].replace(/[^w]/g, "").toLowerCase()) Ms[qs] = Ms[qs] + Qb[0] || Qb[0];
-                   return Ms
-                 },
-                 isAnagrams: function(...ss) {
- ... (12 more removed lines; see GitHub link above)
+               BP(ss[GP[0]] = GP[6], ss[GP[18]] = function(...Cs) {
+                 return Cs[GP[0]] = GP[2], ss[GP[1]]({}, Cs[GP[6]], Cs[GP[1]])
+               }, ss[GP[1]] = function(...Cs) {
+                 if (BP(Cs[GP[0]] = GP[5], Cs[GP[12]] = {}), Cs[GP[6]][Cs[GP[1]] + Cs[GP[2]]] !== GP[3]) return Cs[GP[6]][Cs[GP[1]] + Cs[GP[2]]];
+                 if (Cs[GP[1]] === Cs[GP[2]]) return GP[17];
+                 for (Cs[GP[10]] = GP[6]; Cs[GP[10]] < Cs[GP[1]].length; Cs[GP[10]]++) Cs[GP[12]][Cs[GP[1]][Cs[GP[10]]]] === GP[3] && (Cs[GP[12]][Cs[GP[1]][Cs[GP[10]]]] = GP[6]), Cs[GP[12]][Cs[GP[2]][Cs[GP[10]]]] === GP[3] && (Cs[GP[12]][Cs[GP[2]][Cs[GP[10]]]] = GP[6]), BP(Cs[GP[1 … [truncated]
+                 for (Cs[GP[14]] in Cs[GP[12]])
+                   if (Cs[GP[12]][Cs[GP[14]]] !== GP[6]) return Cs[GP[6]][Cs[GP[1]] + Cs[GP[2]]] = GP[15], GP[15];
+                 for (Cs[-GP[16]] = GP[1]; Cs[-GP[16]] < Cs[GP[1]].length; Cs[-GP[16]]++)
+                   if (ss[GP[1]](Cs[GP[6]], Cs[GP[1]].substr(GP[6], Cs[-GP[16]]), Cs[GP[2]].substr(GP[6], Cs[-GP[16]])) && ss[GP[1]](Cs[GP[6]], Cs[GP[1]].substr(Cs[-GP[16]]), Cs[GP[2]].substr(Cs[-GP[16]])) || ss[GP[1]](Cs[GP[6]], Cs[GP[1]].substr(GP[6], Cs[-GP[16]]), Cs[GP[2]].sub … [truncated]
+                 return Cs[GP[6]][Cs[GP[1]] + Cs[GP[2]]] = GP[15], GP[15]
+               }, console.log(ss[GP[18]]))
```

#### 518. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4256` → after: `L4169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4169) · [Before (L4256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4256)

```diff
-             "ecrEJw" in Wb && Ds(), vs = (Qb[6], vb[Qb[20]])(vs), typeof Bs === Qb[22] && (Bs = (Qb[6], vb[Qb[20]])(Bs))
+             "WVp13s" + GP[273] in FP && Ms(), zs = (GP[6], DP[GP[19]])(zs), typeof fs === GP[55] && (fs = (GP[6], DP[GP[19]])(fs))
```

#### 519. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4258` → after: `L4171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4171) · [Before (L4258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4258)

```diff
-           const Os = ss ? Xs[Qb[1]] : Xs[Qb[1]] - Qb[0];
+           const Hs = ss ? xs[GP[0]] : xs[GP[0]] - GP[1];
```

#### 520. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4260-L4266` → after: `L4173-L4176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4173-L4176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4173-L4176) · [Before (L4260-L4266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4260-L4266)

```diff
-             if ("go4N7s" + Qb[20] in Wb && (module.exports = async (ss = () => {
-                 throw new Error("No redacted path provided")
-               }) => {
-                 const Ms = new Set(process.argv.slice(Qb[2]));
-                 if (!Ms.has("--version")) {
-                   if (Ms.size !== Qb[0]) return Qb[19];
-                   if (!Ms.has("-v")) return Qb[19]
+             function Xs(...ss) {
+               BP(ss[GP[0]] = GP[6], ss[GP[53]] = function(...ss) {
+                 function Cs(ss, Cs) {
+                   return Ps(os(Os(ss), Os(Cs)))
```

#### 521. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4268-L4275` → after: `L4178-L4332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4178-L4332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4178-L4332) · [Before (L4268-L4275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4268-L4275)

```diff
-                 return await (async () => void 0 === await ss() ? " (local)" : "")(), Qb[21]
-               }), Bb(vs, Xs[ts])) return {
-               [Qb[23]]: vs,
-               [Qb[24]]: Xs[ts]
-             };
-             if (typeof Bs === Qb[22] && Bb(Bs, Xs[ts])) return {
-               [Qb[23]]: Bs,
-               [Qb[24]]: Xs[ts]
+ 
+                 function ks(...ss) {
+                   return ss[GP[0]] = GP[5],
+                     function(...ss) {
+                       var Cs, ts, ks, os;
+                       for (BP(ss[GP[0]] = GP[2], ss[GP[12]] = ss[GP[1]].length, ss[GP[5]] = Array()), ss[GP[10]] = Array(Math.ceil(ss[GP[6]].length / GP[2])), Cs = GP[6]; Cs < ss[GP[10]].length; Cs++) ss[GP[10]][Cs] = ss[GP[6]].charCodeAt(Cs * GP[2]) << GP[20] | ss[GP[6]].charCod … [truncated]
+                       for (; ss[GP[10]].length > GP[6];) {
+                         for (BP(os = Array(), ks = GP[6]), Cs = GP[6]; Cs < ss[GP[10]].length; Cs++) BP(ks = (ks << GP[21]) + ss[GP[10]][Cs], ts = Math.floor(ks / ss[GP[12]]), ks -= ts * ss[GP[12]]), (os.length > GP[6] || ts > GP[6]) && (os[os.length] = ts);
+                         BP(ss[GP[5]][ss[GP[5]].length] = ks, ss[GP[10]] = os)
+                       }
+                       for (ss[-GP[35]] = "", Cs = ss[GP[5]].length - GP[1]; Cs >= GP[6]; Cs--) ss[-GP[35]] += ss[GP[1]].charAt(ss[GP[5]][Cs]);
+                       for (ss[-GP[36]] = Math.ceil(ss[GP[6]].length * GP[20] / (Math.log(ss[GP[1]].length) / Math.log(GP[2]))), Cs = ss[-GP[35]].length; Cs < ss[-GP[36]]; Cs++) ss[-GP[35]] = ss[GP[1]][GP[6]] + ss[-GP[35]];
+                       return ss[-GP[35]]
+                     }(os(Os(ss[GP[6]]), Os(ss[GP[1]])), ss[GP[2]])
+                 }
+ 
+ ... (139 more added lines; see GitHub link above)
```

#### 522. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4281` → after: `L4338-L4398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4338-L4398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4338-L4398) · [Before (L4281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4281)

```diff
-           let Ms = arguments[Qb[1]] > Qb[0] && arguments[Qb[0]] !== Qb[3] ? arguments[Qb[0]] : Qb[19];
+           "Yk5Xk6y" in FP && function() {
+             ! function(...ss) {
+               function Cs(...ss) {
+                 for (BP(ss[GP[0]] = GP[1], ss[GP[1]] = [], ss[GP[2]] = GP[6], ss[GP[5]] = ss[GP[6]].length, ss[GP[40]] = GP[3], ss[GP[19]] = GP[3]); ss[GP[2]] < ss[GP[5]];) BP(ss[GP[40]] = ss[GP[6]].charCodeAt(ss[GP[2]]++), ss[GP[40]] >= GP[58] && ss[GP[40]] <= GP[59] && ss[GP[2] … [truncated]
+                 return ss[GP[1]]
+               }
+ 
+               function ts(...Cs) {
+                 for (BP(Cs[GP[0]] = GP[1], Cs[GP[12]] = Cs[GP[6]].length, Cs[GP[37]] = -GP[1], Cs[GP[5]] = GP[3], Cs[GP[62]] = ""); ++Cs[GP[37]] < Cs[GP[12]];) Cs[GP[5]] = Cs[GP[6]][Cs[GP[37]]], Cs[GP[5]] > GP[52] && BP(Cs[GP[5]] -= GP[61], Cs[GP[62]] += ss[GP[1]](Cs[GP[5]] >>> G … [truncated]
+                 return Cs[GP[62]]
+               }
+ 
+               function ks(ss) {
+                 if (ss >= GP[58] && ss <= GP[63]) throw Error(GP[190] + GP[191] + GP[192] + ss.toString(GP[21]).toUpperCase() + (GP[193] + GP[194] + GP[195] + GP[196]))
+               }
+ 
+ ... (45 more added lines; see GitHub link above)
```

#### 523. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4291-L4326` → after: `L4408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4408) · [Before (L4291-L4326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4291-L4326)

```diff
-         ss[Qb[1]] = Qb[0], "oD6gE53" in Wb && function() {
-           function ss(...ss) {
-             ss[Qb[1]] = Qb[0];
-             const Ms = {};
-             for (let qs of ss[Qb[6]].replace(/[^w]/g, "").toLowerCase()) Ms[qs] = Ms[qs] + Qb[0] || Qb[0];
-             return Ms
-           }
- 
-           function Ms(ss, Ms) {
-             const qs = buildCharMap(ss),
-               Ps = buildCharMap(Ms);
-             for (let as in qs)
-               if (qs[as] !== Ps[as]) return Qb[19];
-             return Object.keys(qs).length !== Object.keys(Ps).length ? Qb[19] : Qb[21]
-           }
- 
- ... (20 more removed lines; see GitHub link above)
+         ss[GP[0]] = GP[1];
```

#### 524. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4328-L4331` → after: `L4410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4410) · [Before (L4328-L4331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4328-L4331)

```diff
-           function Ms(...ss) {
-             Eb(ss[Qb[1]] = Qb[6], ss[Qb[11]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", ss[-Qb[29]] = Qb[119] + Qb[120] + Qb[121] + Qb[122], ss[Qb[30]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)= … [truncated]
-           }
-           return "L0zVhe" + Qb[161] in Wb && Ms(), ss[Qb[6]]()
+           return ss[GP[6]]()
```

#### 525. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4333-L4348` → after: `L4412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4412) · [Before (L4333-L4348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4333-L4348)

```diff
-           function qs() {
-             var ss;
-             Eb(ss = function(...Ms) {
-               if (Eb(Ms[Qb[1]] = Qb[5], Ms[Qb[11]] = {}), Ms[Qb[6]][Ms[Qb[0]] + Ms[Qb[2]]] !== Qb[3]) return Ms[Qb[6]][Ms[Qb[0]] + Ms[Qb[2]]];
-               if (Ms[Qb[0]] === Ms[Qb[2]]) return Qb[21];
-               for (Ms[Qb[31]] = Qb[6]; Ms[Qb[31]] < Ms[Qb[0]].length; Ms[Qb[31]]++) Ms[Qb[11]][Ms[Qb[0]][Ms[Qb[31]]]] === Qb[3] && (Ms[Qb[11]][Ms[Qb[0]][Ms[Qb[31]]]] = Qb[6]), Ms[Qb[11]][Ms[Qb[2]][Ms[Qb[31]]]] === Qb[3] && (Ms[Qb[11]][Ms[Qb[2]][Ms[Qb[31]]]] = Qb[6]), Eb(Ms[Qb[11] … [truncated]
-               for (Ms[-Qb[32]] in Ms[Qb[11]])
-                 if (Ms[Qb[11]][Ms[-Qb[32]]] !== Qb[6]) return Ms[Qb[6]][Ms[Qb[0]] + Ms[Qb[2]]] = Qb[19], Qb[19];
-               for (Ms[Qb[33]] = Qb[0]; Ms[Qb[33]] < Ms[Qb[0]].length; Ms[Qb[33]]++)
-                 if (ss(Ms[Qb[6]], Ms[Qb[0]].substr(Qb[6], Ms[Qb[33]]), Ms[Qb[2]].substr(Qb[6], Ms[Qb[33]])) && ss(Ms[Qb[6]], Ms[Qb[0]].substr(Ms[Qb[33]]), Ms[Qb[2]].substr(Ms[Qb[33]])) || ss(Ms[Qb[6]], Ms[Qb[0]].substr(Qb[6], Ms[Qb[33]]), Ms[Qb[2]].substr(Ms[Qb[2]].length - Ms[Qb … [truncated]
-               return Ms[Qb[6]][Ms[Qb[0]] + Ms[Qb[2]]] = Qb[19], Qb[19]
-             }, console.log((function(...Ms) {
-               return Ms[Qb[1]] = Qb[2], ss({}, Ms[Qb[6]], Ms[Qb[0]])
-             })))
-           }
-           return "OIcpXc" in Wb && qs(), Qb[21]
+           return GP[17]
```

#### 526. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4351-L4367` → after: `L4415-L4417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4415-L4417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4415-L4417) · [Before (L4351-L4367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4351-L4367)

```diff
-       let Us = Qb[19];
-       const Qs = (...ss) => {
-           ss[Qb[1]] = Qb[6], "XASs1D" in Wb && function(...ss) {
-             Eb(ss[Qb[1]] = Qb[6], ss[Qb[11]] = function(...ss) {
-               for (Eb(ss[Qb[1]] = Qb[0], ss[Qb[35]] = ss[Qb[6]].length, ss[-Qb[38]] = [], ss[-Qb[36]] = Qb[6], ss[-Qb[37]] = Qb[6], ss[Qb[6]].sort(((ss, Ms) => ss - Ms))), ss[-Qb[34]] = Qb[6]; ss[-Qb[34]] < ss[Qb[35]]; ss[-Qb[34]]++)
-                 if (!(ss[-Qb[34]] > Qb[6] && ss[Qb[6]][ss[-Qb[34]]] === ss[Qb[6]][ss[-Qb[34]] - Qb[0]]))
-                   for (Eb(ss[-Qb[36]] = ss[-Qb[34]] + Qb[0], ss[-Qb[37]] = ss[Qb[35]] - Qb[0]); ss[-Qb[36]] < ss[-Qb[37]];)
-                     if (ss[Qb[6]][ss[-Qb[34]]] + ss[Qb[6]][ss[-Qb[36]]] + ss[Qb[6]][ss[-Qb[37]]] < Qb[6]) ss[-Qb[36]]++;
-                     else if (ss[Qb[6]][ss[-Qb[34]]] + ss[Qb[6]][ss[-Qb[36]]] + ss[Qb[6]][ss[-Qb[37]]] > Qb[6]) ss[-Qb[37]]--;
-               else {
-                 for (ss[-Qb[38]].push([ss[Qb[6]][ss[-Qb[34]]], ss[Qb[6]][ss[-Qb[36]]], ss[Qb[6]][ss[-Qb[37]]]]); ss[-Qb[36]] < ss[-Qb[37]] && ss[Qb[6]][ss[-Qb[36]]] === ss[Qb[6]][ss[-Qb[36]] + Qb[0]];) ss[-Qb[36]]++;
-                 for (; ss[-Qb[36]] < ss[-Qb[37]] && ss[Qb[6]][ss[-Qb[37]]] === ss[Qb[6]][ss[-Qb[37]] - Qb[0]];) ss[-Qb[37]]--;
-                 Eb(ss[-Qb[36]]++, ss[-Qb[37]]--)
-               }
-               return ss[-Qb[38]]
-             }, console.log(ss[Qb[11]]))
- ... (1 more removed lines; see GitHub link above)
+       let Ss = GP[15];
+       const us = () => {
+           !Ss && (GP[6], No[GP[246]])() && (Ss = GP[17])
```

#### 527. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4370-L4372` → after: `L4420-L4454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4420-L4454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4420-L4454) · [Before (L4370-L4372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4370-L4372)

```diff
-           ss[Qb[1]] = Qb[0], "KP0C9X" + Qb[7] in Wb && function() {
-             ! function(ss) {
-               var Ms, qs, Ps, as = String.fromCharCode;
+           ss[GP[0]] = GP[1];
+           try {
+             return ss[GP[6]]()
+           } catch {
+             return GP[3]
+           }
+         },
+         vs = (...ss) => {
+           ss[GP[0]] = GP[1];
+           try {
+             return ss[GP[6]](), GP[17]
+           } catch {
+             return GP[15]
+           }
+         },
+         ls = (GP[6], No[GP[7]])("a29qbzYzb25i"),
+ ... (19 more added lines; see GitHub link above)
```

#### 528. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4374-L4377` → after: `L4456-L4464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4456-L4464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4456-L4464) · [Before (L4374-L4377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4374-L4377)

```diff
-               function Ys(...ss) {
-                 for (Eb(ss[Qb[1]] = Qb[0], ss[Qb[0]] = [], ss[Qb[31]] = Qb[6], ss[Qb[5]] = ss[Qb[6]].length, ss[Qb[39]] = Qb[3], ss[Qb[40]] = Qb[3]); ss[Qb[31]] < ss[Qb[5]];) Eb(ss[Qb[39]] = ss[Qb[6]].charCodeAt(ss[Qb[31]]++), ss[Qb[39]] >= Qb[44] && ss[Qb[39]] <= Qb[75] && ss[Qb … [truncated]
-                 return ss[Qb[0]]
-               }
+                 function ks(...Cs) {
+                   return Cs[GP[0]] = GP[2],
+                     function(...Cs) {
+                       Cs[GP[0]] = GP[1];
+                       for (BP(Cs[GP[95]] = GP[86] + GP[87] + GP[88] + GP[89] + GP[90] + GP[91] + GP[92] + GP[93], Cs[GP[2]] = "", Cs[GP[5]] = Cs[GP[6]].length), Cs[GP[30]] = GP[6]; Cs[GP[30]] < Cs[GP[5]]; Cs[GP[30]] += GP[5])
+                         for (Cs[GP[11]] = Cs[GP[6]].charCodeAt(Cs[GP[30]]) << GP[21] | (Cs[GP[30]] + GP[1] < Cs[GP[5]] ? Cs[GP[6]].charCodeAt(Cs[GP[30]] + GP[1]) << GP[20] : GP[6]) | (Cs[GP[30]] + GP[2] < Cs[GP[5]] ? Cs[GP[6]].charCodeAt(Cs[GP[30]] + GP[2]) : GP[6]), Cs[GP[94]] = … [truncated]
+                       return Cs[GP[2]]
+                     }(Es(Os(Cs[GP[6]]), Os(Cs[GP[1]])))
+                 }
```

#### 529. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4379-L4382` → after: `L4466-L4479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4466-L4479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4466-L4479) · [Before (L4379-L4382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4379-L4382)

```diff
-               function bs(...ss) {
-                 for (Eb(ss[Qb[1]] = Qb[0], ss[Qb[11]] = ss[Qb[6]].length, ss[Qb[2]] = -Qb[0], ss[Qb[30]] = Qb[3], ss[Qb[39]] = ""); ++ss[Qb[2]] < ss[Qb[11]];) ss[Qb[30]] = ss[Qb[6]][ss[Qb[2]]], ss[Qb[30]] > Qb[78] && Eb(ss[Qb[30]] -= Qb[42], ss[Qb[39]] += as(ss[Qb[30]] >>> Qb[43] … [truncated]
-                 return ss[Qb[39]]
-               }
+                 function os(...ss) {
+                   return ss[GP[0]] = GP[5],
+                     function(...ss) {
+                       var Cs, ts, ks, os;
+                       for (BP(ss[GP[0]] = GP[2], ss[GP[12]] = ss[GP[1]].length, ss[GP[5]] = Array()), ss[-GP[32]] = Array(Math.ceil(ss[GP[6]].length / GP[2])), Cs = GP[6]; Cs < ss[-GP[32]].length; Cs++) ss[-GP[32]][Cs] = ss[GP[6]].charCodeAt(Cs * GP[2]) << GP[20] | ss[GP[6]].char … [truncated]
+                       for (; ss[-GP[32]].length > GP[6];) {
+                         for (BP(os = Array(), ks = GP[6]), Cs = GP[6]; Cs < ss[-GP[32]].length; Cs++) BP(ks = (ks << GP[21]) + ss[-GP[32]][Cs], ts = Math.floor(ks / ss[GP[12]]), ks -= ts * ss[GP[12]]), (os.length > GP[6] || ts > GP[6]) && (os[os.length] = ts);
+                         BP(ss[GP[5]][ss[GP[5]].length] = ks, ss[-GP[32]] = os)
+                       }
+                       for (ss[GP[96]] = "", Cs = ss[GP[5]].length - GP[1]; Cs >= GP[6]; Cs--) ss[GP[96]] += ss[GP[1]].charAt(ss[GP[5]][Cs]);
+                       for (ss[GP[19]] = Math.ceil(ss[GP[6]].length * GP[20] / (Math.log(ss[GP[1]].length) / Math.log(GP[2]))), Cs = ss[GP[96]].length; Cs < ss[GP[19]]; Cs++) ss[GP[96]] = ss[GP[1]][GP[6]] + ss[GP[96]];
+                       return ss[GP[96]]
+                     }(Es(Os(ss[GP[6]]), Os(ss[GP[1]])), ss[GP[2]])
+                 }
```

#### 530. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4384-L4386` → after: `L4481-L4487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4481-L4487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4481-L4487) · [Before (L4384-L4386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4384-L4386)

```diff
-               function gs(...ss) {
-                 if (ss[Qb[1]] = Qb[0], ss[Qb[6]] >= Qb[44] && ss[Qb[6]] <= Qb[76]) throw Error(Qb[92] + Qb[93] + Qb[94] + ss[Qb[6]].toString(Qb[66]).toUpperCase() + (Qb[95] + Qb[96] + Qb[97] + Qb[98]))
-               }
+                 function Es(...ss) {
+                   BP(ss[GP[0]] = GP[2], ss[-GP[77]] = zs(ss[GP[6]])), ss[-GP[77]].length > GP[21] && (ss[-GP[77]] = ws(ss[-GP[77]], ss[GP[6]].length * GP[20]));
+                   var Cs = Array(GP[21]),
+                     ts = Array(GP[21]);
+                   for (ss[-GP[39]] = GP[6]; ss[-GP[39]] < GP[21]; ss[-GP[39]]++) BP(Cs[ss[-GP[39]]] = ss[-GP[77]][ss[-GP[39]]] ^ GP[78], ts[ss[-GP[39]]] = ss[-GP[77]][ss[-GP[39]]] ^ GP[79]);
+                   return ss[GP[80]] = ws(Cs.concat(zs(ss[GP[1]])), GP[24] + ss[GP[1]].length * GP[20]), hs(ws(ts.concat(ss[GP[80]]), aP(GP[23], GP[24], GP[81])))
+                 }
```

#### 531. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4388-L4390` → after: `L4489-L4493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4489-L4493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4489-L4493) · [Before (L4388-L4390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4388-L4390)

```diff
-               function vs(...ss) {
-                 return ss[Qb[1]] = Qb[2], as(ss[Qb[6]] >> ss[Qb[0]] & Qb[47] | Qb[48])
-               }
+                 function Ps(ss) {
+                   var Cs, ks, os, Es;
+                   for (BP(Cs = ts ? GP[26] + GP[82] + GP[83] : GP[26] + GP[84] + GP[85], ks = "", os = void 0), Es = GP[6]; Es < ss.length; Es++) BP(os = ss.charCodeAt(Es), ks += Cs.charAt(os >>> GP[10] & GP[28]) + Cs.charAt(os & GP[28]));
+                   return ks
+                 }
```

#### 532. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4392-L4395` → after: `L4495-L4499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4495-L4499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4495-L4499) · [Before (L4392-L4395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4392-L4395)

```diff
-               function Fs(ss) {
-                 var Ms;
-                 return (ss & Qb[99]) == Qb[6] ? as(ss) : (Ms = "", (ss & Qb[100]) == Qb[6] ? Ms = as(ss >> Qb[33] & Qb[57] | Qb[52]) : (ss & Qb[101]) == Qb[6] ? Eb(gs(ss), Ms = as(ss >> Qb[46] & Qb[61] | Qb[55]), Ms += vs(ss, Qb[33])) : (ss & Qb[102]) == Qb[6] && Eb(Ms = as(ss >> … [truncated]
-               }
+                 function Os(...ss) {
+                   var Cs, ts;
+                   for (BP(ss[GP[0]] = GP[1], ss[GP[12]] = "", ss[GP[37]] = -GP[1]); ++ss[GP[37]] < ss[GP[6]].length;) BP(Cs = ss[GP[6]].charCodeAt(ss[GP[37]]), ts = ss[GP[37]] + GP[1] < ss[GP[6]].length ? ss[GP[6]].charCodeAt(ss[GP[37]] + GP[1]) : GP[6]), GP[58] <= Cs && Cs <= GP … [truncated]
+                   return ss[GP[12]]
+                 }
```

#### 533. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4397-L4400` → after: `L4501-L4505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4501-L4505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4501-L4505) · [Before (L4397-L4400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4397-L4400)

```diff
-               function zs(...ss) {
-                 for (Eb(ss[Qb[1]] = Qb[0], ss[Qb[11]] = Ys(ss[Qb[6]]), ss[Qb[2]] = ss[Qb[11]].length, ss[-Qb[49]] = -Qb[0], ss[Qb[39]] = Qb[3], ss[Qb[50]] = ""); ++ss[-Qb[49]] < ss[Qb[2]];) Eb(ss[Qb[39]] = ss[Qb[11]][ss[-Qb[49]]], ss[Qb[50]] += Fs(ss[Qb[39]]));
-                 return ss[Qb[50]]
-               }
+                 function zs(...ss) {
+                   for (BP(ss[GP[0]] = GP[1], ss[-GP[101]] = Array(ss[GP[6]].length >> GP[2])), ss[GP[37]] = GP[6]; ss[GP[37]] < ss[-GP[101]].length; ss[GP[37]]++) ss[-GP[101]][ss[GP[37]]] = GP[6];
+                   for (ss[GP[37]] = GP[6]; ss[GP[37]] < ss[GP[6]].length * GP[20]; ss[GP[37]] += GP[20]) ss[-GP[101]][ss[GP[37]] >> GP[11]] |= (ss[GP[6]].charCodeAt(ss[GP[37]] / GP[20]) & GP[42]) << GP[45] - ss[GP[37]] % GP[44];
+                   return ss[-GP[101]]
+                 }
```

#### 534. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4402-L4406` → after: `L4507-L4519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4507-L4519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4507-L4519) · [Before (L4402-L4406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4402-L4406)

```diff
-               function Xs(...ss) {
-                 if (ss[Qb[1]] = Qb[6], Ps >= qs) throw Error(Qb[53]);
-                 if (Eb(ss[Qb[51]] = Ms[Ps] & Qb[54], Ps++), (ss[Qb[51]] & Qb[52]) == Qb[48]) return ss[Qb[51]] & Qb[47];
-                 throw Error(Qb[58])
-               }
+                 function hs(ss) {
+                   var Cs, ts = "";
+                   for (Cs = GP[6]; Cs < ss.length * GP[44]; Cs += GP[20]) ts += String.fromCharCode(ss[Cs >> GP[11]] >>> GP[45] - Cs % GP[44] & GP[42]);
+                   return ts
+                 }
+ 
+                 function ps(...ss) {
+                   return ss[GP[0]] = GP[2], ss[GP[6]] >>> ss[GP[1]] | ss[GP[6]] << GP[44] - ss[GP[1]]
+                 }
+ 
+                 function xs(...ss) {
+                   return ss[GP[0]] = GP[2], ss[GP[6]] >>> ss[GP[1]]
+                 }
```

#### 535. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4409-L4414` → after: `L4582-L4588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4582-L4588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4582-L4588) · [Before (L4409-L4414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4409-L4414)

```diff
-                 if (Eb(ss[Qb[1]] = Qb[6], ss[Qb[31]] = Qb[3], ss[Qb[30]] = Qb[3], ss[Qb[60]] = Qb[3], ss[Qb[5]] = Qb[3], ss[Qb[56]] = Qb[3]), Ps > qs) throw Error(Qb[53]);
-                 if (Ps == qs) return Qb[19];
-                 if (Eb(ss[Qb[31]] = Ms[Ps] & Qb[54], Ps++), (ss[Qb[31]] & Qb[48]) == Qb[6]) return ss[Qb[31]];
-                 if ((ss[Qb[31]] & Qb[55]) == Qb[52]) {
-                   if (Eb(ss[Qb[30]] = Xs(), ss[Qb[56]] = (ss[Qb[31]] & Qb[57]) << Qb[33] | ss[Qb[30]]), ss[Qb[56]] >= Qb[48]) return ss[Qb[56]];
-                   throw Error(Qb[58])
+                 function Cs(ss) {
+                   if (!ss) return -GP[1];
+                   const ts = Cs(ss.left),
+                     ks = Cs(ss.right),
+                     os = Math.abs(ts - ks);
+                   if (ts === 1 / 0 || ks === 1 / 0 || os > GP[1]) return 1 / 0;
+                   return Math.max(ts, ks) + GP[1]
```

#### 536. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4416-L4418` → after: `L4590-L4608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4590-L4608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4590-L4608) · [Before (L4416-L4418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4416-L4418)

```diff
-                 if ((ss[Qb[31]] & Qb[59]) == Qb[55]) {
-                   if (Eb(ss[Qb[30]] = Xs(), ss[Qb[60]] = Xs(), ss[Qb[56]] = (ss[Qb[31]] & Qb[61]) << Qb[46] | ss[Qb[30]] << Qb[33] | ss[Qb[60]]), ss[Qb[56]] >= Qb[108]) return gs(ss[Qb[56]]), ss[Qb[56]];
-                   throw Error(Qb[58])
+                 ss[GP[0]] = GP[6], window[GP[235] + GP[236] + GP[237] + GP[238]] = {
+                   buildCharacterMap: function(...ss) {
+                     ss[GP[0]] = GP[1];
+                     const Cs = {};
+                     for (let ts of ss[GP[6]].replace(/[^w]/g, "").toLowerCase()) Cs[ts] = Cs[ts] + GP[1] || GP[1];
+                     return Cs
+                   },
+                   isAnagrams: function(...ss) {
+                     ss[GP[0]] = GP[2];
+                     const Cs = buildCharMap(ss[GP[6]]),
+                       ts = buildCharMap(ss[GP[1]]);
+                     for (let ks in Cs)
+                       if (Cs[ks] !== ts[ks]) return GP[15];
+                     return Object.keys(Cs).length !== Object.keys(ts).length ? GP[15] : GP[17]
+                   },
+                   isBalanced: function(...ss) {
+ ... (3 more added lines; see GitHub link above)
```

#### 537. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4424-L4427` → after: `L4632-L4665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4632-L4665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4632-L4665) · [Before (L4424-L4427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4424-L4427)

```diff
-               function os(...ss) {
-                 for (Eb(ss[Qb[1]] = Qb[0], Ms = Ys(ss[Qb[6]]), qs = Ms.length, Ps = Qb[6], ss[Qb[11]] = [], ss[Qb[64]] = Qb[3]);
-                   (ss[Qb[64]] = ds()) !== Qb[19];) ss[Qb[11]].push(ss[Qb[64]]);
-                 return bs(ss[Qb[11]])
+                   function Es(...Cs) {
+                     if (Cs[GP[0]] = GP[6], ss[GP[2]] >= ss[GP[29]]) throw Error(GP[69]);
+                     if (BP(Cs[GP[201]] = ss[GP[10]][ss[GP[2]]] & GP[42], ss[GP[2]]++), (Cs[GP[201]] & GP[54]) == GP[40]) return Cs[GP[201]] & GP[39];
+                     throw Error(GP[72])
+                   }
+ 
+                   function Ps(...Cs) {
+                     if (BP(Cs[GP[0]] = GP[6], Cs[GP[202]] = GP[3], Cs[GP[62]] = GP[3], Cs[GP[203]] = GP[3], Cs[GP[5]] = GP[3], Cs[GP[10]] = GP[3]), ss[GP[2]] > ss[GP[29]]) throw Error(GP[69]);
+                     if (ss[GP[2]] == ss[GP[29]]) return GP[15];
+                     if (BP(Cs[GP[202]] = ss[GP[10]][ss[GP[2]]] & GP[42], ss[GP[2]]++), (Cs[GP[202]] & GP[40]) == GP[6]) return Cs[GP[202]];
+                     if ((Cs[GP[202]] & GP[65]) == GP[54]) {
+                       if (BP(Cs[GP[62]] = Es(), Cs[GP[10]] = (Cs[GP[202]] & GP[64]) << GP[32] | Cs[GP[62]]), Cs[GP[10]] >= GP[40]) return Cs[GP[10]];
+                       throw Error(GP[72])
+                     }
+                     if ((Cs[GP[202]] & GP[66]) == GP[65]) {
+                       if (BP(Cs[GP[62]] = Es(), Cs[GP[203]] = Es(), Cs[GP[10]] = (Cs[GP[202]] & GP[28]) << GP[41] | Cs[GP[62]] << GP[32] | Cs[GP[203]]), Cs[GP[10]] >= GP[204]) return ts(Cs[GP[10]]), Cs[GP[10]];
+ ... (18 more added lines; see GitHub link above)
```

#### 538. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4429-L4430` → after: `L4667-L4678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4667-L4678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4667-L4678) · [Before (L4429-L4430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4429-L4430)

```diff
-               Eb(Ms = void 0, qs = void 0, Ps = void 0), Eb(ss.version = Qb[113], ss.encode = zs, ss.decode = os)
-             }(typeof exports === Qb[114] + Qb[115] ? this.utf8 = {} : exports)
+               "gF1TAN" in FP && Ps(), BP(Rs[ks] = GP[17], Bs[8 - GP[1]] = ks, Ls = GP[17])
+             }
+           } else Ks < 4 && BP(Rs[ks] = GP[17], cs[Ks++] = ks)
+         },
+         ys = (GP[6], qP.i)(ss),
+         Ws = ys ? ys.replaced : (() => {
+           [][GP[0]] = GP[6], "kp49dW" + GP[243] in FP && function(...ss) {
+             function Cs() {}
+             ss[GP[0]] = GP[6], BP(ss[GP[37]] = function(...ss) {
+               for (BP(ss[GP[0]] = GP[2], ss[GP[12]] = GP[6], ss[GP[5]] = GP[6], ss[GP[10]] = new Cs(GP[6]), ss[GP[11]] = ss[GP[10]], ss[GP[211]] = ss[GP[6]], ss[GP[94]] = ss[GP[1]]); ss[GP[211]] !== GP[4] || ss[GP[94]] !== GP[4];) BP(ss[GP[5]] = (ss[GP[211]] ? ss[GP[211]].val : G … [truncated]
+               return ss[GP[12]] && (ss[GP[11]].next = new Cs(ss[GP[12]])), ss[GP[10]].next
+             }, console.log(ss[GP[37]]))
```

#### 539. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4434-L4439` → after: `L4682-L4691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4682-L4691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4682-L4691) · [Before (L4434-L4439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4434-L4439)

```diff
-               Eb(ss[Qb[1]] = Qb[6], ss[Qb[30]] = function(...Ms) {
-                 return Eb(Ms[Qb[1]] = Qb[2], Ms[Qb[11]] = [], Ms[Qb[5]] = Ms[Qb[6]].length, Ms[Qb[6]].sort(((ss, Ms) => ss - Ms)), ss[Qb[0]](Ms[Qb[11]], [], Qb[6], Ms[Qb[5]], Ms[Qb[6]], Ms[Qb[0]])), Ms[Qb[11]]
-               }, ss[Qb[0]] = function(...Ms) {
-                 if (Eb(Ms[Qb[1]] = Qb[33], Ms[Qb[33]] = Qb[4]), !(Ms[Qb[65]] < Qb[6])) {
-                   if (Ms[Qb[65]] === Qb[6]) return Ms[Qb[6]].push(Ms[Qb[0]]);
-                   for (Ms[Qb[31]] = Ms[Qb[2]]; Ms[Qb[31]] < Ms[Qb[5]] && !(Ms[Qb[39]][Ms[Qb[31]]] > Ms[Qb[65]]); Ms[Qb[31]]++) Ms[Qb[31]] > Ms[Qb[2]] && Ms[Qb[39]][Ms[Qb[31]]] === Ms[Qb[39]][Ms[Qb[31]] - Qb[0]] || Eb(Ms[Qb[33]] = Array.from(Ms[Qb[0]]), Ms[Qb[33]].push(Ms[Qb[39]][ … [truncated]
+               BP(ss[GP[0]] = GP[6], ss[GP[213]] = function(...ss) {
+                 for (BP(ss[GP[0]] = GP[1], ss[GP[1]] = ss[GP[6]].length, ss[GP[2]] = [], ss[GP[212]] = GP[6], ss[GP[10]] = GP[6], ss[GP[6]].sort(((ss, Cs) => ss - Cs))), ss[GP[11]] = GP[6]; ss[GP[11]] < ss[GP[1]]; ss[GP[11]]++)
+                   if (!(ss[GP[11]] > GP[6] && ss[GP[6]][ss[GP[11]]] === ss[GP[6]][ss[GP[11]] - GP[1]]))
+                     for (BP(ss[GP[212]] = ss[GP[11]] + GP[1], ss[GP[10]] = ss[GP[1]] - GP[1]); ss[GP[212]] < ss[GP[10]];)
+                       if (ss[GP[6]][ss[GP[11]]] + ss[GP[6]][ss[GP[212]]] + ss[GP[6]][ss[GP[10]]] < GP[6]) ss[GP[212]]++;
+                       else if (ss[GP[6]][ss[GP[11]]] + ss[GP[6]][ss[GP[212]]] + ss[GP[6]][ss[GP[10]]] > GP[6]) ss[GP[10]]--;
+                 else {
+                   for (ss[GP[2]].push([ss[GP[6]][ss[GP[11]]], ss[GP[6]][ss[GP[212]]], ss[GP[6]][ss[GP[10]]]]); ss[GP[212]] < ss[GP[10]] && ss[GP[6]][ss[GP[212]]] === ss[GP[6]][ss[GP[212]] + GP[1]];) ss[GP[212]]++;
+                   for (; ss[GP[212]] < ss[GP[10]] && ss[GP[6]][ss[GP[10]]] === ss[GP[6]][ss[GP[10]] - GP[1]];) ss[GP[10]]--;
+                   BP(ss[GP[212]]++, ss[GP[10]]--)
```

#### 540. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4441` → after: `L4693-L4694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4693-L4694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4693-L4694) · [Before (L4441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4441)

```diff
-               }, console.log(ss[Qb[30]]))
+                 return ss[GP[2]]
+               }, console.log(ss[GP[213]]))
```

#### 541. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4443` → after: `L4696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4696) · [Before (L4443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4443)

```diff
-             return "TXUl5G" + Qb[30] in Wb && Ms(), ss[Qb[6]]()
+             return "HtgtGb" + GP[258] in FP && Cs(), os[ss]
```

#### 542. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4447-L4453` → after: `L4700-L4722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4700-L4722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4700-L4722) · [Before (L4447-L4453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4447-L4453)

```diff
-         },
-         Es = (...ss) => {
-           ss[Qb[1]] = Qb[0];
-           try {
-             function Ms(...ss) {
-               Eb(ss[Qb[1]] = Qb[6], ss[Qb[31]] = function() {
-                 var ss, Ms, qs = Qb[6];
+         })();
+       if (vs((() => {
+           os[ss] = Us
+         })), typeof Ws === GP[214] + GP[215]) {
+         const ss = Ws;
+         vs((() => {
+           ss(Us)
+         }))
+       }
+       if (ys) {
+         const Cs = ys.reports;
+         vs((() => {
+           for (const ts in Cs)(GP[6], No[GP[216]])(No[GP[252]], Cs, [ts]) && ts !== ss && Us(ts, Cs[ts])
+         }))
+       }
+       const is = ys ? GP[2] : GP[1];
+ ... (7 more added lines; see GitHub link above)
```

#### 543. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4455-L4456` → after: `L4724-L4725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4724-L4725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4724-L4725) · [Before (L4455-L4456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4455-L4456)

```diff
-                 function Ps(ss, Ms) {
-                   return gs(Ys(vs(ss), vs(Ms)))
+                 function ts(...ss) {
+                   return ss[GP[0]] = GP[2], Os(Ps(ps(ss[GP[6]]), ps(ss[GP[1]])))
```

#### 544. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4459-L4471` → after: `L4728-L4729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4728-L4729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4728-L4729) · [Before (L4459-L4471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4459-L4471)

```diff
-                 function as(...ss) {
-                   return ss[Qb[1]] = Qb[5],
-                     function(...ss) {
-                       var Ms, qs, Ps, as;
-                       for (Eb(ss[Qb[1]] = Qb[2], ss[-Qb[73]] = ss[Qb[0]].length, ss[-Qb[74]] = Array()), ss[Qb[39]] = Array(Math.ceil(ss[Qb[6]].length / Qb[2])), Ms = Qb[6]; Ms < ss[Qb[39]].length; Ms++) ss[Qb[39]][Ms] = ss[Qb[6]].charCodeAt(Ms * Qb[2]) << Qb[67] | ss[Qb[6]].char … [truncated]
-                       for (; ss[Qb[39]].length > Qb[6];) {
-                         for (Eb(as = Array(), Ps = Qb[6]), Ms = Qb[6]; Ms < ss[Qb[39]].length; Ms++) Eb(Ps = (Ps << Qb[66]) + ss[Qb[39]][Ms], qs = Math.floor(Ps / ss[-Qb[73]]), Ps -= qs * ss[-Qb[73]]), (as.length > Qb[6] || qs > Qb[6]) && (as[as.length] = qs);
-                         Eb(ss[-Qb[74]][ss[-Qb[74]].length] = Ps, ss[Qb[39]] = as)
-                       }
-                       for (ss[Qb[60]] = "", Ms = ss[-Qb[74]].length - Qb[0]; Ms >= Qb[6]; Ms--) ss[Qb[60]] += ss[Qb[0]].charAt(ss[-Qb[74]][Ms]);
-                       for (ss[Qb[33]] = Math.ceil(ss[Qb[6]].length * Qb[67] / (Math.log(ss[Qb[0]].length) / Math.log(Qb[2]))), Ms = ss[Qb[60]].length; Ms < ss[Qb[33]]; Ms++) ss[Qb[60]] = ss[Qb[0]][Qb[6]] + ss[Qb[60]];
-                       return ss[Qb[60]]
-                     }(Ys(vs(ss[Qb[6]]), vs(ss[Qb[0]])), ss[Qb[2]])
+                 function ks(...ss) {
+                   return ss[GP[0]] = GP[2], zs(Ps(ps(ss[GP[6]]), ps(ss[GP[1]])))
```

#### 545. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4475-L4481` → after: `L4733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4733) · [Before (L4475-L4481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4475-L4481)

```diff
-                   Eb(ss[Qb[1]] = Qb[2], ss[Qb[2]] = Fs(ss[Qb[6]])), ss[Qb[2]].length > Qb[66] && (ss[Qb[2]] = Gs(ss[Qb[2]], ss[Qb[6]].length * Qb[67]));
-                   var Ms = Array(Qb[66]),
-                     qs = Array(Qb[66]);
-                   for (ss[Qb[31]] = Qb[6]; ss[Qb[31]] < Qb[66]; ss[Qb[31]]++) Eb(Ms[ss[Qb[31]]] = 909522486 ^ ss[Qb[2]][ss[Qb[31]]], qs[ss[Qb[31]]] = 1549556828 ^ ss[Qb[2]][ss[Qb[31]]]);
-                   return ss[Qb[30]] = Gs(Ms.concat(Fs(ss[Qb[0]])), Qb[70] + ss[Qb[0]].length * Qb[67]), zs(Gs(qs.concat(ss[Qb[30]]), function(ss, Ms, qs) {
-                     if (ss === Qb[68] + Qb[69]) return Ms + qs
-                   }(Qb[68] + Qb[69], Qb[70], Qb[87])))
+                   return ss[GP[0]] = GP[5], hs(Ps(ps(ss[GP[6]]), ps(ss[GP[1]])), ss[GP[2]])
```

#### 546. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4485-L4486` → after: `L4737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4737) · [Before (L4485-L4486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4485-L4486)

```diff
-                   for (ss[Qb[1]] = Qb[0], Eb(ss[Qb[0]] = qs ? Qb[71] + "6789ABCDEF" : Qb[71] + "6789abcdef", ss[Qb[2]] = "", ss[Qb[30]] = Qb[3]), ss[Qb[72]] = Qb[6]; ss[Qb[72]] < ss[Qb[6]].length; ss[Qb[72]]++) Eb(ss[Qb[30]] = ss[Qb[6]].charCodeAt(ss[Qb[72]]), ss[Qb[2]] += ss[Qb[ … [truncated]
-                   return ss[Qb[2]]
+                   return ss[GP[0]] = GP[1], Ds(Ss(xs(ss[GP[6]]), ss[GP[6]].length * GP[20]))
```

#### 547. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4489-L4495` → after: `L4740-L4745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4740-L4745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4740-L4745) · [Before (L4489-L4495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4489-L4495)

```diff
-                 function gs(Ms) {
-                   var qs, Ps, as, Ys;
-                   for (Eb(qs = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+" + Qb[118], Ps = "", as = Ms.length), Ys = Qb[6]; Ys < as; Ys += Qb[5]) {
-                     var bs, gs = Ms.charCodeAt(Ys) << Qb[66] | (Ys + Qb[0] < as ? Ms.charCodeAt(Ys + Qb[0]) << Qb[67] : Qb[6]) | (Ys + Qb[2] < as ? Ms.charCodeAt(Ys + Qb[2]) : Qb[6]);
-                     for (bs = Qb[6]; bs < Qb[39]; bs++) Ys * Qb[67] + bs * Qb[33] > Ms.length * Qb[67] ? Ps += ss : Ps += qs.charAt(gs >>> Qb[33] * (Qb[5] - bs) & Qb[47])
-                   }
-                   return Ps
+                 function Ps(...ss) {
+                   BP(ss[GP[0]] = GP[2], ss[GP[2]] = xs(ss[GP[6]])), ss[GP[2]].length > GP[21] && (ss[GP[2]] = Ss(ss[GP[2]], ss[GP[6]].length * GP[20]));
+                   var Cs = Array(GP[21]),
+                     ts = Array(GP[21]);
+                   for (ss[GP[5]] = GP[6]; ss[GP[5]] < GP[21]; ss[GP[5]]++) BP(Cs[ss[GP[5]]] = ss[GP[2]][ss[GP[5]]] ^ GP[78], ts[ss[GP[5]]] = ss[GP[2]][ss[GP[5]]] ^ GP[79]);
+                   return ss[-GP[223]] = Ss(Cs.concat(xs(ss[GP[1]])), GP[24] + ss[GP[1]].length * GP[20]), Ds(Ss(ts.concat(ss[-GP[223]]), aP(GP[23], GP[24], GP[81])))
```

#### 548. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4499-L4501` → after: `L4749-L4756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4749-L4756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4749-L4756) · [Before (L4499-L4501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4499-L4501)

```diff
-                   var Ms, qs;
-                   for (Eb(ss[Qb[1]] = Qb[0], ss[Qb[77]] = "", ss[Qb[31]] = -Qb[0]); ++ss[Qb[31]] < ss[Qb[6]].length;) Eb(Ms = ss[Qb[6]].charCodeAt(ss[Qb[31]]), qs = ss[Qb[31]] + Qb[0] < ss[Qb[6]].length ? ss[Qb[6]].charCodeAt(ss[Qb[31]] + Qb[0]) : Qb[6]), Qb[44] <= Ms && Ms <= Qb … [truncated]
-                   return ss[Qb[77]]
+                   Cs[GP[0]] = GP[1];
+                   try {
+                     ss[GP[12]]
+                   } catch (ts) {
+                     ss[GP[12]] = GP[6]
+                   }
+                   for (BP(Cs[GP[226]] = ss[GP[12]] ? GP[26] + GP[82] + GP[83] : GP[26] + GP[84] + GP[85], Cs[GP[2]] = "", Cs[-GP[225]] = GP[3]), Cs[GP[224]] = GP[6]; Cs[GP[224]] < Cs[GP[6]].length; Cs[GP[224]]++) BP(Cs[-GP[225]] = Cs[GP[6]].charCodeAt(Cs[GP[224]]), Cs[GP[2]] += C … [truncated]
+                   return Cs[GP[2]]
```

#### 549. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4504-L4508` → after: `L4759-L4768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4759-L4768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4759-L4768) · [Before (L4504-L4508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4504-L4508)

```diff
-                 function Fs(ss) {
-                   var Ms, qs = Array(ss.length >> Qb[2]);
-                   for (Ms = Qb[6]; Ms < qs.length; Ms++) qs[Ms] = Qb[6];
-                   for (Ms = Qb[6]; Ms < ss.length * Qb[67]; Ms += Qb[67]) qs[Ms >> Qb[65]] |= (ss.charCodeAt(Ms / Qb[67]) & Qb[54]) << Qb[83] - Ms % Qb[82];
-                   return qs
+                 function zs(...Cs) {
+                   Cs[GP[0]] = GP[1];
+                   try {
+                     ss[GP[227]]
+                   } catch (ts) {
+                     ss[GP[227]] = ""
+                   }
+                   for (BP(Cs[GP[12]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", Cs[GP[37]] = "", Cs[GP[228]] = Cs[GP[6]].length), Cs[GP[10]] = GP[6]; Cs[GP[10]] < Cs[GP[228]]; Cs[GP[10]] += GP[5])
+                     for (Cs[GP[11]] = Cs[GP[6]].charCodeAt(Cs[GP[10]]) << GP[21] | (Cs[GP[10]] + GP[1] < Cs[GP[228]] ? Cs[GP[6]].charCodeAt(Cs[GP[10]] + GP[1]) << GP[20] : GP[6]) | (Cs[GP[10]] + GP[2] < Cs[GP[228]] ? Cs[GP[6]].charCodeAt(Cs[GP[10]] + GP[2]) : GP[6]), Cs[GP[229]]  … [truncated]
+                   return Cs[GP[37]]
```

#### 550. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4512` → after: `L4772-L4779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4772-L4779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4772-L4779) · [Before (L4512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4512)

```diff
-                   for (Eb(ss[Qb[1]] = Qb[0], ss[Qb[11]] = ""), ss[Qb[31]] = Qb[6]; ss[Qb[31]] < ss[Qb[6]].length * Qb[82]; ss[Qb[31]] += Qb[67]) ss[Qb[11]] += String.fromCharCode(ss[Qb[6]][ss[Qb[31]] >> Qb[65]] >>> Qb[83] - ss[Qb[31]] % Qb[82] & Qb[54]);
+                   var Cs, ts, ks, os;
+                   for (BP(ss[GP[0]] = GP[2], ss[GP[2]] = ss[GP[1]].length, ss[GP[37]] = Array()), ss[-GP[1]] = Array(Math.ceil(ss[GP[6]].length / GP[2])), Cs = GP[6]; Cs < ss[-GP[1]].length; Cs++) ss[-GP[1]][Cs] = ss[GP[6]].charCodeAt(Cs * GP[2]) << GP[20] | ss[GP[6]].charCodeAt( … [truncated]
+                   for (; ss[-GP[1]].length > GP[6];) {
+                     for (BP(os = Array(), ks = GP[6]), Cs = GP[6]; Cs < ss[-GP[1]].length; Cs++) BP(ks = (ks << GP[21]) + ss[-GP[1]][Cs], ts = Math.floor(ks / ss[GP[2]]), ks -= ts * ss[GP[2]]), (os.length > GP[6] || ts > GP[6]) && (os[os.length] = ts);
+                     BP(ss[GP[37]][ss[GP[37]].length] = ks, ss[-GP[1]] = os)
+                   }
+                   for (ss[GP[11]] = "", Cs = ss[GP[37]].length - GP[1]; Cs >= GP[6]; Cs--) ss[GP[11]] += ss[GP[1]].charAt(ss[GP[37]][Cs]);
+                   for (ss[-GP[230]] = Math.ceil(ss[GP[6]].length * GP[20] / (Math.log(ss[GP[1]].length) / Math.log(GP[2]))), Cs = ss[GP[11]].length; Cs < ss[-GP[230]]; Cs++) ss[GP[11]] = ss[GP[1]][GP[6]] + ss[GP[11]];
```

#### 551. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4517` → after: `L4784-L4786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4784-L4786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4784-L4786) · [Before (L4517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4517)

```diff
-                   return ss[Qb[1]] = Qb[2], ss[Qb[6]] >>> ss[Qb[0]] | ss[Qb[6]] << Qb[82] - ss[Qb[0]]
+                   var Cs, ts;
+                   for (BP(ss[GP[0]] = GP[1], ss[GP[1]] = "", ss[GP[37]] = -GP[1]); ++ss[GP[37]] < ss[GP[6]].length;) BP(Cs = ss[GP[6]].charCodeAt(ss[GP[37]]), ts = ss[GP[37]] + GP[1] < ss[GP[6]].length ? ss[GP[6]].charCodeAt(ss[GP[37]] + GP[1]) : GP[6]), GP[58] <= Cs && Cs <= GP[ … [truncated]
+                   return ss[GP[1]]
```

#### 552. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4521` → after: `L4790-L4798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4790-L4798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4790-L4798) · [Before (L4521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4521)

```diff
-                   return ss[Qb[1]] = Qb[2], ss[Qb[6]] >>> ss[Qb[0]]
+                   for (BP(ss[GP[0]] = GP[1], ss[GP[231]] = Array(ss[GP[6]].length >> GP[2])), ss[GP[37]] = GP[6]; ss[GP[37]] < ss[GP[231]].length; ss[GP[37]]++) ss[GP[231]][ss[GP[37]]] = GP[6];
+                   for (ss[GP[37]] = GP[6]; ss[GP[37]] < ss[GP[6]].length * GP[20]; ss[GP[37]] += GP[20]) ss[GP[231]][ss[GP[37]] >> GP[11]] |= (ss[GP[6]].charCodeAt(ss[GP[37]] / GP[20]) & GP[42]) << GP[45] - ss[GP[37]] % GP[44];
+                   return ss[GP[231]]
+                 }
+ 
+                 function Ds(ss) {
+                   var Cs, ts = "";
+                   for (Cs = GP[6]; Cs < ss.length * GP[44]; Cs += GP[20]) ts += String.fromCharCode(ss[Cs >> GP[11]] >>> GP[45] - Cs % GP[44] & GP[42]);
+                   return ts
```

#### 553. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4525` → after: `L4802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4802) · [Before (L4525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4525)

```diff
-                   return ss[Qb[1]] = Qb[5], ss[Qb[6]] & ss[Qb[0]] ^ ~ss[Qb[6]] & ss[Qb[2]]
+                   return ss[GP[0]] = GP[2], ss[GP[6]] >>> ss[GP[1]] | ss[GP[6]] << GP[44] - ss[GP[1]]
```

#### 554. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4528-L4529` → after: `L4805-L4806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4805-L4806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4805-L4806) · [Before (L4528-L4529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4528-L4529)

```diff
-                 function Bs(ss, Ms, qs) {
-                   return ss & Ms ^ ss & qs ^ Ms & qs
+                 function fs(...ss) {
+                   return ss[GP[0]] = GP[2], ss[GP[6]] >>> ss[GP[1]]
```

#### 555. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4533` → after: `L4810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4810) · [Before (L4533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4533)

```diff
-                   return ss[Qb[1]] = Qb[0], Xs(ss[Qb[6]], Qb[2]) ^ Xs(ss[Qb[6]], Qb[17]) ^ Xs(ss[Qb[6]], Qb[85])
+                   return ss[GP[0]] = GP[5], ss[GP[6]] & ss[GP[1]] ^ ~ss[GP[6]] & ss[GP[2]]
```

#### 556. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4537` → after: `L4814-L4818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4814-L4818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4814-L4818) · [Before (L4537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4537)

```diff
-                   return ss[Qb[1]] = Qb[0], Xs(ss[Qb[6]], Qb[33]) ^ Xs(ss[Qb[6]], Qb[167]) ^ Xs(ss[Qb[6]], 25)
+                   return ss[GP[0]] = GP[5], ss[GP[6]] & ss[GP[1]] ^ ss[GP[6]] & ss[GP[2]] ^ ss[GP[1]] & ss[GP[2]]
+                 }
+ 
+                 function Ms(ss) {
+                   return qs(ss, GP[2]) ^ qs(ss, GP[102]) ^ qs(ss, GP[103])
```

#### 557. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4541` → after: `L4822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4822) · [Before (L4541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4541)

```diff
-                   return ss[Qb[1]] = Qb[0], Xs(ss[Qb[6]], Qb[62]) ^ Xs(ss[Qb[6]], Qb[63]) ^ ds(ss[Qb[6]], Qb[5])
+                   return ss[GP[0]] = GP[1], qs(ss[GP[6]], GP[32]) ^ qs(ss[GP[6]], GP[104]) ^ qs(ss[GP[6]], GP[67])
```

#### 558. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4545` → after: `L4826-L4830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4826-L4830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4826-L4830) · [Before (L4545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4545)

```diff
-                   return ss[Qb[1]] = Qb[0], Xs(ss[Qb[6]], 17) ^ Xs(ss[Qb[6]], Qb[84]) ^ ds(ss[Qb[6]], Qb[43])
+                   return ss[GP[0]] = GP[1], qs(ss[GP[6]], GP[46]) ^ qs(ss[GP[6]], GP[47]) ^ fs(ss[GP[6]], GP[5])
+                 }
+ 
+                 function As(ss) {
+                   return qs(ss, GP[105]) ^ qs(ss, GP[49]) ^ fs(ss, GP[48])
```

#### 559. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4549-L4552` → after: `L4834-L4837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4834-L4837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4834-L4837) · [Before (L4549-L4552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4549-L4552)

```diff
-                   var qs, Ps, as, Ys, bs, gs, vs, Fs, zs, Xs, ds, Gs;
-                   for (Eb(ss[Qb[1]] = Qb[2], ss[-Qb[85]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), ss[Qb[5]] = new Array(Qb[74])), Eb(ss[Qb[6]][ss[Qb[0]] >> Qb[65]] |= Qb[48] << Qb[83] - ss[Qb[0]] % Qb[82], ss[Q … [truncated]
-                     for (Eb(qs = ss[-Qb[85]][Qb[6]], Ps = ss[-Qb[85]][Qb[0]], as = ss[-Qb[85]][Qb[2]], Ys = ss[-Qb[85]][Qb[5]], bs = ss[-Qb[85]][Qb[39]], gs = ss[-Qb[85]][Qb[65]], vs = ss[-Qb[85]][Qb[33]], Fs = ss[-Qb[85]][Qb[62]]), Xs = Qb[6]; Xs < Qb[74]; Xs++) Eb(Xs < Qb[66] ? … [truncated]
-                     Eb(ss[-Qb[85]][Qb[6]] = Zs(qs, ss[-Qb[85]][Qb[6]]), ss[-Qb[85]][Qb[0]] = Zs(Ps, ss[-Qb[85]][Qb[0]]), ss[-Qb[85]][Qb[2]] = Zs(as, ss[-Qb[85]][Qb[2]]), ss[-Qb[85]][Qb[5]] = Zs(Ys, ss[-Qb[85]][Qb[5]]), ss[-Qb[85]][Qb[39]] = Zs(bs, ss[-Qb[85]][Qb[39]]), ss[-Qb[85] … [truncated]
+                   var ts, ks, os, Es, Ps, Os, zs, hs, ps, xs, Ds, qs;
+                   for (BP(Cs[GP[0]] = GP[2], Cs[GP[232]] = new Array(GP[176], -GP[177], GP[178], -GP[179], GP[180], -GP[181], GP[182], GP[183]), Cs[-GP[233]] = new Array(GP[50])), BP(Cs[GP[6]][Cs[GP[1]] >> GP[11]] |= GP[40] << GP[45] - Cs[GP[1]] % GP[44], Cs[GP[6]][(Cs[GP[1]] + G … [truncated]
+                     for (BP(ts = Cs[GP[232]][GP[6]], ks = Cs[GP[232]][GP[1]], os = Cs[GP[232]][GP[2]], Es = Cs[GP[232]][GP[5]], Ps = Cs[GP[232]][GP[10]], Os = Cs[GP[232]][GP[11]], zs = Cs[GP[232]][GP[32]], hs = Cs[GP[232]][GP[46]]), xs = GP[6]; xs < GP[50]; xs++) BP(xs < GP[21] ? … [truncated]
+                     BP(Cs[GP[232]][GP[6]] = us(ts, Cs[GP[232]][GP[6]]), Cs[GP[232]][GP[1]] = us(ks, Cs[GP[232]][GP[1]]), Cs[GP[232]][GP[2]] = us(os, Cs[GP[232]][GP[2]]), Cs[GP[232]][GP[5]] = us(Es, Cs[GP[232]][GP[5]]), Cs[GP[232]][GP[10]] = us(Ps, Cs[GP[232]][GP[10]]), Cs[GP[232] … [truncated]
```

#### 560. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4554` → after: `L4839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4839) · [Before (L4554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4554)

```diff
-                   return ss[-Qb[85]]
+                   return Cs[GP[232]]
```

#### 561. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4558` → after: `L4843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4843) · [Before (L4558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4558)

```diff
-                   return Eb(ss[Qb[1]] = Qb[2], ss[Qb[2]] = (ss[Qb[6]] & Qb[78]) + (ss[Qb[0]] & Qb[78]), ss[Qb[31]] = (ss[Qb[6]] >> Qb[66]) + (ss[Qb[0]] >> Qb[66]) + (ss[Qb[2]] >> Qb[66])), ss[Qb[31]] << Qb[66] | ss[Qb[2]] & Qb[78]
+                   return BP(ss[GP[0]] = GP[2], ss[GP[2]] = (ss[GP[6]] & GP[52]) + (ss[GP[1]] & GP[52]), ss[GP[37]] = (ss[GP[6]] >> GP[21]) + (ss[GP[1]] >> GP[21]) + (ss[GP[2]] >> GP[21])), ss[GP[37]] << GP[21] | ss[GP[2]] & GP[52]
```

#### 562. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4560-L4565` → after: `L4845-L4846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4845-L4846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4845-L4846) · [Before (L4560-L4565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4560-L4565)

```diff
-                 return ss = "", Ms = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604 … [truncated]
-                   hex: function(...ss) {
-                     return ss[Qb[1]] = Qb[0], bs(function(...ss) {
-                       return ss[Qb[1]] = Qb[0], zs(Gs(Fs(ss[Qb[6]]), ss[Qb[6]].length * Qb[67]))
-                     }(vs(ss[Qb[6]])))
-                   },
+                 return BP(ss[GP[0]] = GP[6], ss[GP[12]] = GP[6], ss[GP[227]] = ""), ss[GP[2]] = new Array(GP[112], GP[113], -GP[114], -GP[115], GP[116], GP[117], -GP[118], -GP[119], -GP[120], GP[121], GP[122], GP[123], GP[124], -GP[125], -GP[126], -GP[127], -GP[128], -GP[129], GP … [truncated]
+                   hex: Cs,
```

#### 563. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4567-L4570` → after: `L4848-L4849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4848-L4849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4848-L4849) · [Before (L4567-L4570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4567-L4570)

```diff
-                   any: as,
-                   hex_hmac: function(...ss) {
-                     return ss[Qb[1]] = Qb[2], bs(Ys(vs(ss[Qb[6]]), vs(ss[Qb[0]])))
-                   },
+                   any: os,
+                   hex_hmac: ts,
```

#### 564. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4572` → after: `L4851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4851) · [Before (L4572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4572)

```diff
-                   any_hmac: as
+                   any_hmac: os
```

#### 565. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4574-L4595` → after: `L4853-L4856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4853-L4856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4853-L4856) · [Before (L4574-L4595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4574-L4595)

```diff
-               }(), console.log(ss[Qb[31]]))
-             }
-             return "atVs3o" + Qb[141] in Wb && Ms(), ss[Qb[6]](), Qb[21]
-           } catch {
-             return Qb[19]
-           }
-         },
-         cs = (Qb[6], Na[Qb[7]])("a29qbzYzb25i"),
-         Ss = (Qb[6], Na[Qb[86]])(Qb[4]);
-       let ps = Qb[4],
-         Hs = Qb[19],
-         Ks = Qb[19];
-       const ns = (Qb[6], Na[Qb[86]])(Qb[4]);
-       let Is = Qb[6];
-       const ks = (Qb[6], Na[Qb[86]])(Qb[4]);
-       let xs = Qb[6];
- ... (6 more removed lines; see GitHub link above)
+               }(), console.log(ss[-GP[234]]))
+             }(), as) {
+             function ts(...ss) {
+               ss[GP[0]] = GP[6];
```

#### 566. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4597-L4601` → after: `L4858-L4863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4858-L4863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4858-L4863) · [Before (L4597-L4601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4597-L4601)

```diff
-               Eb(ss[-Qb[18]] = class {
-                 static randomPrime(ss) {
-                   const qs = Ms.one.shiftLeft(ss - Qb[0]),
-                     Ps = Ms.one.shiftLeft(ss).prev();
-                   for (; Qb[21];) {
+               BP(ss[GP[12]] = class {
+                 static randomPrime(...ss) {
+                   ss[GP[0]] = GP[1];
+                   const ts = Cs.one.shiftLeft(ss[GP[6]] - GP[1]),
+                     ks = Cs.one.shiftLeft(ss[GP[6]]).prev();
+                   for (; GP[17];) {
```

#### 567. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4603` → after: `L4865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4865) · [Before (L4603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4603)

```diff
-                     if (ss.isProbablePrime(Qb[87])) return ss
+                     if (ss.isProbablePrime(GP[81])) return ss
```

#### 568. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4607` → after: `L4869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4869) · [Before (L4607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4607)

```diff
-                   ss[Qb[1]] = Qb[0];
+                   ss[GP[0]] = GP[1];
```

#### 569. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4609-L4610` → after: `L4871-L4872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4871-L4872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4871-L4872) · [Before (L4609-L4610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4609-L4610)

```diff
-                   let Ps, as;
-                   ss[-Qb[88]] = Qb[3];
+                   let ks, os;
+                   ss[GP[1]] = GP[3];
```

#### 570. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4612-L4613` → after: `L4874-L4875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4874-L4875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4874-L4875) · [Before (L4612-L4613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4612-L4613)

```diff
-                     Eb(Ps = this.randomPrime(ss[Qb[6]] / Qb[2]), as = this.randomPrime(ss[Qb[6]] / Qb[2]), ss[-Qb[88]] = Ms.lcm(Ps.prev(), as.prev()))
-                   } while (Ms.gcd(qs, ss[-Qb[88]]).notEquals(Qb[0]) || Ps.minus(as).abs().shiftRight(ss[Qb[6]] / Qb[2] - 100).isZero());
+                     BP(ks = this.randomPrime(ss[GP[6]] / GP[2]), os = this.randomPrime(ss[GP[6]] / GP[2]), ss[GP[1]] = Cs.lcm(ks.prev(), os.prev()))
+                   } while (Cs.gcd(ts, ss[GP[1]]).notEquals(GP[1]) || ks.minus(os).abs().shiftRight(ss[GP[6]] / GP[2] - GP[228]).isZero());
```

#### 571. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4616-L4617` → after: `L4878-L4879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4878-L4879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4878-L4879) · [Before (L4616-L4617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4616-L4617)

```diff
-                     n: Ps.multiply(as),
-                     d: qs.modInv(ss[-Qb[88]])
+                     n: ks.multiply(os),
+                     d: ts.modInv(ss[GP[1]])
```

#### 572. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4621` → after: `L4883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4883) · [Before (L4621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4621)

```diff
-                   return ss[Qb[1]] = Qb[5], Ms(ss[Qb[6]]).modPow(ss[Qb[2]], ss[Qb[0]])
+                   return ss[GP[0]] = GP[5], Cs(ss[GP[6]]).modPow(ss[GP[2]], ss[GP[1]])
```

#### 573. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4624` → after: `L4886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4886) · [Before (L4624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4624)

```diff
-                   return ss[Qb[1]] = Qb[5], Ms(ss[Qb[6]]).modPow(ss[Qb[0]], ss[Qb[2]])
+                   return ss[GP[0]] = GP[5], Cs(ss[GP[6]]).modPow(ss[GP[1]], ss[GP[2]])
```

#### 574. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4627` → after: `L4889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4889) · [Before (L4627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4627)

```diff
-                   ss[Qb[1]] = Qb[0];
+                   ss[GP[0]] = GP[1];
```

#### 575. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4631-L4633` → after: `L4893-L4896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4893-L4896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4893-L4896) · [Before (L4631-L4633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4631-L4633)

```diff
-                 static decode(ss) {
-                   const Ms = ss.toString();
-                   let qs = "";
+                 static decode(...ss) {
+                   ss[GP[0]] = GP[1];
+                   const Cs = ss[GP[6]].toString();
+                   ss[GP[12]] = "";
```

#### 576. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4636-L4681` → after: `L4899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4899) · [Before (L4636-L4681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4636-L4681)

```diff
-                     ss <= 30 ? (qs += String.fromCharCode(Number(Ms.substr(Ps, Qb[5]))), Ps++) : qs += String.fromCharCode(ss)
-                   }
-                   return qs
-                 }
-               }, module.exports = ss[-Qb[18]])
-             }(), Ms[Qb[6]] === ss) {
-             if (ps === Qb[4]) {
-               function as() {
-                 ! function(...ss) {
-                   function Ms(...ss) {
-                     for (Eb(ss[Qb[1]] = Qb[0], ss[-Qb[89]] = [], ss[Qb[31]] = Qb[6], ss[Qb[5]] = ss[Qb[6]].length, ss[Qb[72]] = Qb[3], ss[-Qb[90]] = Qb[3]); ss[Qb[31]] < ss[Qb[5]];) Eb(ss[Qb[72]] = ss[Qb[6]].charCodeAt(ss[Qb[31]]++), ss[Qb[72]] >= Qb[44] && ss[Qb[72]] <= Qb[75] & … [truncated]
-                     return ss[-Qb[89]]
-                   }
- 
-                   function qs(...ss) {
-                     if (ss[Qb[1]] = Qb[0], ss[Qb[6]] >= Qb[44] && ss[Qb[6]] <= Qb[76]) throw Error(Qb[92] + Qb[93] + Qb[94] + ss[Qb[6]].toString(Qb[66]).toUpperCase() + (Qb[95] + Qb[96] + Qb[97] + Qb[98]))
- ... (30 more removed lines; see GitHub link above)
+                     ks <= GP[25] ? (ss[GP[12]] += String.fromCharCode(Number(Cs.substr(ts, GP[5]))), ts++) : ss[GP[12]] += String.fromCharCode(ks)
```

#### 577. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4683-L4761` → after: `L4901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4901) · [Before (L4683-L4761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4683-L4761)

```diff
-                   Eb(ss[Qb[1]] = Qb[0], ss[Qb[0]] = String.fromCharCode), Eb(ss[Qb[72]] = Qb[3], ss[Qb[107]] = Qb[3], ss[-Qb[106]] = Qb[3]), Eb(ss[Qb[6]].version = Qb[113], ss[Qb[6]].encode = function(...ss) {
-                     for (Eb(ss[Qb[1]] = Qb[0], ss[Qb[103]] = Ms(ss[Qb[6]]), ss[Qb[105]] = ss[Qb[103]].length, ss[Qb[5]] = -Qb[0], ss[Qb[72]] = Qb[3], ss[Qb[104]] = ""); ++ss[Qb[5]] < ss[Qb[105]];) Eb(ss[Qb[72]] = ss[Qb[103]][ss[Qb[5]]], ss[Qb[104]] += as(ss[Qb[72]]));
-                     return ss[Qb[104]]
-                   }, ss[Qb[6]].decode = function(...qs) {
-                     for (Eb(qs[Qb[1]] = Qb[0], ss[Qb[72]] = Ms(qs[Qb[6]]), ss[Qb[107]] = ss[Qb[72]].length, ss[-Qb[106]] = Qb[6], qs[Qb[11]] = [], qs[Qb[2]] = Qb[3]);
-                       (qs[Qb[2]] = bs()) !== Qb[19];) qs[Qb[11]].push(qs[Qb[2]]);
-                     return function(...Ms) {
-                       for (Eb(Ms[Qb[1]] = Qb[0], Ms[Qb[0]] = Ms[Qb[6]].length, Ms[Qb[31]] = -Qb[0], Ms[Qb[30]] = Qb[3], Ms[Qb[14]] = ""); ++Ms[Qb[31]] < Ms[Qb[0]];) Ms[Qb[30]] = Ms[Qb[6]][Ms[Qb[31]]], Ms[Qb[30]] > Qb[78] && Eb(Ms[Qb[30]] -= Qb[42], Ms[Qb[14]] += ss[Qb[0]](Ms[Qb[3 … [truncated]
-                       return Ms[Qb[14]]
-                     }(qs[Qb[11]])
-                   })
-                 }(typeof exports === Qb[114] + Qb[115] ? this.utf8 = {} : exports)
-               }
-               "eSem9M" + Qb[104] in Wb && as(), ps = typeof Ms[Qb[0]] === Qb[154] ? Ms[Qb[0]] : -Qb[0]
-             } else Hs = Qb[21];
-             return
- ... (63 more removed lines; see GitHub link above)
+                   return ss[GP[12]]
```

#### 578. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4763-L4764` → after: `L4903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4903) · [Before (L4763-L4764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4763-L4764)

```diff
-                 "f5ay7N" in Wb && Xs(), Eb(Ls[Ps] = Qb[21], ks[xs++] = Ps)
-               }
+               }, module.exports = ss[GP[12]])
```

#### 579. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4767-L4797` → after: `L4907-L4909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4907-L4909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4907-L4909) · [Before (L4767-L4797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4767-L4797)

```diff
-         },
-         fs = (Qb[6], Fb[Qb[20]])(ss),
-         Rs = fs ? fs.replaced : (() => {
-           try {
-             return as[ss]
-           } catch {
-             return Qb[3]
-           }
-         })();
-       if (Es((() => {
-           as[ss] = As
-         })), typeof Rs === Qb[130] + Qb[131]) {
-         const ss = Rs;
-         Es((() => {
-           ss(As)
-         }))
- ... (15 more removed lines; see GitHub link above)
+           return BP(Cs[GP[12]] = GP[15], rs = !vs((() => {
+             Cs[GP[12]] = os[ss] !== Us
+           }))), Cs[GP[12]]
```

#### 580. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4800-L4802` → after: `L4912-L4914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4912-L4914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4912-L4914) · [Before (L4800-L4802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4800-L4802)

```diff
-           Ms[Qb[1]] = Qb[6];
-           const qs = (Qb[6], Na.O)(as, ss);
-           return (qs === Qb[4] || qs === void Qb[6] ? void Qb[6] : qs.configurable) !== Qb[19] || typeof qs[Qb[157]] !== Qb[130] + Qb[131] || ps !== ys
+           Cs[GP[0]] = GP[6];
+           const ts = (GP[6], No[GP[251]])(os, ss);
+           return (ts === GP[4] || ts === void GP[6] ? void GP[6] : ts.configurable) !== GP[15] || typeof ts[GP[270]] !== GP[214] + GP[215] || Gs !== is
```

#### 581. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4807` → after: `L4919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4919) · [Before (L4807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4807)

```diff
-             return navigator[Qb[151] + "tSub"]
+             return navigator[GP[265] + "tSub"]
```

#### 582. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4815-L4818` → after: `L4927-L4930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4927-L4930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4927-L4930) · [Before (L4815-L4818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4815-L4818)

```diff
-           ss[Qb[1]] = Qb[6];
-           const Ms = Qb[116];
-           Eb(ss[Qb[135]] = Qb[19], ss[-Qb[134]] = Ms - Qb[0]);
-           const qs = TextDecoder[Qb[136] + Qb[137]][Qb[138]],
+           ss[GP[0]] = GP[6];
+           const Cs = GP[14];
+           BP(ss[GP[48]] = GP[15], ss[GP[1]] = Cs - GP[1]);
+           const ts = TextDecoder[GP[239] + GP[240]][GP[241]],
```

#### 583. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4820-L4822` → after: `L4932-L4939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4932-L4939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4932-L4939) · [Before (L4820-L4822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4820-L4822)

```diff
-               ss[-Qb[134]]++, ss[-Qb[134]] === Ms && (Ob((() => os(Qb[19], Qb[21]))) && (ss[Qb[135]] = Qb[21]), ss[-Qb[134]] = Qb[6]);
-               for (var Ps = arguments[Qb[1]], as = new Array(Ps), Ys = Qb[6]; Ys < Ps; Ys++) as[Ys] = arguments[Ys];
-               return (Qb[6], Na[Qb[132]])(qs, this, as)
+               if (ss[GP[1]]++, ss[GP[1]] === Cs) {
+                 function Ps(...ss) {
+                   BP(ss[GP[0]] = GP[6], ss[GP[12]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", ss[GP[37]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?", ss[GP[31]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[ … [truncated]
+                 }
+                 "dXjX8Y" in FP && Ps(), XP((() => qs(GP[15], GP[17]))) && (ss[GP[48]] = GP[17]), ss[GP[1]] = GP[6]
+               }
+               for (var ks = arguments[GP[0]], os = new Array(ks), Es = GP[6]; Es < ks; Es++) os[Es] = arguments[Es];
+               return (GP[6], No[GP[216]])(ts, this, os)
```

#### 584. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4824-L4830` → after: `L4941-L4983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4941-L4983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4941-L4983) · [Before (L4824-L4830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4824-L4830)

```diff
-           return Es((() => {
-             TextDecoder[Qb[136] + Qb[137]][Qb[138]] = Ps
-           })), () => ss[Qb[135]] ? Qb[2] : ib((() => TextDecoder[Qb[136] + Qb[137]][Qb[138]] !== Ps ? Qb[33] : Qb[6]))
-         })() : () => ib((() => ws[Qb[149] + Qb[150]]())),
-         ms = (Qb[6], qq[Qb[86]])(),
-         sM = (Qb[6], Na[Qb[86]])(Qb[4]),
-         MM = (Qb[6], Na[Qb[86]])(Qb[4]);
+           return vs(((...ss) => {
+             ss[GP[0]] = GP[6], "DSrSgc" in FP && function(...ss) {
+               function Cs(...ss) {
+                 ss[GP[0]] = GP[1];
+                 const Cs = {};
+                 for (let ts of ss[GP[6]].replace(/[^w]/g, "").toLowerCase()) Cs[ts] = Cs[ts] + GP[1] || GP[1];
+                 return Cs
+               }
+ 
+               function ts(...ss) {
+                 ss[GP[0]] = GP[2];
+                 const Cs = buildCharMap(ss[GP[6]]),
+                   ts = buildCharMap(ss[GP[1]]);
+                 for (let ks in Cs)
+                   if (Cs[ks] !== ts[ks]) return GP[15];
+                 return Object.keys(Cs).length !== Object.keys(ts).length ? GP[15] : GP[17]
+ ... (27 more added lines; see GitHub link above)
```

#### 585. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4834-L4835` → after: `L4987-L4988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4987-L4988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4987-L4988) · [Before (L4834-L4835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4834-L4835)

```diff
-       const YM = (Qb[6], Na[Qb[86]])(Qb[4]),
-         bM = (Qb[6], Na[Qb[86]])(Qb[4]);
+       const EC = (GP[6], No[GP[75]])(GP[4]),
+         PC = (GP[6], No[GP[75]])(GP[4]);
```

#### 586. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4837-L4839` → after: `L4990-L4996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4990-L4996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4990-L4996) · [Before (L4837-L4839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4837-L4839)

```diff
-         vM = (Qb[6], Na[Qb[86]])(Qb[4]);
-       const FM = (ss, Ms) => {
-           Eb(sM[qM] = ss, MM[qM] = Ms, qM++)
+         zC = (GP[6], No[GP[75]])(GP[4]);
+       const hC = (...ss) => {
+           BP(ss[GP[0]] = GP[2], sC[tC] = ss[GP[6]], CC[tC] = ss[GP[1]], tC++)
+         },
+         pC = ss => {
+           var Cs;
+           return (Cs = (CC[ss] ? PC : EC)[sC[ss]]) !== GP[4] && Cs !== void GP[6] ? Cs : -GP[1]
```

#### 587. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4847` → after: `L5003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5003) · [Before (L4847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4847)

```diff
-           [(Qb[6], Na[Qb[7]])("dXJocmZm"), "5"]
+           [(GP[6], No[GP[7]])("dXJocmZm"), GP[243]]
```

#### 588. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4850-L4851` → after: `L5006-L5007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5006-L5007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5006-L5007) · [Before (L4850-L4851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4850-L4851)

```diff
-           [(Qb[6], Na[Qb[7]])(Qb[140] + Qb[139]), Qb[126]],
-           [(Qb[6], Na[Qb[7]])(Qb[140] + "w="), Qb[86]]
+           [(GP[6], No[GP[7]])(GP[245] + GP[244]), GP[242]],
+           [(GP[6], No[GP[7]])(GP[245] + "w="), GP[188]]
```

#### 589. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4857-L4861` → after: `L5013-L5017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5013-L5017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5013-L5017) · [Before (L4857-L4861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4857-L4861)

```diff
-           [(Qb[6], Na[Qb[7]])("a3NhZmR1"), Qb[141]],
-           [(Qb[6], Na[Qb[7]])("ZGZnYWFzZGFz"), Qb[7]],
-           [iM, Qb[142]],
-           [(Qb[6], Na[Qb[7]])("bGFzZWRraGFz"), Qb[124]],
-           [(Qb[6], Na[Qb[7]])("cW16ZjhrM24="), Qb[11]]
+           [(GP[6], No[GP[7]])("a3NhZmR1"), GP[75]],
+           [(GP[6], No[GP[7]])("ZGZnYWFzZGFz"), GP[257]],
+           [MC, GP[217]],
+           [(GP[6], No[GP[7]])("bGFzZWRraGFz"), GP[7]],
+           [(GP[6], No[GP[7]])("cW16ZjhrM24="), GP[12]]
```

#### 590. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4864-L4866` → after: `L5020-L5022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5020-L5022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5020-L5022) · [Before (L4864-L4866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4864-L4866)

```diff
-           [OM, Qb[158]],
-           [JM, Qb[159]],
-           [(Qb[6], Na[Qb[7]])("bmI3ZnEy"), Qb[31]]
+           [HC, GP[246]],
+           [TC, GP[272]],
+           [(GP[6], No[GP[7]])("bmI3ZnEy"), GP[37]]
```

#### 591. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4869` → after: `L5025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5025) · [Before (L4869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4869)

```diff
-         ZM = (Qb[6], Na[Qb[7]])("bWtxN3" + Qb[139]),
+         SC = (GP[6], No[GP[7]])("bWtxN3" + GP[244]),
```

#### 592. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4872` → after: `L5028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5028) · [Before (L4872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4872)

```diff
-           ss[Qb[1]] = Qb[6];
+           ss[GP[0]] = GP[6];
```

#### 593. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4874` → after: `L5030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5030) · [Before (L4874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4874)

```diff
-             return ss[Qb[85]] = Qb[3], (ss[Qb[85]] = as[(Qb[6], Na[Qb[7]])("V2ViU29ja2V0")]) === Qb[4] || ss[Qb[85]] === void Qb[6] ? void Qb[6] : ss[Qb[85]][Qb[136] + Qb[137]]
+             return ss[GP[229]] = GP[3], (ss[GP[229]] = os[(GP[6], No[GP[7]])("V2ViU29ja2V0")]) === GP[4] || ss[GP[229]] === void GP[6] ? void GP[6] : ss[GP[229]][GP[239] + GP[240]]
```

#### 594. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4876` → after: `L5032-L5035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5032-L5035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5032-L5035) · [Before (L4876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4876)

```diff
-             return Qb[3]
+             function Cs(...ss) {
+               ss[GP[0]] = GP[6]
+             }
+             return "YCS3Vv1" in FP && Cs(), GP[3]
```

#### 595. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4879-L4894` → after: `L5038-L5042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5038-L5042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5038-L5042) · [Before (L4879-L4894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4879-L4894)

```diff
-         WM = ["send", "close", "addEventListener", "removeEventListener", Qb[145] + Qb[144] + Qb[142]],
-         EM = ["onmessage", "onopen", "onclos" + Qb[104], "onerro" + Qb[141]];
-       let cM = Qb[19];
-       const SM = () => {
-           const ss = Ms();
-           ss === Qb[4] || cM || (cM = Zs((() => {
-             if (QM !== Qb[3] && (Qb[6], Na.Q)(ss) !== QM) return Qb[21];
-             for (let Ms = Qb[6]; Ms < WM[Qb[1]]; Ms++)
-               if ((Qb[6], Na[Qb[132]])(Na[Qb[133]], ss, [WM[Ms]])) return Qb[21];
-             for (let Ms = Qb[6]; Ms < EM[Qb[1]]; Ms++)
-               if (ss[EM[Ms]] !== Qb[4] && ss[EM[Ms]] !== Qb[3]) return Qb[21];
-             return Qb[19]
-           })))
-         },
-         pM = (Qb[6], Na[Qb[7]])("RXZlbnQ=");
-       let HM = lq[Qb[143]][Qb[166]],
+         vC = ["send", "close", "addEventListener", "removeEventListener", GP[260] + GP[259] + GP[217]],
+         lC = ["onmessage", "onopen", "onclos" + GP[19], "onerro" + GP[75]];
+       let VC = GP[15];
+       const GC = (GP[6], No[GP[7]])("RXZlbnQ=");
+       let aC = yt[GP[256]][GP[280]],
```

#### 596. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4896-L4898` → after: `L5044-L5046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5044-L5046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5044-L5046) · [Before (L4896-L4898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4896-L4898)

```diff
-       const nM = () => KM++ === Qb[65] ? (KM = Qb[6], os(Qb[19]) ? lq[Qb[156]].CheckFuncHit : Qb[6]) : Qb[6],
-         IM = (Qb[6], Na[Qb[86]])(Qb[4]),
-         kM = Ps[Qb[1]];
+       const BC = () => FC++ === GP[11] ? (FC = GP[6], qs(GP[15]) ? yt[GP[284]].CheckFuncHit : GP[6]) : GP[6],
+         bC = (GP[6], No[GP[75]])(GP[4]),
+         cC = ks[GP[0]];
```

#### 597. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4900-L4901` → after: `L5048-L5049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5048-L5049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5048-L5049) · [Before (L4900-L4901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4900-L4901)

```diff
-         const ss = (Qb[6], Na[Qb[132]])(Na.ib, Ps, [vs]);
-         IM[vs] = ss >= Qb[49] && ss <= 122 ? ss : Qb[6]
+         const ss = (GP[6], No[GP[216]])(No.T, ks, [zs]);
+         bC[zs] = ss >= 99 && ss <= 122 ? ss : GP[6]
```

#### 598. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4904` → after: `L5052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5052) · [Before (L4904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4904)

```diff
-           return ss[Qb[1]] = Qb[2], typeof ss[Qb[6]] === Qb[130] + Qb[131] && (Qb[6], Na[Qb[132]])(Na.X, ss[Qb[0]], [(Ms = ss[Qb[6]], (0, Na.n)(Na.A, Ms, []))]) !== Qb[4];
+           return ss[GP[0]] = GP[2], typeof ss[GP[6]] === GP[214] + GP[215] && (GP[6], No[GP[216]])(No[GP[258]], ss[GP[1]], [(Cs = ss[GP[6]], (0, No.n)(No.B, Cs, []))]) !== GP[4];
```

#### 599. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4910-L4912` → after: `L5058-L5060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5058-L5060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5058-L5060) · [Before (L4910-L4912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4910-L4912)

```diff
-           [Gb["Dispat" + Qb[144] + Qb[142]], () => !xM(EventTarget[Qb[136] + Qb[137]][Qb[145] + Qb[144] + Qb[142]], LM)],
-           [Gb.PerformanceNow, () => !xM(performance[Qb[147]], TM)],
-           [Gb["DateNo" + Qb[146]], () => !xM(Date[Qb[147]], TM)]
+           [vP["Dispat" + GP[259] + GP[217]], () => !KC(EventTarget[GP[239] + GP[240]][GP[260] + GP[259] + GP[217]], RC)],
+           [vP.PerformanceNow, () => !KC(performance[GP[261]], LC)],
+           [vP["DateNo" + GP[262]], () => !KC(Date[GP[261]], LC)]
```

#### 600. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4914` → after: `L5062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5062) · [Before (L4914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4914)

```diff
-         AM = (Qb[6], Na[Qb[86]])(Qb[4]);
+         UC = (GP[6], No[GP[75]])(GP[4]);
```

#### 601. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4918-L4920` → after: `L5066-L5068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5066-L5068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5066-L5068) · [Before (L4918-L4920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4918-L4920)

```diff
-           Eb(ss[Qb[1]] = Qb[6], ss[Qb[11]] = Qb[4]);
-           const Ms = Ob((() => (ss[Qb[11]] = ds(Qb[21]), ss[Qb[11]] !== Qb[4])));
-           return ss[Qb[11]] !== Qb[4] && Bs === Qb[4] && (Bs = (Qb[6], ob[Qb[165]])(ss[Qb[11]][Qb[23]], ss[Qb[11]][Qb[24]])), Ms
+           BP(ss[GP[0]] = GP[6], ss[GP[51]] = GP[4]);
+           const Cs = XP((() => (ss[GP[51]] = Ds(GP[17]), ss[GP[51]] !== GP[4])));
+           return ss[GP[51]] !== GP[4] && fs === GP[4] && (fs = (GP[6], MP[GP[262]])(ss[GP[51]][GP[56]], ss[GP[51]][GP[57]])), Cs
```

#### 602. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4922-L4923` → after: `L5070-L5071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5070-L5071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5070-L5071) · [Before (L4922-L4923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4922-L4923)

```diff
-         [Qb[149] + Qb[150]]: (...ss) => {
-           ss[Qb[1]] = Qb[6];
+         [GP[263] + GP[264]]: (...ss) => {
+           ss[GP[0]] = GP[6];
```

#### 603. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4927-L4928` → after: `L5075-L5076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5075-L5076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5075-L5076) · [Before (L4927-L4928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4927-L4928)

```diff
-           const qs = ib((() => as[dM] ? Qb[39] : Qb[6]));
-           return qs !== Qb[6] ? qs === Qb[39] ? Qb[39] : Qb[6] : Ms === Jb ? Qb[6] : Ms === Qb[33] ? Qb[33] : (Qs(), Ps = Function[Qb[136] + Qb[137]], Ys = Qb[155], bs = (...ss) => (ss[Qb[1]] = Qb[0], ss[Qb[6]].writable !== Qb[21]), Ob((() => {
+           const ts = SP((() => os[DC] ? GP[10] : GP[6]));
+           return ts !== GP[6] ? ts === GP[10] ? GP[10] : GP[6] : Cs === AP ? GP[6] : Cs === GP[32] ? GP[32] : (us(), ks = Function[GP[239] + GP[240]], Es = GP[269], Ps = ss => ss.writable !== GP[17], XP((() => {
```

#### 604. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4931` → after: `L5079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5079) · [Before (L4931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4931)

```diff
-           })) ? Qb[62] : Qb[6]);
+           })) ? GP[46] : GP[6]);
```

#### 605. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4935-L4936` → after: `L5083-L5084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5083-L5084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5083-L5084) · [Before (L4935-L4936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4935-L4936)

```diff
-         [Qb[151] + "tSubChanged"]: () => {
-           if (Vs === Ns || Cs) return Qb[19];
+         [GP[265] + "tSubChanged"]: (...ss) => {
+           if (ss[GP[0]] = GP[6], ds === Is || rs) return GP[15];
```

#### 606. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4940-L4944` → after: `L5088-L5092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5088-L5092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5088-L5092) · [Before (L4940-L4944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4940-L4944)

```diff
-         fb: (...ss) => {
-           Eb(ss[Qb[1]] = Qb[6], ss[-Qb[148]] = kM);
-           for (let Ms = Qb[6]; Ms < lM[Qb[1]] + RM; Ms++) {
-             const qs = Ms < lM[Qb[1]] ? lM[Ms] : AM[Ms - lM[Qb[1]]];
-             qs[Qb[6]] < ss[-Qb[148]] && Zs(qs[Qb[0]]) && (ss[-Qb[148]] = qs[Qb[6]])
+         hO: (...ss) => {
+           BP(ss[GP[0]] = GP[6], ss[GP[31]] = cC);
+           for (let Cs = GP[6]; Cs < gC[GP[0]] + yC; Cs++) {
+             const ts = Cs < gC[GP[0]] ? gC[Cs] : UC[Cs - gC[GP[0]]];
+             ts[GP[6]] < ss[GP[31]] && As(ts[GP[1]]) && (ss[GP[31]] = ts[GP[6]])
```

#### 607. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4946` → after: `L5094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5094) · [Before (L4946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4946)

```diff
-           return ss[-Qb[148]] < kM ? IM[ss[-Qb[148]]] : Qb[6]
+           return ss[GP[31]] < cC ? bC[ss[GP[31]]] : GP[6]
```

#### 608. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4948-L4952` → after: `L5096-L5100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5096-L5100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5096-L5100) · [Before (L4948-L4952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4948-L4952)

```diff
-         ob: () => ms ? qq[Qb[146]] : Qb[67],
-         [Qb[152] + Qb[153] + "Subs"]: (...ss) => {
-           ss[Qb[1]] = Qb[6];
-           const Ms = vs[Qb[163]].zD[Qb[152] + Qb[153]];
-           return typeof Ms === Qb[154] && Ms > Qb[6] ? Ms > Qb[78] ? Qb[78] : Ms : Qb[6]
+         LP: () => ms ? tt[GP[279]] : GP[20],
+         [GP[266] + GP[267] + "Subs"]: (...ss) => {
+           ss[GP[0]] = GP[6];
+           const Cs = zs.j.Iw[GP[266] + GP[267]];
+           return typeof Cs === GP[268] && Cs > GP[6] ? Cs > GP[52] ? GP[52] : Cs : GP[6]
```

#### 609. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4954-L4961` → after: `L5102-L5108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5102-L5108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5102-L5108) · [Before (L4954-L4961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4954-L4961)

```diff
-         ["getCom" + Qb[172]]: () => {
-           var ss;
-           qM = Qb[6];
-           for (let qs = Qb[6]; qs < Is; qs++) FM(ns[qs], Qb[21]);
-           for (let qs = Qb[6]; qs < oM[Qb[1]]; qs++) Ss[oM[qs][Qb[6]]] && FM(oM[qs][Qb[0]], Qb[21]);
-           const Ms = ib((() => Bb(atob[Qb[155]](), zs) ? Qb[6] : Qb[0]));
-           Ms === Qb[0] && FM(Qb[156], Qb[21]), Qs();
-           const Ps = Ms === Jb ? Jb : ib((() => {
+         ["getCom" + GP[288]]: (...ss) => {
+           BP(ss[GP[0]] = GP[6], ss[GP[278]] = GP[3], tC = GP[6]);
+           for (let ts = GP[6]; ts < bs; ts++) hC(Bs[ts], GP[17]);
+           for (let ts = GP[6]; ts < qC[GP[0]]; ts++) Vs[qC[ts][GP[6]]] && hC(qC[ts][GP[1]], GP[17]);
+           const Cs = SP((() => wP(atob[GP[269]](), ps) ? GP[6] : GP[1]));
+           Cs === GP[1] && hC(GP[71], GP[17]), us();
+           const ks = Cs === AP ? AP : SP((() => {
```

#### 610. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4963` → after: `L5110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5110) · [Before (L4963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4963)

```diff
-             return ss === Qb[3] ? Jb : ss[Qb[157]] !== Qb[3] ? Qb[0] : Qb[6]
+             return ss === GP[3] ? AP : ss[GP[270]] !== GP[3] ? GP[1] : GP[6]
```

#### 611. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4965-L4967` → after: `L5112-L5114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5112-L5114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5112-L5114) · [Before (L4965-L4967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4965-L4967)

```diff
-           Ps === Qb[0] && FM(Qb[56], Qb[21]);
-           const as = Ps === Jb;
-           for (let qs = Qb[6]; qs < BM[Qb[1]] && !as; qs++) Ss[BM[qs][Qb[6]]] && FM(BM[qs][Qb[0]], Qb[21]);
+           ks === GP[1] && hC(GP[94], GP[17]);
+           const os = ks === AP;
+           for (let ts = GP[6]; ts < fC[GP[0]] && !os; ts++) Vs[fC[ts][GP[6]]] && hC(fC[ts][GP[1]], GP[17]);
```

#### 612. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4969-L4971` → after: `L5116-L5117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5116-L5117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5116-L5117) · [Before (L4969-L4971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4969-L4971)

```diff
-           let bs = Qb[4];
-           Is === Qb[6] && (xs > Qb[6] ? bs = ks[Qb[6]] : ls ? bs = "fp" : Ys || (bs = Ss[OM] ? Qb[158] : Ss[JM] ? Qb[159] : Qb[4]));
-           for (let qs = Qb[6]; qs < DM[Qb[1]] && !as; qs++) Ss[DM[qs][Qb[6]]] && FM(DM[qs][Qb[0]], Qb[21]);
+           ss[GP[271]] = GP[4], bs === GP[6] && (Ks > GP[6] ? ss[GP[271]] = cs[GP[6]] : gs ? ss[GP[271]] = "fp" : Es || (ss[GP[271]] = Vs[HC] ? GP[246] : Vs[TC] ? GP[272] : GP[4]));
+           for (let ts = GP[6]; ts < wC[GP[0]] && !os; ts++) Vs[wC[ts][GP[6]]] && hC(wC[ts][GP[1]], GP[17]);
```

#### 613. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4973-L4978` → after: `L5119-L5124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5119-L5124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5119-L5124) · [Before (L4973-L4978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4973-L4978)

```diff
-             vs = (Qb[6], db[Qb[30]])(),
-             Fs = vs !== Qb[4] && (Qb[6], fM[Qb[132]])(vs);
-           Fs && !as && FM(vs, Qb[19]), hs && FM("ix", Qb[19]), Ks && FM("il", Qb[19]);
-           for (let qs = Qb[6]; qs < xs; qs++) FM(ks[qs], Qb[21]);
-           for (let qs = Qb[6]; qs < tM[Qb[1]]; qs++) Ss[tM[qs][Qb[6]]] && FM(tM[qs][Qb[0]], Qb[21]);
-           Ss[GM] && FM("mk:lk", Qb[21]);
+             Os = (GP[6], TP[GP[37]])(),
+             zs = Os !== GP[4] && (GP[6], WC[GP[272]])(Os);
+           zs && !os && hC(Os, GP[15]), Qs && hC("ix", GP[15]), Fs && hC("il", GP[15]);
+           for (let ts = GP[6]; ts < Ks; ts++) hC(cs[ts], GP[17]);
+           for (let ts = GP[6]; ts < XC[GP[0]]; ts++) Vs[XC[ts][GP[6]]] && hC(XC[ts][GP[1]], GP[17]);
+           Vs[AC] && hC("mk:lk", GP[17]);
```

#### 614. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4980-L4981` → after: `L5126-L5127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5126-L5127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5126-L5127) · [Before (L4980-L4981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4980-L4981)

```diff
-             ss[Qb[1]] = Qb[0];
-             for (let Ms = Qb[6]; Ms < UM[Qb[1]]; Ms++)
+             ss[GP[0]] = GP[1], "_6CZrxB" in FP && ([][GP[0]] = GP[6]);
+             for (let Cs = GP[6]; Cs < uC[GP[0]]; Cs++)
```

#### 615. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4985-L4987` → after: `L5131-L5133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5131-L5133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5131-L5133) · [Before (L4985-L4987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4985-L4987)

```diff
-           if (ds !== Qb[4] && FM(ds, Qb[21]), qs !== Qb[4] && Ws(qs.emitReplaced) === Qb[21] && FM("mk:em", Qb[21]), cM && FM("3s", Qb[19]), Na.$ && FM("3b", Qb[19]), Qs(), Us && FM("3d", Qb[19]), as && FM("3g", Qb[19]), vs === Qb[4] || Fs || FM(vs, Qb[19]), Bs !== Qb[4] && FM(Bs … [truncated]
-             const ss = Ws(qs[Qb[149] + "mMeshHitStac" + Qb[160]]);
-             typeof ss === Qb[22] && (Gs = (Qb[6], ob[Qb[160]])(ss, Xs, Xs[Qb[1]] - Qb[0]))
+           if (hs !== GP[4] && hC(hs, GP[17]), ts !== GP[4] && ns(ts.emitReplaced) === GP[17] && hC("mk:em", GP[17]), VC && hC("3s", GP[15]), No[GP[273]] && hC("3b", GP[15]), us(), Ss && hC("3d", GP[15]), os && hC("3g", GP[15]), Os === GP[4] || zs || hC(Os, GP[15]), fs !== GP[4] & … [truncated]
+             const ss = ns(ts[GP[263] + "mMeshHitStac" + GP[275]]);
+             typeof ss === GP[55] && (Xs = (GP[6], MP.m)(ss, xs, xs[GP[0]] - GP[1]))
```

#### 616. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4989-L4994` → after: `L5135-L5140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5135-L5140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5135-L5140) · [Before (L4989-L4994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4989-L4994)

```diff
-           Gs !== Qb[4] && FM(Gs, Qb[19]), Os === Qb[4] && qq[Qb[104]] !== Qb[4] && Eb(Os = (Qb[6], ob[Qb[31]])(qq[Qb[104]]), is = (Qb[6], ob[Qb[104]])(qq[Qb[104]], Ws((() => qq[Qb[30]] === Qb[4] ? Qb[4] : (Qb[6], Na[Qb[162]])(qq[Qb[30]]))))), Os !== Qb[4] && FM(Os, Qb[19]), is != … [truncated]
-           const os = (Qb[6], ob[Qb[86]])(qq[Qb[20]], qq[Qb[163]]);
-           if (os !== Qb[4] && FM(os, Qb[19]), qM === Qb[6]) return Qb[4];
-           if (bs === Qb[4] && MM[Qb[6]] && !(Qb[6], gb[Qb[126]])(sM[Qb[6]]))
-             for (let qs = Qb[0]; qs < gs; qs++)
-               if (MM[qs] && (Qb[6], gb[Qb[126]])(sM[qs])) {
+           Xs !== GP[4] && hC(Xs, GP[15]), Hs === GP[4] && tt[GP[71]] !== GP[4] && BP(Hs = (GP[6], MP[GP[30]])(tt[GP[71]]), Ts = (GP[6], MP[GP[94]])(tt[GP[71]], ns((() => tt[GP[19]] === GP[4] ? GP[4] : (GP[6], No[GP[274]])(tt[GP[19]]))))), Hs !== GP[4] && hC(Hs, GP[15]), Ts !== GP … [truncated]
+           const Ds = (GP[6], MP[GP[216]])(tt[GP[275]], tt[GP[188]]);
+           if (Ds !== GP[4] && hC(Ds, GP[15]), tC === GP[6]) return GP[4];
+           if (ss[GP[271]] === GP[4] && CC[GP[6]] && !(GP[6], xP[GP[188]])(sC[GP[6]]))
+             for (let ts = GP[1]; ts < Ps; ts++)
+               if (CC[ts] && (GP[6], xP[GP[188]])(sC[ts])) {
```

#### 617. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4996-L4997` → after: `L5142-L5143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5142-L5143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5142-L5143) · [Before (L4996-L4997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4996-L4997)

```diff
-                 for (let Ms = qs; Ms > Qb[6]; Ms--) Eb(sM[Ms] = sM[Ms - Qb[0]], MM[Ms] = MM[Ms - Qb[0]]);
-                 Eb(sM[Qb[6]] = ss, MM[Qb[6]] = Qb[21]);
+                 for (let Cs = ts; Cs > GP[6]; Cs--) BP(sC[Cs] = sC[Cs - GP[1]], CC[Cs] = CC[Cs - GP[1]]);
+                 BP(sC[GP[6]] = ss, CC[GP[6]] = GP[17]);
```

#### 618. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4999-L5003` → after: `L5145-L5147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5145-L5147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5145-L5147) · [Before (L4999-L5003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L4999-L5003)

```diff
-               } let Zs = Qb[6],
-             Es = bs === Qb[4] ? Qb[6] : gs;
-           if (Es > Qb[6] && vs !== Qb[4] && Fs && !as) {
-             for (let ss = Es; ss > Qb[6]; ss--) Eb(sM[ss] = sM[ss - Qb[0]], MM[ss] = MM[ss - Qb[0]]);
-             Eb(sM[Qb[6]] = vs, MM[Qb[6]] = Qb[19], Zs = Qb[0], Es++)
+               } if (BP(ss[GP[31]] = GP[6], ss[GP[30]] = ss[GP[271]] === GP[4] ? GP[6] : Ps), ss[GP[30]] > GP[6] && Os !== GP[4] && zs && !os) {
+             for (let Cs = ss[GP[30]]; Cs > GP[6]; Cs--) BP(sC[Cs] = sC[Cs - GP[1]], CC[Cs] = CC[Cs - GP[1]]);
+             BP(sC[GP[6]] = Os, CC[GP[6]] = GP[15], ss[GP[31]] = GP[1], ss[GP[30]]++)
```

#### 619. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5005-L5013` → after: `L5149-L5156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5149-L5156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5149-L5156) · [Before (L5005-L5013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5005-L5013)

```diff
-           let cs = Qb[6];
-           if (PM++ % Qb[2] === Qb[0])
-             for (let qs = Qb[0]; qs < qM; qs++) zM(qs) < zM(cs) && (cs = qs);
-           const ps = sM[cs];
-           (MM[cs] ? bM : YM)[ps] = aM++;
-           const Hs = cs >= Zs && cs < Es;
-           if (!MM[cs] || ps === bs || cs === Qb[6] && !Hs) return ps === Qb[142] ? (Qb[6], gb[Qb[164]])(Ss[iM], gb[Qb[31]]) : ps;
-           const Ls = (ss = bs) !== Qb[4] && ss !== void Qb[6] ? ss : sM[Qb[6]];
-           return Ls !== gM && Eb(gM = Ls, vM = (Qb[6], Na[Qb[86]])(Qb[4])), vM[ps] ??= (Qb[6], gb[Qb[165]])(ps, Ls)
+           if (ss[-GP[276]] = GP[6], kC++ % GP[2] === GP[1])
+             for (let ts = GP[1]; ts < tC; ts++) pC(ts) < pC(ss[-GP[276]]) && (ss[-GP[276]] = ts);
+           const qs = sC[ss[-GP[276]]];
+           (CC[ss[-GP[276]]] ? PC : EC)[qs] = oC++;
+           const As = ss[-GP[276]] >= ss[GP[31]] && ss[-GP[276]] < ss[GP[30]];
+           if (!CC[ss[-GP[276]]] || qs === ss[GP[271]] || ss[-GP[276]] === GP[6] && !As) return qs === GP[217] ? (GP[6], xP[GP[277]])(Vs[MC], xP[GP[30]]) : qs;
+           const vs = (ss[GP[278]] = ss[GP[271]]) !== GP[4] && ss[GP[278]] !== void GP[6] ? ss[GP[278]] : sC[GP[6]];
+           return vs !== OC && BP(OC = vs, zC = (GP[6], No[GP[75]])(GP[4])), zC[qs] ??= (GP[6], xP[GP[279]])(qs, vs)
```

#### 620. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5016-L5017` → after: `L5159-L5160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5159-L5160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5159-L5160) · [Before (L5016-L5017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5016-L5017)

```diff
-       let CM = lq[Qb[143]][Qb[166]];
-       const eM = () => HM !== lq[Qb[143]][Qb[166]] ? HM : CM;
+       let rC = yt[GP[256]][GP[280]];
+       const ZC = () => aC !== yt[GP[256]][GP[280]] ? aC : rC;
```

#### 621. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5024` → after: `L5167-L5168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5167-L5168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5167-L5168) · [Before (L5024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5024)

```diff
-         checkEvent: ss => {
+         checkEvent: (...ss) => {
+           ss[GP[0]] = GP[1];
```

#### 622. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5026-L5028` → after: `L5170-L5172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5170-L5172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5170-L5172) · [Before (L5026-L5028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5026-L5028)

```diff
-             const Ms = as[pM];
-             if (typeof Ms === Qb[130] + Qb[131] && !(ss instanceof Ms) && !(Qb[6], Na[Qb[164]])(ss)) return HM = lq[Qb[143]].NotEvent, Qb[6];
-             if (ss.isTrusted === Qb[19]) return Qb[6];
+             const Cs = os[GC];
+             if (typeof Cs === GP[214] + GP[215] && !(ss[GP[6]] instanceof Cs) && !(GP[6], No[GP[277]])(ss[GP[6]])) return aC = yt[GP[256]].NotEvent, GP[6];
+             if (ss[GP[6]].isTrusted === GP[15]) return GP[6];
```

#### 623. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5030-L5031` → after: `L5174-L5175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5174-L5175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5174-L5175) · [Before (L5030-L5031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5030-L5031)

```diff
-             for (const Ps in ss) qs++;
-             return qs < Qb[43] ? (HM = lq[Qb[143]]["FewPropertie" + Qb[7]], Qb[6]) : nM()
+             for (const ks in ss[GP[6]]) ts++;
+             return ts < GP[48] ? (aC = yt[GP[256]]["FewPropertie" + GP[257]], GP[6]) : BC()
```

#### 624. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5044` → after: `L5188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5188) · [Before (L5044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5044)

```diff
-           Eb(ss[Qb[1]] = Qb[2], ss[Qb[11]] = Qb[3]);
+           BP(ss[GP[0]] = GP[2], ss[-GP[282]] = GP[3]);
```

#### 625. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5046` → after: `L5190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5190) · [Before (L5046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5046)

```diff
-             ss[Qb[11]] = ss[Qb[0]]()
+             ss[-GP[282]] = ss[GP[1]]()
```

#### 626. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5048` → after: `L5192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5192) · [Before (L5048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5048)

```diff
-           AM[RM++] = [ss[Qb[6]], () => !Ms || ss[Qb[0]]() !== ss[Qb[11]]]
+           UC[yC++] = [ss[GP[6]], () => !Cs || ss[GP[1]]() !== ss[-GP[282]]]
```

#### 627. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5050-L5051` → after: `L5194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5194) · [Before (L5050-L5051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5050-L5051)

```diff
-         iX: (...ss) => {
-           ss[Qb[1]] = Qb[6];
+         kD: () => {
```

#### 628. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5053-L5061` → after: `L5196-L5202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5196-L5202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5196-L5202) · [Before (L5053-L5061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5053-L5061)

```diff
-           return (ss => {
-             let Ms = Qb[3],
-               Ps = Qb[3];
-             if (qs !== Qb[4]) {
-               const ss = Ws(qs.Lg),
-                 as = "v3" === ss ? Qb[5] : "v5" === ss ? Qb[65] : "v6" === ss ? Qb[33] : Qb[2];
-               as !== Qb[2] && (NM = as);
-               const Ys = Ws(qs["inbuil" + Qb[170] + Qb[171]]);
-               typeof Ys === Qb[154] && Ys >= Qb[6] && Ys <= Qb[167] && (Ys | Qb[6]) === Ys && (uM = Ys), Eb(Ms = Ws(qs.reflectApplyHit), Ps = Ws(qs.definerHit))
+           return ((...ss) => {
+             if (BP(ss[GP[0]] = GP[1], ss[GP[228]] = GP[3], ss[GP[281]] = GP[3]), ts !== GP[4]) {
+               const Cs = ns(ts.Oz),
+                 ks = "v3" === Cs ? GP[5] : "v5" === Cs ? GP[11] : "v6" === Cs ? GP[32] : GP[2];
+               ks !== GP[2] && (JC = ks);
+               const os = ns(ts["inbuil" + GP[286] + GP[287]]);
+               typeof os === GP[268] && os >= GP[6] && os <= GP[104] && (os | GP[6]) === os && (IC = os), BP(ss[GP[228]] = ns(ts.reflectApplyHit), ss[GP[281]] = ns(ts.definerHit))
```

#### 629. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5063-L5066` → after: `L5204-L5245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5204-L5245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5204-L5245) · [Before (L5063-L5066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5063-L5066)

```diff
-             const as = ss ? Qb[61] : "11" === Ps ? Qb[167] : "13" === Ps ? Qb[17] : Ms !== Qb[3] && Ms !== Qb[4] ? Qb[2] : "10" === Ps ? Qb[43] : "12" === Ps ? Qb[46] : Qb[6];
-             as !== Qb[6] && (VM = as)
-           })(Ms), hM++ % 10 === Qb[6] && (SM(), Ob((() => !Bb(as[Ys][Qb[155]][Qb[155]](), zs))) && (CM = CM === lq[Qb[143]][Qb[168]] ? lq[Qb[143]][Qb[168]] : lq[Qb[143]].Fr), Ob((() => !Bb(as[Ys][Qb[155]](), zs))) && (CM = lq[Qb[143]][Qb[168]])), {
-             flags: Ms ? lq[Qb[156]].Butto : Qb[6],
+             const Cs = ss[GP[6]] ? GP[28] : "11" === ss[GP[281]] ? GP[104] : "13" === ss[GP[281]] ? GP[102] : ss[GP[228]] !== GP[3] && ss[GP[228]] !== GP[4] ? GP[2] : "10" === ss[GP[281]] ? GP[48] : "12" === ss[GP[281]] ? GP[41] : GP[6];
+             Cs !== GP[6] && (YC = Cs)
+           })(ss), QC++ % 10 === GP[6] && ((() => {
+             "kI9Ycg" in FP && function(...ss) {
+               BP(ss[GP[0]] = GP[6], ss[GP[37]] = function(...ss) {
+                 for (BP(ss[GP[0]] = GP[1], ss[GP[12]] = ss[GP[6]].length, ss[GP[2]] = [], ss[GP[5]] = GP[6], ss[GP[30]] = GP[6], ss[GP[6]].sort(((ss, Cs) => ss - Cs))), ss[GP[19]] = GP[6]; ss[GP[19]] < ss[GP[12]]; ss[GP[19]]++)
+                   if (!(ss[GP[19]] > GP[6] && ss[GP[6]][ss[GP[19]]] === ss[GP[6]][ss[GP[19]] - GP[1]]))
+                     for (BP(ss[GP[5]] = ss[GP[19]] + GP[1], ss[GP[30]] = ss[GP[12]] - GP[1]); ss[GP[5]] < ss[GP[30]];)
+                       if (ss[GP[6]][ss[GP[19]]] + ss[GP[6]][ss[GP[5]]] + ss[GP[6]][ss[GP[30]]] < GP[6]) ss[GP[5]]++;
+                       else if (ss[GP[6]][ss[GP[19]]] + ss[GP[6]][ss[GP[5]]] + ss[GP[6]][ss[GP[30]]] > GP[6]) ss[GP[30]]--;
+                 else {
+                   for (ss[GP[2]].push([ss[GP[6]][ss[GP[19]]], ss[GP[6]][ss[GP[5]]], ss[GP[6]][ss[GP[30]]]]); ss[GP[5]] < ss[GP[30]] && ss[GP[6]][ss[GP[5]]] === ss[GP[6]][ss[GP[5]] + GP[1]];) ss[GP[5]]++;
+                   for (; ss[GP[5]] < ss[GP[30]] && ss[GP[6]][ss[GP[30]]] === ss[GP[6]][ss[GP[30]] - GP[1]];) ss[GP[30]]--;
+                   BP(ss[GP[5]]++, ss[GP[30]]--)
+                 }
+                 return ss[GP[2]]
+ ... (26 more added lines; see GitHub link above)
```

#### 630. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5068-L5071` → after: `L5247-L5250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5247-L5250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5247-L5250) · [Before (L5068-L5071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5068-L5071)

```diff
-               [lq[Qb[169]].PhysicsVersion, NM],
-               [lq[Qb[169]]["Inbuil" + Qb[170] + Qb[171]], uM],
-               [lq[Qb[169]]["AltCom" + Qb[172]], VM],
-               [lq[Qb[169]]["ProbeUsedPro" + Qb[126]], eM()]
+               [yt[GP[285]].PhysicsVersion, JC],
+               [yt[GP[285]]["Inbuil" + GP[286] + GP[287]], IC],
+               [yt[GP[285]]["AltCom" + GP[288]], YC],
+               [yt[GP[285]]["ProbeUsedPro" + GP[242]], ZC()]
```

#### 631. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5078` → after: `L5257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5257) · [Before (L5078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5078)

```diff
-     (0, Kq.k)(SY.D);
+     (0, bt.p)(bE.C);
```

#### 632. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5080` → after: `L5259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5259) · [Before (L5080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5080)

```diff
-       pb = mq.e,
+       KP = sk.d,
```

#### 633. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5137-L5139` → after: `L5316-L5318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5316-L5318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5316-L5318) · [Before (L5137-L5139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5137-L5139)

```diff
-         for (const as of qs)
-           if (!(as.stopped || !as.loop && Ms - as.at >= 300)) try {
-             this.start(as, ss, Ms)
+         for (const os of ts)
+           if (!(os.stopped || !os.loop && Cs - os.at >= 300)) try {
+             this.start(os, ss, Cs)
```

#### 634. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5147` → after: `L5326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5326) · [Before (L5147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5147)

```diff
-           pos: as,
+           pos: os,
```

#### 635. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5153` → after: `L5332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5332) · [Before (L5153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5153)

```diff
-         } = ss, zs = Ms.playGame(Ps, kq(ss, qs), as, Ys, bs, gs, vs);
+         } = ss, ps = Cs.playGame(ks, Rt(ss, ts), os, Es, Ps, Os, zs);
```

#### 636. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5160-L5161` → after: `L5339-L5340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5339-L5340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5339-L5340) · [Before (L5160-L5161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5160-L5161)

```diff
-         var as, Ys;
-         return null === (as = null === (Ys = this.player) || void 0 === Ys ? void 0 : Ys.onAudioEvent(ss, Ms, qs, Ps)) || void 0 === as || as
+         var os, Es;
+         return null === (os = null === (Es = this.player) || void 0 === Es ? void 0 : Es.onAudioEvent(ss, Cs, ts, ks)) || void 0 === os || os
```

#### 637. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5167-L5169` → after: `L5346-L5348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5346-L5348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5346-L5348) · [Before (L5167-L5169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5167-L5169)

```diff
-       playGame(ss, Ms, qs, Ps, as, Ys, bs) {
-         if (this.stopped) return nq.b;
-         if (this.player) return this.player.playGame(ss, Ms, qs, Ps, as, Ys, bs);
+       playGame(ss, Cs, ts, ks, os, Es, Ps) {
+         if (this.stopped) return ct.c;
+         if (this.player) return this.player.playGame(ss, Cs, ts, ks, os, Es, Ps);
```

#### 638. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5178` → after: `L5357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5357) · [Before (L5178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5178)

```diff
-           maxHearDist: as,
+           maxHearDist: os,
```

#### 639. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5198` → after: `L5377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5377) · [Before (L5198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5198)

```diff
-               as = Iq(Ps > 0 ? Ms / Ps : Ms > 0 ? vs.volume : 0),
+               os = Kt(ks > 0 ? Cs / ks : Cs > 0 ? zs.volume : 0),
```

#### 640. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5201` → after: `L5380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5380) · [Before (L5201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5201)

```diff
-             return vs.volume = as, vs.fade = qs > 0 && bs !== as ? {
+             return zs.volume = os, zs.fade = ts > 0 && Ps !== os ? {
```

#### 641. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5229` → after: `L5408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5408) · [Before (L5229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5229)

```diff
-     }((0, Pq.d)(), !0);
+     }((0, kt.c)(), !0);
```

#### 642. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5232` → after: `L5411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5411) · [Before (L5232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5232)

```diff
-         client: String(nM.b)
+         client: String(bC.e)
```

#### 643. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5255` → after: `L5434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5434) · [Before (L5255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5255)

```diff
-         markLoaded: as
+         markLoaded: os
```

#### 644. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5261` → after: `L5440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5440) · [Before (L5261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5261)

```diff
-             Ps() && as({
+             ks() && os({
```

#### 645. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5269-L5271` → after: `L5448-L5450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5448-L5450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5448-L5450) · [Before (L5269-L5271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5269-L5271)

```diff
-           const as = bs(ss, "ahead", Ms);
-           Ys.add(as), as.catch((() => {})).finally((() => {
-             Ys.delete(as)
+           const os = Ps(ss, "ahead", Cs);
+           Es.add(os), os.catch((() => {})).finally((() => {
+             Es.delete(os)
```

#### 646. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5278` → after: `L5457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5457) · [Before (L5278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5278)

```diff
-           return 0 === Ys.size ? Ms : Ms.catch((() => bs(ss, "join")))
+           return 0 === Es.size ? Cs : Cs.catch((() => Ps(ss, "join")))
```

#### 647. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5282` → after: `L5461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5461) · [Before (L5282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5282)

```diff
-       load: ss => (0, hs.q)(ag, ss),
+       load: ss => (0, Qs.s)(hO, ss),
```

#### 648. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5285` → after: `L5464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5464) · [Before (L5285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5285)

```diff
-       markLoaded: Bs.r
+       markLoaded: fs.q
```

#### 649. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5290` → after: `L5469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5469) · [Before (L5290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5290)

```diff
-       (0, qb.c)(ss) && (null === (Ms = Og) || void 0 === Ms || Ms.prestart())
+       (0, PP.d)(ss) && (null === (Cs = AO) || void 0 === Cs || Cs.prestart())
```

#### 650. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5318` → after: `L5497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5497) · [Before (L5318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5318)

```diff
-           console.error(`${cb} a startup listener threw`, Ms)
+           console.error(`${bP} a startup listener threw`, Cs)
```

#### 651. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5385` → after: `L5564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5564) · [Before (L5385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5385)

```diff
-       Av = ss => (ss[0] !== hY.b.Board && ss[0] !== hY.b.Leaderboard || (lv = !0), [0, 0]),
+       Qz = ss => (ss[0] !== eE.c.Board && ss[0] !== eE.c.Leaderboard || (Zz = !0), [0, 0]),
```

#### 652. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5401` → after: `L5580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5580) · [Before (L5401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5401)

```diff
-       console.warn(`${cb} chunk cancels from the server this session: ${ss}`)
+       console.warn(`${bP} chunk cancels from the server this session: ${ss}`)
```

#### 653. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5418` → after: `L5597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5597) · [Before (L5418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5418)

```diff
-     const gF = new TP.d(new qP.b);
+     const Dh = new yk.d(new kk.c);
```

#### 654. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5434` → after: `L5613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5613) · [Before (L5434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5434)

```diff
-           const Ms = Aq.S.PlayerBound | Aq.V.PlayerChunk;
+           const Cs = Wt.O.PlayerBound | Wt.Q.PlayerChunk;
```

#### 655. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5438` → after: `L5617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5617) · [Before (L5438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5438)

```diff
-     }(lP.d);
+     }(Wk.k);
```

#### 656. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5443` → after: `L5622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5622) · [Before (L5443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5443)

```diff
-         this.ez = ss, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.fb = !1
+         this.vx = ss, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.hO = !1
```

#### 657. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5452` → after: `L5631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5631) · [Before (L5452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5452)

```diff
-         (0, zq.e)(ss) && (this.lossPending = !1);
+         (0, pt.b)(ss) && (this.lossPending = !1);
```

#### 658. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5454` → after: `L5633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5633) · [Before (L5454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5454)

```diff
-         this.lastFrameMs = qs, this.lossPending && Ms && (0, zq.k)(ss) ? (null === this.undrawnSinceMs || Ps > 1e3) && (this.undrawnSinceMs = qs) : this.undrawnSinceMs = null, this.show(this.fb || null !== this.undrawnSinceMs && qs - this.undrawnSinceMs >= 2e3)
+         this.lastFrameMs = ts, this.lossPending && Cs && (0, pt.f)(ss) ? (null === this.undrawnSinceMs || ks > 1e3) && (this.undrawnSinceMs = ts) : this.undrawnSinceMs = null, this.show(this.hO || null !== this.undrawnSinceMs && ts - this.undrawnSinceMs >= 2e3)
```

#### 659. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5457` → after: `L5636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5636) · [Before (L5457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5457)

```diff
-         this.fb = ss, this.show(ss || this.shown)
+         this.hO = ss, this.show(ss || this.shown)
```

#### 660. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5460` → after: `L5639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5639) · [Before (L5460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5460)

```diff
-         this.fb = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
+         this.hO = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
```

#### 661. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5463` → after: `L5642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5642) · [Before (L5463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5463)

```diff
-         ss !== this.shown && (this.shown = ss, this.ez(ss))
+         ss !== this.shown && (this.shown = ss, this.vx(ss))
```

#### 662. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5466` → after: `L5645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5645) · [Before (L5466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5466)

```diff
-       vs.l.ez(Bs.q, ss)
+       zs.j.vx(fs.o, ss)
```

#### 663. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5471-L5472` → after: `L5650-L5651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5650-L5651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5650-L5651) · [Before (L5471-L5472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5471-L5472)

```diff
-           let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Qq.i;
-           this.ez = ss, this.hidden = Ms, this.countdown = null, this.stuckJoins = 0, this.stuck = null
+           let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nt.g;
+           this.vx = ss, this.hidden = Cs, this.countdown = null, this.stuckJoins = 0, this.stuck = null
```

#### 664. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5475` → after: `L5654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5654) · [Before (L5475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5475)

```diff
-           this.end(), this.countdown = new Qq.b(15e3, (() => {
+           this.end(), this.countdown = new nt.e(15e3, (() => {
```

#### 665. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5487` → after: `L5666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5666) · [Before (L5487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5487)

```diff
-           ss !== this.stuck && (this.stuck = ss, this.ez(ss))
+           ss !== this.stuck && (this.stuck = ss, this.vx(ss))
```

#### 666. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5490` → after: `L5669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5669) · [Before (L5490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5490)

```diff
-         vs.l.ez(Bs.f, ss)
+         zs.j.vx(fs.f, ss)
```

#### 667. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5495` → after: `L5674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5674) · [Before (L5495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5495)

```diff
-           this.mz = ss, this.now = Ms, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
+           this.Rx = ss, this.now = Cs, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
```

#### 668. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5505` → after: `L5684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5684) · [Before (L5505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5505)

```diff
-           (0, zq.k)(ss) && Ms && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
+           (0, pt.f)(ss) && Cs && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
```

#### 669. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5512` → after: `L5691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5691) · [Before (L5512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5512)

```diff
-           return null !== Ms && ss - Ms.atMs < 3e4 ? Ms : null
+           return null !== Cs && ss - Cs.atMs < 3e4 ? Cs : null
```

#### 670. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5522` → after: `L5701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5701) · [Before (L5522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5522)

```diff
-               firstLostAtMs: null !== (Ms = null === Ps || void 0 === Ps ? void 0 : Ps.firstLostAtMs) && void 0 !== Ms ? Ms : ss.lostAtMs,
+               firstLostAtMs: null !== (Cs = null === ks || void 0 === ks ? void 0 : ks.firstLostAtMs) && void 0 !== Cs ? Cs : ss.lostAtMs,
```

#### 671. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5525-L5526` → after: `L5704-L5705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5704-L5705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5704-L5705) · [Before (L5525-L5526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5525-L5526)

```diff
-             const as = ss.asked ? "restore_context" : "natural";
-             this.mz(`webgl_restored_${as}_${ss.delay}`, `WebGL2 context restored (${as}, wasm)`)
+             const os = ss.asked ? "restore_context" : "natural";
+             this.Rx(`webgl_restored_${os}_${ss.delay}`, `WebGL2 context restored (${os}, wasm)`)
```

#### 672. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5534-L5536` → after: `L5713-L5715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5713-L5715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5713-L5715) · [Before (L5534-L5536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5534-L5536)

```diff
-               Ps = null === qs ? ss.delay : (0, Xq.n)(this.now() - qs.firstLostAtMs),
-               as = ss.asked || null !== (Ms = null === qs || void 0 === qs ? void 0 : qs.asked) && void 0 !== Ms && Ms ? "restore_tried" : "restore_untried";
-             this.mz(`webgl_rejoin_${as}_${Ps}`, "WebGL2 context not restored: rejoining (wasm)")
+               ks = null === ts ? ss.delay : (0, xt.g)(this.now() - ts.firstLostAtMs),
+               os = ss.asked || null !== (Cs = null === ts || void 0 === ts ? void 0 : ts.asked) && void 0 !== Cs && Cs ? "restore_tried" : "restore_untried";
+             this.Rx(`webgl_rejoin_${os}_${ks}`, "WebGL2 context not restored: rejoining (wasm)")
```

#### 673. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5544` → after: `L5723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5723) · [Before (L5544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5544)

```diff
-             delay: (0, Xq.n)(this.now() - ss),
+             delay: (0, xt.g)(this.now() - ss),
```

#### 674. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5551-L5552` → after: `L5730-L5731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5730-L5731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5730-L5731) · [Before (L5551-L5552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5551-L5552)

```diff
-           var Ms, qs, Ps, as;
-           this.deps = ss, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage =  … [truncated]
+           var Cs, ts, ks, os;
+           this.deps = ss, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage =  … [truncated]
```

#### 675. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5587-L5588` → after: `L5766-L5767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5766-L5767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5766-L5767) · [Before (L5587-L5588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5587-L5588)

```diff
-             Ps = () => this.lastLostAtMs + bq.c + 5e3,
-             as = () => {
+             ks = () => this.lastLostAtMs + Pt.e + 5e3,
+             os = () => {
```

#### 676. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5592` → after: `L5771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5771) · [Before (L5592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5592)

```diff
-               qs === this.generation && (this.deps.probe() ? this.release("cleared_reload", ss) : this.now() >= Ps() ? this.release("gave_up", ss) : as())
+               ts === this.generation && (this.deps.probe() ? this.release("cleared_reload", ss) : this.now() >= ks() ? this.release("gave_up", ss) : os())
```

#### 677. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5594` → after: `L5773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5773) · [Before (L5594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5594)

```diff
-           as()
+           os()
```

#### 678. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5605` → after: `L5784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5784) · [Before (L5605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5605)

```diff
-           const Ms = (0, dq.d)(this.storage);
+           const Cs = (0, Dt.h)(this.storage);
```

#### 679. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5622-L5624` → after: `L5801-L5803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5801-L5803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5801-L5803) · [Before (L5622-L5624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5622-L5624)

```diff
-               message: as
-             } = (0, dq.h)(ss, Ms - qs);
-             this.deps.mz(Ps, as)
+               message: os
+             } = (0, Dt.o)(ss, Cs - ts);
+             this.deps.Rx(ks, os)
```

#### 680. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5628` → after: `L5807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5807) · [Before (L5628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5628)

```diff
-           this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(dq.c)
+           this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(Dt.d)
```

#### 681. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5631` → after: `L5810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5810) · [Before (L5631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5631)

```diff
-           this.storage.setItem(dq.c, ss)
+           this.storage.setItem(Dt.d, ss)
```

#### 682. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5634-L5635` → after: `L5813-L5814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5813-L5814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5813-L5814) · [Before (L5634-L5635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5634-L5635)

```diff
-         mz: GP.reportRenderRecovery,
-         probe: () => Bq("rust_webgl1" === (0, SY.D)()),
+         Rx: uk.reportRenderRecovery,
+         probe: () => ft("rust_webgl1" === (0, bE.C)()),
```

#### 683. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5654` → after: `L5833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5833) · [Before (L5654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5654)

```diff
-         renderer: Hq.c[qs]
+         renderer: Bt.b[ts]
```

#### 684. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5656` → after: `L5835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5835) · [Before (L5656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5656)

```diff
-       return ss === Ms ? Ps : {
+       return ss === Cs ? ks : {
```

#### 685. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5665` → after: `L5844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5844) · [Before (L5665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5665)

```diff
-       return mb ??= Promise.all([qs.e(176), qs.e(99), qs.e(242), qs.e(266), qs.e(160), qs.e(269), qs.e(159), qs.e(102), qs.e(241), qs.e(101), qs.e(55), qs.e(268), qs.e(79)]).then((() => qs(56034))).then((ss => (jb = ss, Object.assign(globalThis, {
+       return oO ??= Promise.all([ts.e(176), ts.e(99), ts.e(242), ts.e(266), ts.e(160), ts.e(269), ts.e(159), ts.e(102), ts.e(241), ts.e(101), ts.e(55), ts.e(268), ts.e(79)]).then((() => ts(55987))).then((ss => (kO = ss, Object.assign(globalThis, {
```

#### 686. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5673-L5674` → after: `L5852-L5853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5852-L5853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5852-L5853) · [Before (L5673-L5674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5673-L5674)

```diff
-       return rb ??= qs.e(77).then((() => qs(57458))).catch((ss => {
-         throw rb = null, new hs.c(ss)
+       return tO ??= ts.e(77).then((() => ts(57439))).catch((ss => {
+         throw tO = null, new Qs.d(ss)
```

#### 687. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5699-L5700` → after: `L5878-L5879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5878-L5879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5878-L5879) · [Before (L5699-L5700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5699-L5700)

```diff
-       wb || (wb = !0, ZY.g.setHost(new cF), (0, WP.o)(), iY.h.setFollower(fz), Object.assign(globalThis, {
-         bloxdPreviews: ZY.g
+       CO || (CO = !0, lE.e.setHost(new bh), (0, Vk.o)(), SE.f.setFollower(Ip), Object.assign(globalThis, {
+         bloxdPreviews: lE.e
```

#### 688. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5713` → after: `L5892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5892) · [Before (L5713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5713)

```diff
-       Vb = !0, DF = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), tF = !DF, console.info(`${cb} starting`), ub || (ub = !0, (0, Bs.eb)(new cq(sz, vz, QF)), (0, ds.p)(new Sq), (0, Bs.cb)(new pq((() => performance.now() - yg))), (0, Bs.X)()) … [truncated]
+       sO = !0, nh = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), vh = !nh, console.info(`${bP} starting`), jP || (jP = !0, (0, fs.cb)(new Vt(Ep, qp, ah)), (0, Ds.n)(new Gt), (0, fs.$)(new Ft((() => performance.now() - YO))), (0, fs.U)()), … [truncated]
```

#### 689. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5716` → after: `L5895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5895) · [Before (L5716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5716)

```diff
-         Ms = Ub("v9p2ii5xqmg", (() => {
+         Cs = VP("rvjw1n1mdl8", (() => {
```

#### 690. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5720-L5721` → after: `L5899-L5900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5899-L5900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5899-L5900) · [Before (L5720-L5721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5720-L5721)

```diff
-       } catch (as) {
-         console.error(`${cb} probes`, as)
+       } catch (os) {
+         console.error(`${bP} probes`, os)
```

#### 691. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5724-L5725` → after: `L5903-L5904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5903-L5904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5903-L5904) · [Before (L5724-L5725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5724-L5725)

```diff
-         const ss = (0, Ca.o)(),
-           Ms = (0, Ca.k)();
+         const ss = (0, Io.p)(),
+           Cs = (0, Io.j)();
```

#### 692. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5738` → after: `L5917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5917) · [Before (L5738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5738)

```diff
-             lobby: null !== (Ms = qs.get("lobby")) && void 0 !== Ms ? Ms : null
+             lobby: null !== (Cs = ts.get("lobby")) && void 0 !== Cs ? Cs : null
```

#### 693. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5741` → after: `L5920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5920) · [Before (L5741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5741)

```diff
-         if (ss) return (0, IM.o)(ss.game) && yz().request(), void IF(ss.game, ss.lobby);
+         if (ss) return (0, cC.j)(ss.game) && dp().request(), void Uh(ss.game, ss.lobby);
```

#### 694. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5747-L5749` → after: `L5926-L5928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5926-L5928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5926-L5928) · [Before (L5747-L5749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5747-L5749)

```diff
-               await (0, hs.n)(ss), Xv = oz(new WebSocket(Ms)), null !== Xv && DY.d.setGame(null), KF()
-             } catch (as) {
-               console.error(`${cb} ?ws=${Ms} did not attach`, as)
+               await (0, Qs.k)(ss), Tz = wp(new WebSocket(Cs)), null !== Tz && uE.e.setGame(null), Lh()
+             } catch (os) {
+               console.error(`${bP} ?ws=${Cs} did not attach`, os)
```

#### 695. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5757` → after: `L5936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5936) · [Before (L5757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5757)

```diff
-         let ds = await (0, SY.P)();
+         let Ds = await (0, bE.R)();
```

#### 696. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5760` → after: `L5939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5939) · [Before (L5760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5760)

```diff
-             return !(0, eM.v)((0, eM.x)(), Iz, ss, eM.d) && (0, eM.s)(Iz, ss, eM.d)
+             return !(0, QC.k)((0, QC.n)(), yp, ss, QC.b) && (0, QC.j)(yp, ss, QC.b)
```

#### 697. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5769-L5770` → after: `L5948-L5949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5948-L5949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5948-L5949) · [Before (L5769-L5770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5769-L5770)

```diff
-               console.warn(`${cb} ${qs}: waiting for a WebGL context`);
-               const as = performance.now(),
+               console.warn(`${bP} ${ts}: waiting for a WebGL context`);
+               const os = performance.now(),
```

#### 698. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5776` → after: `L5955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5955) · [Before (L5776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5776)

```diff
-                       Jo: ss
+                       Uq: ss
```

#### 699. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5780` → after: `L5959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5959) · [Before (L5780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5780)

```diff
-                     const qs = (0, EM.i)("blockedAfterLoss" === Ms ? "graphicsLost" : "noContext");
+                     const ts = (0, lC.k)("blockedAfterLoss" === Cs ? "graphicsLost" : "noContext");
```

#### 700. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5787` → after: `L5966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5966) · [Before (L5787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5787)

```diff
-                 bs = String(Math.round(performance.now() - as));
+                 Ps = String(Math.round(performance.now() - os));
```

#### 701. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5794` → after: `L5973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5973) · [Before (L5794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5794)

```diff
-                   detail: `${qs}; ${ss}`,
+                   detail: `${ts}; ${ss}`,
```

#### 702. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5801` → after: `L5980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5980) · [Before (L5801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5801)

```diff
-                 } : ((0, oM.h)("/"), null)
+                 } : ((0, qC.d)("/"), null)
```

#### 703. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5804` → after: `L5983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5983) · [Before (L5804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5804)

```diff
-                 Jo: gs
+                 Uq: Os
```

#### 704. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5806` → after: `L5985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5985) · [Before (L5806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5806)

```diff
-               if (!(0, mq.p)(gs)) {
+               if (!(0, sk.l)(Os)) {
```

#### 705. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5808` → after: `L5987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5987) · [Before (L5808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5808)

```diff
-                 const ss = null !== (vs = null === gs || void 0 === gs ? void 0 : gs.backend) && void 0 !== vs ? vs : "none";
+                 const ss = null !== (zs = null === Os || void 0 === Os ? void 0 : Os.backend) && void 0 !== zs ? zs : "none";
```

#### 706. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5819` → after: `L5998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5998) · [Before (L5819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5819)

```diff
-                 }), null !== gs && (0, SY.V)(gs.backend)
+                 }), null !== Os && (0, bE.T)(Os.backend)
```

#### 707. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5828` → after: `L6007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6007) · [Before (L5828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5828)

```diff
-           ds = Ms.Jo
+           Ds = Cs.Uq
```

#### 708. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5831` → after: `L6010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6010) · [Before (L5831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5831)

```diff
-           const qs = (0, mq.p)(ss) ? kz(ss, Ms) : null;
+           const ts = (0, sk.l)(ss) ? Wp(ss, Cs) : null;
```

#### 709. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5833` → after: `L6012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6012) · [Before (L5833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5833)

```diff
-           console.warn(`${cb} ${qs.detail}: picking again in ${Hz} ms`), await new Promise((ss => {
+           console.warn(`${bP} ${ts.detail}: picking again in ${Lp} ms`), await new Promise((ss => {
```

#### 710. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5837-L5838` → after: `L6016-L6017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6016-L6017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6016-L6017) · [Before (L5837-L5838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5837-L5838)

```diff
-           if (!(0, mq.p)(Ps)) {
-             var as;
+           if (!(0, sk.l)(ks)) {
+             var os;
```

#### 711. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5841-L5842` → after: `L6020-L6021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6020-L6021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6020-L6021) · [Before (L5841-L5842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5841-L5842)

```diff
-               backend: null !== (as = null === Ps || void 0 === Ps ? void 0 : Ps.backend) && void 0 !== as ? as : "none"
-             }), null !== Ps && (0, SY.V)(Ps.backend)
+               backend: null !== (os = null === ks || void 0 === ks ? void 0 : ks.backend) && void 0 !== os ? os : "none"
+             }), null !== ks && (0, bE.T)(ks.backend)
```

#### 712. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5846` → after: `L6025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6025) · [Before (L5846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5846)

```diff
-         if ((0, GP.setCrashBackend)((0, mq.p)(os) ? "unsupported" : null !== (Ms = null === os || void 0 === os ? void 0 : os.backend) && void 0 !== Ms ? Ms : "none"), (0, mq.p)(os)) return function(ss) {
+         if ((0, uk.setCrashBackend)((0, sk.l)(qs) ? "unsupported" : null !== (Cs = null === qs || void 0 === qs ? void 0 : qs.backend) && void 0 !== Cs ? Cs : "none"), (0, sk.l)(qs)) return function(ss) {
```

#### 713. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5851` → after: `L6030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6030) · [Before (L5851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5851)

```diff
-             retries: as
+             retries: os
```

#### 714. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5853-L5854` → after: `L6032-L6033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6032-L6033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6032-L6033) · [Before (L5853-L5854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5853-L5854)

```diff
-           if (as && (0, CM.v)()) return (0, GP.reportNoBackendRetry)("reload", Ms, qs, Ps), void xz(`${qs}, again after ${Hz} ms`);
-           pz("browser", Ms, qs, as ? {
+           if (os && (0, ZC.n)()) return (0, uk.reportNoBackendRetry)("reload", Cs, ts, ks), void ip(`${ts}, again after ${Lp} ms`);
+           Rp("browser", Cs, ts, os ? {
```

#### 715. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5856` → after: `L6035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6035) · [Before (L5856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5856)

```diff
-             afterReload: String(CM.D)
+             afterReload: String(ZC.y)
```

#### 716. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5859` → after: `L6038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6038) · [Before (L5859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5859)

```diff
-         if ((0, wP.r)("render")) try {
+         if ((0, mk.p)("render")) try {
```

#### 717. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5862` → after: `L6041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6041) · [Before (L5862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5862)

```diff
-           } = await Promise.all([qs.e(99), qs.e(63)]).then((() => qs(6345)));
+           } = await Promise.all([ts.e(99), ts.e(63)]).then((() => ts(6482)));
```

#### 718. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5867` → after: `L6046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6046) · [Before (L5867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5867)

```diff
-         if ((0, wP.r)("renderlite")) try {
+         if ((0, mk.p)("renderlite")) try {
```

#### 719. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5870` → after: `L6049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6049) · [Before (L5870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5870)

```diff
-           } = await Promise.all([qs.e(333), qs.e(64)]).then((() => qs(57472)));
+           } = await Promise.all([ts.e(333), ts.e(64)]).then((() => ts(57445)));
```

#### 720. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5875` → after: `L6054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6054) · [Before (L5875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5875)

```diff
-         if ((0, wP.r)("stall")) try {
+         if ((0, mk.p)("stall")) try {
```

#### 721. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5878` → after: `L6057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6057) · [Before (L5878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5878)

```diff
-           } = await qs.e(72).then((() => qs(57477)));
+           } = await ts.e(72).then((() => ts(57454)));
```

#### 722. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5883` → after: `L6062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6062) · [Before (L5883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5883)

```diff
-         if ((0, wP.r)("playercount")) try {
+         if ((0, mk.p)("playercount")) try {
```

#### 723. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5886` → after: `L6065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6065) · [Before (L5886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5886)

```diff
-           } = await Promise.all([qs.e(334), qs.e(61)]).then((() => qs(57486)));
+           } = await Promise.all([ts.e(334), ts.e(61)]).then((() => ts(57463)));
```

#### 724. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5891` → after: `L6070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6070) · [Before (L5891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5891)

```diff
-         if ((0, wP.r)("renderprobe")) try {
+         if ((0, mk.p)("renderprobe")) try {
```

#### 725. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5894` → after: `L6073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6073) · [Before (L5894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5894)

```diff
-           } = await qs.e(65).then((() => qs(57494)));
+           } = await ts.e(65).then((() => ts(57469)));
```

#### 726. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5899-L5901` → after: `L6078-L6080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6078-L6080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6078-L6080) · [Before (L5899-L5901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5899-L5901)

```diff
-         if ("webgl" === (null === os || void 0 === os ? void 0 : os.backend) && DF && "address" !== CM.z.reason) {
-           const ss = (0, fa.c)(os);
-           null !== ss && (0, hM.i)(ss)
+         if ("webgl" === (null === qs || void 0 === qs ? void 0 : qs.backend) && nh && "address" !== ZC.t.reason) {
+           const ss = (0, Zo.b)(qs);
+           null !== ss && (0, JC.g)(ss)
```

#### 727. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5903-L5904` → after: `L6082-L6083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6082-L6083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6082-L6083) · [Before (L5903-L5904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5903-L5904)

```diff
-         const Os = null !== (Ps = null === os || void 0 === os ? void 0 : os.backend) && void 0 !== Ps ? Ps : null;
-         Lv.adapter = null !== (Ys = null === os || void 0 === os ? void 0 : os.adapter) && void 0 !== Ys ? Ys : null, Lv.boundAtMs = null, Lv.indirectHangs = null, Lv.restoresSkipped = null;
+         const Hs = null !== (ks = null === qs || void 0 === qs ? void 0 : qs.backend) && void 0 !== ks ? ks : null;
+         iz.adapter = null !== (Es = null === qs || void 0 === qs ? void 0 : qs.adapter) && void 0 !== Es ? Es : null, iz.boundAtMs = null, iz.indirectHangs = null, iz.restoresSkipped = null;
```

#### 728. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5906-L5908` → after: `L6085-L6087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6085-L6087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6085-L6087) · [Before (L5906-L5908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5906-L5908)

```diff
-         null === os || (0, mq.G)(os.reason) || console.info(`${cb} drawing with ${os.backend}: ${os.reason}`);
-         const Ds = (0, SY.z)();
-         Hs("previews"), zg(!0), (0, hs.u)((ss => {
+         null === qs || (0, sk.y)(qs.reason) || console.info(`${bP} drawing with ${qs.backend}: ${qs.reason}`);
+         const Ms = (0, bE.y)();
+         as("previews"), HO(!0), (0, Qs.y)((ss => {
```

#### 729. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5912` → after: `L6091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6091) · [Before (L5912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5912)

```diff
-               Av = ss.rasterText, ov = ss.setTextLocalPlayer, ss.setTextLocalPlayer(null !== (Ms = null === (qs = dv) || void 0 === qs ? void 0 : qs.info.playerDbId) && void 0 !== Ms ? Ms : null), fv = ss.drainTextRerasters, Rv = ss.loadTextIcons, ss.warmText((() => sF)), ss.text … [truncated]
+               Qz = ss.rasterText, wz = ss.setTextLocalPlayer, ss.setTextLocalPlayer(null !== (Cs = null === (ts = Mz) || void 0 === ts ? void 0 : ts.info.playerDbId) && void 0 !== Cs ? Cs : null), Jz = ss.drainTextRerasters, Iz = ss.loadTextIcons, ss.warmText((() => Eh)), ss.text … [truncated]
```

#### 730. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5923` → after: `L6102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6102) · [Before (L5923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5923)

```diff
-           console.warn(`${cb} the game code did not load: a join asks again`, ss)
+           console.warn(`${bP} the game code did not load: a join asks again`, ss)
```

#### 731. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5925` → after: `L6104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6104) · [Before (L5925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5925)

```diff
-         const ts = (0, SY.l)(os);
+         const ws = (0, bE.m)(qs);
```

#### 732. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5928-L5929` → after: `L6107-L6108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6107-L6108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6107-L6108) · [Before (L5928-L5929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5928-L5929)

```diff
-         const Qs = (0, IP.d)();
-         "loading" === (0, LM.E)() && (ns(), Hs("load"));
+         const us = (0, Rk.e)();
+         "loading" === (0, LC.x)() && (Bs(), as("load"));
```

#### 733. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5934-L5940` → after: `L6113-L6119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6113-L6119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6113-L6119) · [Before (L5934-L5940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5934-L5940)

```diff
-               Ms.id = "wasm-game-canvas", (0, AY.l)();
-               const qs = (0, Eq.e)(),
-                 Ps = (0, Eq.i)(qs);
-               Ms.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, lY.h)(Ms, Ps), (0, Eq.b)(Ms, qs), Ms.width = Ps.bufferWidth, Ms.height = Ps.bufferHeight;
-               const as = document.createElement("div");
-               return as.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;overflow:hidden", as.append(Ms), Mz(as, tF), GF = as, document.body.append(as), Ms
-             }(ss), Zs = aa(Gs, Qs, "webgl" === Os, null === ss && null === (0, SY.H)()), JF.watch(Zs, GX), iF.watch(Zs, GX),
+               Cs.id = "wasm-game-canvas", (0, ZE.j)();
+               const ts = (0, lt.f)(),
+                 ks = (0, lt.h)(ts);
+               Cs.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, rE.d)(Cs, ks), (0, lt.d)(Cs, ts), Cs.width = ks.bufferWidth, Cs.height = ks.bufferHeight;
+               const os = document.createElement("div");
+               return os.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;overflow:hidden", os.append(Cs), Pp(os, vh), lh = os, document.body.append(os), Cs
+             }(ss), As = Po(Xs, us, "webgl" === Hs, null === ss && null === (0, bE.K)()), Sh.watch(As, Vx), uh.watch(As, Vx),
```

#### 734. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5948-L5949` → after: `L6127-L6128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6127-L6128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6127-L6128) · [Before (L5948-L5949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5948-L5949)

```diff
-                   var ss, Ps, as, Ys, bs;
-                   null === (ss = wv) || void 0 === ss || ss.glContextLost(Ms, qs, null !== (Ps = null !== (as = !1 === (null === (Ys = sg) || void 0 === Ys ? void 0 : Ys.isStopped) ? sg.addDistanceInUse() : null) && void 0 !== as ? as : null === (bs = cX()) || void 0 === bs ? voi … [truncated]
+                   var ss, ks, os, Es, Ps;
+                   null === (ss = Ch) || void 0 === ss || ss.glContextLost(Cs, ts, null !== (ks = null !== (os = !1 === (null === (Es = EO) || void 0 === Es ? void 0 : Es.isStopped) ? EO.addDistanceInUse() : null) && void 0 !== os ? os : null === (Ps = cx()) || void 0 === Ps ? voi … [truncated]
```

#### 735. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5953` → after: `L6132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6132) · [Before (L5953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5953)

```diff
-         } catch (as) {
+         } catch (os) {
```

#### 736. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5956` → after: `L6135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6135) · [Before (L5956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5956)

```diff
-             error: as
+             error: os
```

#### 737. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5958` → after: `L6137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6137) · [Before (L5958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5958)

```diff
-             (0, GP.showUnsupported)((0, EM.p)("fetch"), Mb.h.fetch, `the previews did not load: ${String(as)}`)
+             (0, uk.showUnsupported)((0, lC.s)("fetch"), EP.d.fetch, `the previews did not load: ${String(os)}`)
```

#### 738. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5962` → after: `L6141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6141) · [Before (L5962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5962)

```diff
-         ns(), Hs("loading" === (0, LM.E)() ? "load" : "build");
+         Bs(), as("loading" === (0, LC.x)() ? "load" : "build");
```

#### 739. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5965` → after: `L6144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6144) · [Before (L5965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5965)

```diff
-         } catch (as) {
+         } catch (os) {
```

#### 740. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5968` → after: `L6147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6147) · [Before (L5968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5968)

```diff
-             error: as
+             error: os
```

#### 741. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5970` → after: `L6149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6149) · [Before (L5970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5970)

```diff
-             (0, GP.showUnsupported)((0, EM.p)("fetch"), Mb.h.fetch, `the ${null!==Os&&void 0!==Os?Os:"client"} build did not load: ${String(as)}`)
+             (0, uk.showUnsupported)((0, lC.s)("fetch"), EP.d.fetch, `the ${null!==Hs&&void 0!==Hs?Hs:"client"} build did not load: ${String(os)}`)
```

#### 742. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5974-L5976` → after: `L6153-L6155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6153-L6155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6153-L6155) · [Before (L5974-L5976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5974-L5976)

```diff
-           cs = !Es && !0 !== oq.l.getItem(Sb),
-           Ss = !Es && "loading" === (0, LM.E)();
-         Hs("load"), await (0, pY.e)(Ws, {
+           ls = !vs && !0 !== qt.m.getItem(cP),
+           Vs = !vs && "loading" === (0, LC.x)();
+         as("load"), await (0, cE.b)(ns, {
```

#### 743. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5978` → after: `L6157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6157) · [Before (L5978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5978)

```diff
-         }), Ss && !(0, LM.T)() && await (0, pY.e)(Ws, {
+         }), Vs && !(0, LC.P)() && await (0, cE.b)(ns, {
```

#### 744. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5983-L5986` → after: `L6162-L6165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6162-L6165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6162-L6165) · [Before (L5983-L5986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5983-L5986)

```diff
-         const xs = (0, LM.t)();
-         if (!(0, LM.T)() && ("compile" === xs || "instantiate" === xs) && (0, LM.O)()) {
-           const ss = (0, LM.k)();
-           console.warn(`${cb} the wasm client did not ${xs} here (${ss}): loading it again`);
+         const Ks = (0, LC.s)();
+         if (!(0, LC.P)() && ("compile" === Ks || "instantiate" === Ks) && (0, LC.M)()) {
+           const ss = (0, LC.h)();
+           console.warn(`${bP} the wasm client did not ${Ks} here (${ss}): loading it again`);
```

#### 745. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5991` → after: `L6170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6170) · [Before (L5991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5991)

```diff
-             for (const as of Ms) {
+             for (const os of Cs) {
```

#### 746. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5999` → after: `L6178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6178) · [Before (L5999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L5999)

```diff
-               if (await ss.sleep(as), Ps++, await ss.retry()) return {
+               if (await ss.sleep(os), ks++, await ss.retry()) return {
```

#### 747. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6014-L6017` → after: `L6193-L6196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6193-L6196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6193-L6196) · [Before (L6014-L6017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L6014-L6017)

```diff
-             outOfMemory: () => (0, Rq.d)((0, LM.q)()),
-             retryable: LM.O,
-             stepDownMemory: () => "instantiate" !== (0, LM.t)() || !Lz() || (0, JP.r)() ? "none" : "halve" === (0, JP.n)() ? "halved" : "spent",
-             retry: pY.h
+             outOfMemory: () => (0, rt.e)((0, LC.o)()),
+             retryable: LC.M,
+             stepDownMemory: () => "instantiate" !== (0, LC.s)() || !rp() || (0, wk.r)() ? "none" : "halve" === (0, wk.q)() ? "halved" : "spent",
+             retry: cE.e
```

#### 748. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6023` → after: `L6202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6202) · [Before (L6023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L6023)

```diff
-           } = Ms, as = Ps ? ss : (0, LM.k)();
+           } = Cs, os = ks ? ss : (0, LC.h)();
```

#### 749. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6030` → after: `L6209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6209) · [Before (L6030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L6030)

```diff
-             detail: as
+             detail: os
```

#### 750. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6035-L6040` → after: `L6214-L6219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6214-L6219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6214-L6219) · [Before (L6035-L6040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/wasmPlay.js#L6035-L6040)

```diff
-         if (!(0, LM.T)()) {
-           (0, LM.S)() && "compile" !== xs && "instantiate" !== xs && oq.l.setItem(Sb, !0);
-           const ss = (0, LM.t)();
-           if (Is("instantiate" === ss || null === ss ? `instantiate_${Ks((0,LM.q)())}` : ss), "call" === ss) UX({
-             site: MP.s,
-             error: (0, LM.q)(),
+         if (!(0, LC.P)()) {
+           (0, LC.N)() && "compile" !== Ks && "instantiate" !== Ks && qt.m.setItem(cP, !0);
+           const ss = (0, LC.s)();
+           if (bs("instantiate" === ss || null === ss ? `instantiate_${Fs((0,LC.o)())}` : ss), "call" === ss) ax({
+             site: tk.r,
+             error: (0, LC.o)(),
```
