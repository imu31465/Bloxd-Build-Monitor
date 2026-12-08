# Changed — Bundle Modifications Report (Part 083 / 085)

- **Updated at**: `2026-12-09T00:35 JST`
- **Part**: `83 / 85` (**416** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 082](part-082.md) · [Part 084 →](part-084.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/main.js` (c6caxy.bad429cd → i61msn.7a9e44af · continued)

- **File**: `bundles/preprod.bloxd.io/main.js` (2137 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78)

#### 1077. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21174-L21176` → after: `L21227-L21266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21227-L21266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21227-L21266) · [Before (L21174-L21176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21174-L21176)

```diff
-             Fb ??= function() {
-               if ("chrome_os" !== (0, Vb.getOperatingSystem)() || "undefined" === typeof Worker || "undefined" === typeof WebAssembly) return Promise.resolve();
-               let bb, Lb = null;
+             return 148 === (0, AP.d)(navigator.userAgent)
+           }
+         }, , , , , , , , , (PP, JP, RP) => {
+           function AP(PP) {
+             return PP.includes("Firefox/")
+           }
+ 
+           function fP(PP) {
+             const JP = /(?:^|[\s(;])Firefox\/(\d{1,4})(?!\d)/.exec(PP);
+             return null === JP ? null : Number(JP[1])
+           }
+           RP.d(JP, {
+             d: () => fP,
+             f: () => AP
+           })
+         }, , , , , , , , (PP, JP, RP) => {
+ ... (24 more added lines; see GitHub link above)
```

#### 1078. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21187` → after: `L21277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21277) · [Before (L21187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21187)

```diff
-                   wb = null, bb.terminate(), URL.revokeObjectURL(Qb), Xb = Yb, Yb > 0 && (Gb = ib(), Hb.j.setItem(fb, [Yb, ...Gb].slice(0, 2))), Lb()
+                   jP = null, PP.terminate(), URL.revokeObjectURL(RP), vP = AP, AP > 0 && (yP = xP(), sP.h.setItem(lP, [AP, ...yP].slice(0, 2))), JP()
```

#### 1079. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21190` → after: `L21280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21280) · [Before (L21190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21190)

```diff
-                   null === (Lb = wb) || void 0 === Lb || Lb("number" === typeof bb.data ? Math.min(bb.data, Yb.x) : 0)
+                   null === (JP = jP) || void 0 === JP || JP("number" === typeof PP.data ? Math.min(PP.data, AP.u) : 0)
```

#### 1080. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21204` → after: `L21294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21294) · [Before (L21204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21204)

```diff
-             const bb = Hb.j.getItem(fb);
+             const PP = sP.h.getItem(lP);
```

#### 1081. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21220` → after: `L21310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21310) · [Before (L21220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21220)

```diff
-         }, , (bb, Lb, Qb) => {
+         }, , , , (PP, JP, RP) => {
```

#### 1082. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21225` → after: `L21315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21315) · [Before (L21225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21225)

```diff
-           var Yb = Qb(40);
+           var AP = RP(36);
```

#### 1083. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21229` → after: `L21319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21319) · [Before (L21229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21229)

```diff
-             return null === Yb.j.getItem(Vb) || null === Yb.j.getItem("pixelScale")
+             return null === AP.h.getItem(fP) || null === AP.h.getItem("pixelScale")
```

#### 1084. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21231` → after: `L21321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21321) · [Before (L21231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21231)

```diff
-         }, , , , , , , (bb, Lb, Qb) => {
+         }, , , , , (PP, JP, RP) => {
```

#### 1085. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21233` → after: `L21323-L21324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21323-L21324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21323-L21324) · [Before (L21233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21233)

```diff
-             A: () => Pb,
+             B: () => DP,
+             D: () => YP,
```

#### 1086. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21235-L21239` → after: `L21326-L21327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21326-L21327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21326-L21327) · [Before (L21235-L21239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21235-L21239)

```diff
-             H: () => ob,
-             K: () => xb,
-             N: () => Jb,
-             O: () => Ib,
-             S: () => Mb,
+             G: () => OP,
+             b: () => aP,
```

#### 1087. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21241-L21242` → after: `L21329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21329) · [Before (L21241-L21242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21241-L21242)

```diff
-             h: () => Fb,
-             k: () => Gb,
+             i: () => yP,
```

#### 1088. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21244-L21245` → after: `L21331-L21332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21331-L21332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21331-L21332) · [Before (L21244-L21245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21244-L21245)

```diff
-             o: () => zb,
-             s: () => pb,
+             n: () => TP,
+             p: () => mP,
```

#### 1089. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21247` → after: `L21334-L21337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21334-L21337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21334-L21337) · [Before (L21247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21247)

```diff
-             x: () => Tb
+             u: () => zP,
+             v: () => hP,
+             w: () => NP,
+             z: () => rP
```

#### 1090. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21249-L21255` → after: `L21339-L21345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21339-L21345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21339-L21345) · [Before (L21249-L21255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21249-L21255)

```diff
-           var Yb, Vb = Qb(430),
-             Hb = Qb(1024),
-             Sb = Qb(445),
-             rb = Qb(111),
-             fb = Qb(1016),
-             mb = Qb(40),
-             Ab = Qb(789);
+           var AP, fP = RP(445),
+             sP = RP(1035),
+             SP = RP(457),
+             GP = RP(115),
+             lP = RP(1031),
+             wP = RP(36),
+             IP = RP(814);
```

#### 1091. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21261` → after: `L21351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21351) · [Before (L21261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21261)

```diff
-             return `${(0,rb.getBrowserName)()} ${String((0,rb.getBrowserVersion)()).split(".")[0]}`
+             return `${(0,GP.getBrowserName)()} ${String((0,GP.getBrowserVersion)()).split(".")[0]}`
```

#### 1092. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21265` → after: `L21355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21355) · [Before (L21265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21265)

```diff
-             let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mb.j.getItem(Vb.rc);
+             let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wP.h.getItem(fP.tc);
```

#### 1093. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21272` → after: `L21362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21362) · [Before (L21272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21272)

```diff
-                 }, mb.j.setItem(Vb.rc, Lb)), Date.now() - Lb.at < Hb.i) return Lb
+                 }, wP.h.setItem(fP.tc, JP)), Date.now() - JP.at < sP.g) return JP
```

#### 1094. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21274` → after: `L21364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21364) · [Before (L21274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21274)

```diff
-             return mb.j.removeItem(Vb.rc), ib(["hidden", "visible"]), null
+             return wP.h.removeItem(fP.tc), xP(["hidden", "visible"]), null
```

#### 1095. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21279-L21280` → after: `L21369-L21370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21369-L21370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21369-L21370) · [Before (L21279-L21280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21279-L21280)

```diff
-             const Vb = null !== (Qb = mb.j.getItem(wb)) && void 0 !== Qb ? Qb : {};
-             mb.j.setItem(wb, {
+             const fP = null !== (RP = wP.h.getItem(jP)) && void 0 !== RP ? RP : {};
+             wP.h.setItem(jP, {
```

#### 1096. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21282` → after: `L21372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21372) · [Before (L21282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21282)

```diff
-               [bb]: (null !== (Yb = Vb[bb]) && void 0 !== Yb ? Yb : 0) + Lb
+               [PP]: (null !== (AP = fP[PP]) && void 0 !== AP ? AP : 0) + JP
```

#### 1097. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21288` → after: `L21378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21378) · [Before (L21288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21288)

```diff
-             const Qb = null !== (Lb = mb.j.getItem(wb)) && void 0 !== Lb ? Lb : {},
+             const RP = null !== (JP = wP.h.getItem(jP)) && void 0 !== JP ? JP : {},
```

#### 1098. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21291` → after: `L21381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21381) · [Before (L21291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21291)

```diff
-             return Object.keys(Yb).length > 0 && (0 === Object.keys(Qb).length ? mb.j.removeItem(wb) : mb.j.setItem(wb, Qb)), Yb
+             return Object.keys(AP).length > 0 && (0 === Object.keys(RP).length ? wP.h.removeItem(jP) : wP.h.setItem(jP, RP)), AP
```

#### 1099. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21296` → after: `L21386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21386) · [Before (L21296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21296)

```diff
-             return null !== (Lb = bb.holdStep) && void 0 !== Lb ? Lb : 1
+             return null !== (JP = PP.holdStep) && void 0 !== JP ? JP : 1
```

#### 1100. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21300` → after: `L21390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21390) · [Before (L21300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21300)

```diff
-             return "ios" === (0, rb.getOperatingSystem)() ? Lb - bb.at < Hb.i : Lb - bb.at < Hb.j[ab(bb) - 1]
+             return "ios" === (0, GP.getOperatingSystem)() ? JP - PP.at < sP.g : JP - PP.at < sP.i[LP(PP) - 1]
```

#### 1101. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21302` → after: `L21392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21392) · [Before (L21302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21302)

```diff
-           const Nb = mb.j.getItem(Vb.rc),
+           const ZP = wP.h.getItem(fP.tc),
```

#### 1102. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21304` → after: `L21394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21394) · [Before (L21304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21304)

```diff
-             xb = null === sb ? "none" : null !== (Yb = sb.firstPage) && void 0 !== Yb ? Yb : "visible";
+             DP = null === nP ? "none" : null !== (AP = nP.firstPage) && void 0 !== AP ? AP : "visible";
```

#### 1103. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21309` → after: `L21399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21399) · [Before (L21309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21309)

```diff
-             const Qb = (0, fb.e)(),
+             const RP = (0, lP.f)(),
```

#### 1104. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21317` → after: `L21407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21407) · [Before (L21317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21317)

```diff
-             const Yb = mb.j.setItem(Vb.rc, function(bb, Lb, Qb) {
+             const AP = wP.h.setItem(fP.tc, function(PP, JP, RP) {
```

#### 1105. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21321` → after: `L21411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21411) · [Before (L21321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21321)

```diff
-               const mb = null !== bb && Qb - bb.at < Sb.f ? (null !== (Yb = bb.losses) && void 0 !== Yb ? Yb : 1) + 1 : 1,
+               const wP = null !== PP && RP - PP.at < SP.g ? (null !== (AP = PP.losses) && void 0 !== AP ? AP : 1) + 1 : 1,
```

#### 1106. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21324` → after: `L21414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21414) · [Before (L21324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21324)

```diff
-                 wb = rb ? Hb.j.length : Fb ? Ab : Math.min(Ab + 1, Hb.j.length);
+                 jP = GP ? sP.i.length : gP ? IP : Math.min(IP + 1, sP.i.length);
```

#### 1107. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21328` → after: `L21418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21418) · [Before (L21328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21328)

```diff
-                 firstPage: null === bb ? Lb : null !== (Vb = bb.firstPage) && void 0 !== Vb ? Vb : "visible",
+                 firstPage: null === PP ? JP : null !== (fP = PP.firstPage) && void 0 !== fP ? fP : "visible",
```

#### 1108. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21365` → after: `L21455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21455) · [Before (L21365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21365)

```diff
-             return `${bb.vendor}/${bb.architecture}`
+             return `${PP.vendor}/${PP.architecture}`
```

#### 1109. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21369` → after: `L21459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21459) · [Before (L21369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21369)

```diff
-             const bb = mb.j.getItem(Ab.W);
+             const PP = wP.h.getItem(IP.cb);
```

#### 1110. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21374` → after: `L21464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21464) · [Before (L21374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21374)

```diff
-             const Vb = Jb.reloaded(Lb, Qb) && "visible" === zb((0, fb.g)());
+             const fP = YP.reloaded(JP, RP) && "visible" === TP((0, lP.i)());
```

#### 1111. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21378` → after: `L21468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21468) · [Before (L21378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21378)

```diff
-               Lb.includes(Qb) || mb.j.setItem(Ab.W, {
+               JP.includes(RP) || wP.h.setItem(IP.cb, {
```

#### 1112. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21395` → after: `L21485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21485) · [Before (L21395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21395)

```diff
-             return null === bb ? null : lb(bb, Date.now()) ? bb : null
+             return null === PP ? null : HP(PP, Date.now()) ? PP : null
```

#### 1113. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21401` → after: `L21491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21491) · [Before (L21401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21401)

```diff
-             return null !== Lb && ("ios" !== (0, rb.getOperatingSystem)() || (null !== (bb = Lb.losses) && void 0 !== bb ? bb : 1) > 1)
+             return null !== JP && ("ios" !== (0, GP.getOperatingSystem)() || (null !== (PP = JP.losses) && void 0 !== PP ? PP : 1) > 1)
```

#### 1114. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21408` → after: `L21498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21498) · [Before (L21408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21408)

```diff
-               return [Lb, null !== (Qb = bb[Lb]) && void 0 !== Qb ? Qb : null]
+               return [JP, null !== (RP = PP[JP]) && void 0 !== RP ? RP : null]
```

#### 1115. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21419-L21420` → after: `L21509-L21510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21509-L21510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21509-L21510) · [Before (L21419-L21420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21419-L21420)

```diff
-               now: mb.j.getItem(Vb.rc),
-               unreported: mb.j.getItem(wb)
+               now: wP.h.getItem(fP.tc),
+               unreported: wP.h.getItem(jP)
```

#### 1116. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21426-L21428` → after: `L21516-L21518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21516-L21518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21516-L21518) · [Before (L21426-L21428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21426-L21428)

```diff
-             e: () => rb,
-             g: () => mb,
-             j: () => Sb
+             f: () => GP,
+             i: () => wP,
+             l: () => SP
```

#### 1117. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21451` → after: `L21541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21541) · [Before (L21451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21451)

```diff
-         }, , , , , , , , (bb, Lb, Qb) => {
+         }, , , , (PP, JP, RP) => {
```

#### 1118. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21453` → after: `L21543-L21544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21543-L21544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21543-L21544) · [Before (L21453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21453)

```diff
-             e: () => Sb,
+             c: () => SP,
+             g: () => lP,
```

#### 1119. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21455-L21458` → after: `L21546-L21548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21546-L21548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21546-L21548) · [Before (L21455-L21458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21455-L21458)

```diff
-             j: () => mb,
-             l: () => Fb,
-             o: () => Ab,
-             s: () => rb
+             m: () => gP,
+             q: () => IP,
+             r: () => GP
```

#### 1120. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21460-L21461` → after: `L21550-L21551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21550-L21551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21550-L21551) · [Before (L21460-L21461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21460-L21461)

```diff
-           var Yb = Qb(877),
-             Vb = Qb(445);
+           var AP = RP(882),
+             fP = RP(457);
```

#### 1121. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21469-L21471` → after: `L21559-L21561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21559-L21561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21559-L21561) · [Before (L21469-L21471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21469-L21471)

```diff
-           const fb = 28 * Vb.f,
-             mb = [Vb.f, 7 * Vb.f, fb];
-           Yb.s.filter((bb => "not_ios" !== bb && "_unloaded" !== bb));
+           const lP = 28 * fP.g,
+             wP = [fP.g, 7 * fP.g, lP];
+           AP.A.filter((PP => "not_ios" !== PP && "_unloaded" !== PP));
```

#### 1122. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21478` → after: `L21568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21568) · [Before (L21478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21478)

```diff
-             return `${bb} ${Lb}`
+             return `${PP} ${JP}`
```

#### 1123. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21480` → after: `L21570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21570) · [Before (L21480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21480)

```diff
-         }, , , , , , , (bb, Lb, Qb) => {
+         }, , , , , (PP, JP, RP) => {
```

#### 1124. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21482-L21483` → after: `L21572-L21573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21572-L21573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21572-L21573) · [Before (L21482-L21483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21482-L21483)

```diff
-             d: () => wb,
-             h: () => Fb
+             e: () => jP,
+             i: () => gP
```

#### 1125. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21485-L21491` → after: `L21575-L21581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21575-L21581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21575-L21581) · [Before (L21485-L21491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21485-L21491)

```diff
-           var Yb = Qb(134),
-             Vb = Qb(1024),
-             Hb = Qb(430),
-             Sb = Qb(981),
-             rb = Qb(40),
-             fb = Qb(1014),
-             mb = Qb(1037);
+           var AP = RP(151),
+             fP = RP(1035),
+             sP = RP(445),
+             SP = RP(970),
+             GP = RP(36),
+             lP = RP(1029),
+             wP = RP(1045);
```

#### 1126. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21494` → after: `L21584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21584) · [Before (L21494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21494)

```diff
-             const bb = (0, Sb.b)();
+             const PP = (0, SP.c)();
```

#### 1127. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21501` → after: `L21591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21591) · [Before (L21501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21501)

```diff
-             const Lb = (0, fb.x)();
+             const JP = (0, lP.u)();
```

#### 1128. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21518-L21520` → after: `L21608-L21610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21608-L21610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21608-L21610) · [Before (L21518-L21520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21518-L21520)

```diff
-             const Qb = (0, Yb.b)(bb, (0, Vb.l)(Lb, (0, fb.k)())),
-               Sb = (0, fb.x)();
-             return !(void 0 === Qb || null !== Sb && Sb.at >= Qb.at) && (null === Sb || !0 === Sb.causeSent || void 0 === Sb.reason && void 0 === Sb.message || (0, mb.c)({
+             const RP = (0, AP.b)(PP, (0, fP.m)(JP, (0, lP.i)())),
+               SP = (0, lP.u)();
+             return !(void 0 === RP || null !== SP && SP.at >= RP.at) && (null === SP || !0 === SP.causeSent || void 0 === SP.reason && void 0 === SP.message || (0, wP.e)({
```

#### 1129. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21525` → after: `L21615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21615) · [Before (L21525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21525)

```diff
-             }), rb.j.setItem(Hb.rc, Qb), !0)
+             }), GP.h.setItem(sP.tc, RP), !0)
```

#### 1130. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21527` → after: `L21617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21617) · [Before (L21527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21527)

```diff
-         }, , , , , , (bb, Lb, Qb) => {
+         }, , , , , (PP, JP, RP) => {
```

#### 1131. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21529` → after: `L21619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21619) · [Before (L21529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21529)

```diff
-             c: () => fb,
+             e: () => lP,
```

#### 1132. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21531-L21532` → after: `L21621-L21622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21621-L21622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21621-L21622) · [Before (L21531-L21532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21531-L21532)

```diff
-             g: () => Fb,
-             j: () => wb
+             i: () => gP,
+             m: () => jP
```

#### 1133. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21534-L21537` → after: `L21624-L21627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21624-L21627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21624-L21627) · [Before (L21534-L21537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21534-L21537)

```diff
-           var Yb = Qb(430),
-             Vb = Qb(1024),
-             Hb = Qb(40),
-             Sb = Qb(1014);
+           var AP = RP(445),
+             fP = RP(1035),
+             sP = RP(36),
+             SP = RP(1029);
```

#### 1134. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21541-L21542` → after: `L21631-L21632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21631-L21632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21631-L21632) · [Before (L21541-L21542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21541-L21542)

```diff
-             const Lb = Hb.j.getItem(rb);
-             ("number" !== typeof(null === Lb || void 0 === Lb ? void 0 : Lb.at) || Lb.browser !== bb.browser || Lb.at <= bb.at) && Hb.j.setItem(rb, bb)
+             const JP = sP.h.getItem(GP);
+             ("number" !== typeof(null === JP || void 0 === JP ? void 0 : JP.at) || JP.browser !== PP.browser || JP.at <= PP.at) && sP.h.setItem(GP, PP)
```

#### 1135. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21548` → after: `L21638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21638) · [Before (L21548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21548)

```diff
-               browser: (0, Sb.k)(),
+               browser: (0, SP.i)(),
```

#### 1136. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21554` → after: `L21644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21644) · [Before (L21554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21554)

```diff
-               return Hb.j.getItem(rb)
+               return sP.h.getItem(GP)
```

#### 1137. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21565` → after: `L21655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21655) · [Before (L21565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21565)

```diff
-             const bb = (0, Sb.x)(),
+             const PP = (0, SP.u)(),
```

#### 1138. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21567` → after: `L21657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21657) · [Before (L21567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21567)

```diff
-             null !== Lb && Hb.j.setItem(Yb.rc, {
+             null !== JP && sP.h.setItem(AP.tc, {
```

#### 1139. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21572` → after: `L21662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21662) · [Before (L21572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21572)

```diff
-               const bb = Hb.j.getItem(rb);
+               const PP = sP.h.getItem(GP);
```

#### 1140. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21574` → after: `L21664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21664) · [Before (L21574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21574)

```diff
-               Hb.j.removeItem(rb);
+               sP.h.removeItem(GP);
```

#### 1141. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21576-L21577` → after: `L21666-L21667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21666-L21667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21666-L21667) · [Before (L21576-L21577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21576-L21577)

```diff
-               if ("object" !== typeof bb || Lb.browser !== (0, Sb.k)() || "number" !== typeof Lb.at) return null;
-               return Date.now() - Lb.at < Vb.i ? Lb : null
+               if ("object" !== typeof PP || JP.browser !== (0, SP.i)() || "number" !== typeof JP.at) return null;
+               return Date.now() - JP.at < fP.g ? JP : null
```

#### 1142. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21583` → after: `L21673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21673) · [Before (L21583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21583)

```diff
-               zA: !1
+               held: !1
```

#### 1143. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21590` → after: `L21680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21680) · [Before (L21590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21590)

```diff
-               zA: !0
+               held: !0
```

#### 1144. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21593` → after: `L21683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21683) · [Before (L21593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21593)

```diff
-         }, , , , , , (bb, Lb, Qb) => {
+         }, , , , (PP, JP, RP) => {
```

#### 1145. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21595-L21599` → after: `L21685-L21688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21685-L21688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21685-L21688) · [Before (L21595-L21599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21595-L21599)

```diff
-             b: () => Mb,
-             f: () => xb,
-             j: () => Pb,
-             k: () => eb,
-             l: () => Kb,
+             d: () => rP,
+             h: () => DP,
+             i: () => hP,
+             m: () => iP,
```

#### 1146. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21601` → after: `L21690-L21691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21690-L21691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21690-L21691) · [Before (L21601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21601)

```diff
-             s: () => sb
+             s: () => mP,
+             w: () => nP
```

#### 1147. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21603-L21612` → after: `L21693-L21700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21693-L21700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21693-L21700) · [Before (L21603-L21612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21603-L21612)

```diff
-           var Yb = Qb(430),
-             Vb = Qb(975),
-             Hb = Qb(1047),
-             Sb = Qb(1050),
-             rb = Qb(967),
-             fb = Qb(111),
-             mb = Qb(1150),
-             Ab = Qb(1159),
-             Fb = Qb(1170),
-             wb = Qb(981),
+           var AP = RP(445),
+             fP = RP(963),
+             sP = RP(1051),
+             SP = RP(1054),
+             GP = RP(948),
+             lP = RP(115),
+             wP = RP(1142),
+             IP = RP(1147),
```

#### 1148. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21614-L21619` → after: `L21702-L21709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21702-L21709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21702-L21709) · [Before (L21614-L21619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21614-L21619)

```diff
-             Gb = Qb(40),
-             Tb = Qb(789),
-             kb = Qb(1194),
-             ib = Qb(1187);
-           (0, Fb.j)((0, Ab.h)() ? "guard" : (0, Ab.l)() ? "packsOnly" : null);
-           const ab = !0 === Gb.j.getItem(ib.b);
+             jP = RP(970),
+             vP = RP(1155),
+             yP = RP(36),
+             zP = RP(814),
+             pP = RP(1179),
+             xP = RP(1175);
+           (0, gP.n)((0, IP.f)() ? "guard" : (0, IP.i)() ? "packsOnly" : null);
+           const LP = !0 === yP.h.getItem(xP.c);
```

#### 1149. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21624-L21628` → after: `L21714-L21718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21714-L21718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21714-L21718) · [Before (L21624-L21628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21624-L21628)

```diff
-           const Nb = !kb.b && lb(rb.c.webgl_holdback_v1, ab) && !(Sb.I && !0 === Gb.j.getItem(Tb.G)),
-             sb = Yb.pc && !Nb,
-             xb = Yb.pc && !sb,
-             zb = rb.c.intel_gen9_lite_v1,
-             Pb = lb(zb, ab) || !Sb.I && lb(zb, ab, "wasm_webgpu_default"),
+           const ZP = !pP.e && HP(GP.e.webgl_holdback_v1, LP) && !(SP.B && !0 === yP.h.getItem(zP.Q)),
+             nP = AP.oc && !ZP,
+             DP = AP.oc && !nP,
+             TP = GP.e.intel_gen9_lite_v1,
+             hP = HP(TP, LP) || !SP.B && HP(TP, LP, "wasm_webgpu_default"),
```

#### 1150. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21638-L21639` → after: `L21728-L21729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21728-L21729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21728-L21729) · [Before (L21638-L21639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21638-L21639)

```diff
-                 return !(null !== Vb && Vb >= mb.c) || Vb >= gb
-               }((0, fb.getOperatingSystem)(), navigator.userAgent, (0, Ab.r)(), Xb.f)
+                 return !(null !== fP && fP >= wP.b) || fP >= aP
+               }((0, lP.getOperatingSystem)(), navigator.userAgent, (0, IP.p)(), vP.f)
```

#### 1151. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21648-L21649` → after: `L21738-L21739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21738-L21739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21738-L21739) · [Before (L21648-L21649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21648-L21649)

```diff
-               return Qb ? null : "ipad" !== Lb && "ipad_m" !== Lb ? (0, Hb.f)(bb) : null !== (Yb = (0, mb.i)(bb)) && void 0 !== Yb ? Yb : 27
-             }(navigator.userAgent, (0, wb.b)(), (0, Ab.r)()) : null
+               return RP ? null : "ipad" !== JP && "ipad_m" !== JP ? (0, sP.f)(PP) : null !== (AP = (0, wP.f)(PP)) && void 0 !== AP ? AP : 27
+             }(navigator.userAgent, (0, jP.c)(), (0, IP.p)()) : null
```

#### 1152. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21653-L21654` → after: `L21743-L21744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21743-L21744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21743-L21744) · [Before (L21653-L21654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21653-L21654)

```diff
-             const Lb = rb.c.safari26_lite_v1;
-             return lb(Lb, ab) || !Vb.S.includes(bb) && lb(Lb, ab, "iphone_lite_default") || !ab && Vb.U.includes(bb)
+             const JP = GP.e.safari26_lite_v1;
+             return HP(JP, LP) || !fP.V.includes(PP) && HP(JP, LP, "iphone_lite_default") || !LP && fP.Y.includes(PP)
```

#### 1153. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21658` → after: `L21748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21748) · [Before (L21658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21658)

```diff
-             return Vb.Y.includes(bb) && lb(rb.c.safari27_lite_v1, ab)
+             return fP.Z.includes(PP) && HP(GP.e.safari27_lite_v1, LP)
```

#### 1154. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21663-L21669` → after: `L21754-L21757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21754-L21757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21754-L21757) · [Before (L21663-L21669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21663-L21669)

```diff
-             if ("string" !== typeof Lb) return !1;
-             const Qb = function(bb) {
-               return Object.prototype.hasOwnProperty.call(Vb.db.gpu_class_webgl_v2_bifrost.bucketWeights, bb)
-             }(Lb) ? rb.c.gpu_class_webgl_v2_bifrost : function(bb) {
-               return Object.prototype.hasOwnProperty.call(Vb.db.gpu_class_webgl_v3_adreno6_app.bucketWeights, bb)
-             }(Lb) ? rb.c.gpu_class_webgl_v3_adreno6_app : rb.c.gpu_class_webgl_v1;
-             return lb(Qb, ab, Lb) || !ab && Jb()
+             return "string" === typeof JP && (HP(function(PP) {
+               const JP = OP.find((JP => Object.hasOwn(fP.fb[JP].bucketWeights, PP)));
+               return GP.e[null !== JP && void 0 !== JP ? JP : "gpu_class_webgl_v1"]
+             }(JP), LP, JP) || !LP && YP())
```

#### 1155. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21671` → after: `L21759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21759) · [Before (L21671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21671)

```diff
-         }, , , , (bb, Lb, Qb) => {
+         }, , (PP, JP, RP) => {
```

#### 1156. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21673` → after: `L21761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21761) · [Before (L21673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21673)

```diff
-             c: () => Fb,
+             d: () => gP,
```

#### 1157. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21678-L21680` → after: `L21766-L21768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21766-L21768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21766-L21768) · [Before (L21678-L21680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21678-L21680)

```diff
-             Hb = new RegExp(`^${Vb}$`);
-           new RegExp(`^(?:(?:ios_app_)?${Vb}|webview|(?:${Yb.join("|")})(?:_${Vb})?)$`);
-           var Sb = Qb(114),
+             sP = new RegExp(`^${fP}$`);
+           new RegExp(`^(?:(?:ios_app_)?${fP}|webview|(?:${AP.join("|")})(?:_${fP})?)$`);
+           var SP = RP(118),
```

#### 1158. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21692` → after: `L21780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21780) · [Before (L21692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21692)

```diff
-               if (Hb.test(bb)) return `ios_app_${bb}`;
+               if (sP.test(PP)) return `ios_app_${PP}`;
```

#### 1159. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21700-L21701` → after: `L21788-L21789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21788-L21789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21788-L21789) · [Before (L21700-L21701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21700-L21701)

```diff
-               const Yb = null !== (Qb = null === Lb || void 0 === Lb ? void 0 : Lb.split(".")[0]) && void 0 !== Qb ? Qb : "";
-               return Hb.test(Yb) ? `${bb}_${Yb}` : bb
+               const AP = null !== (RP = null === JP || void 0 === JP ? void 0 : JP.split(".")[0]) && void 0 !== RP ? RP : "";
+               return sP.test(AP) ? `${PP}_${AP}` : PP
```

#### 1160. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21705` → after: `L21793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21793) · [Before (L21705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21705)

```diff
-             return Hb.test(Vb) ? Vb : null
+             return sP.test(fP) ? fP : null
```

#### 1161. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21716` → after: `L21804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21804) · [Before (L21716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21716)

```diff
-             b: () => xb,
+             B: () => aP,
```

#### 1162. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21718-L21719` → after: `L21806-L21807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21806-L21807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21806-L21807) · [Before (L21718-L21719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21718-L21719)

```diff
-             f: () => ob,
-             j: () => jb,
+             g: () => vP,
+             k: () => yP,
```

#### 1163. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21721-L21723` → after: `L21809-L21810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21809-L21810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21809-L21810) · [Before (L21721-L21723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21721-L21723)

```diff
-             o: () => Mb,
-             q: () => Cb,
-             t: () => ub,
+             r: () => hP,
+             v: () => TP,
```

#### 1164. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21725-L21728` → after: `L21812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21812) · [Before (L21725-L21728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21725-L21728)

```diff
-             B: () => cb,
-             C: () => tb,
-             F: () => Wb,
-             I: () => yb
+             y: () => nP
```

#### 1165. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21730-L21788` → after: `L21814-L21817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21814-L21817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21814-L21817) · [Before (L21730-L21788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21730-L21788)

```diff
-           var Yb = Qb(1057),
-             Vb = Qb(1085),
-             Hb = Qb(810),
-             Sb = Qb(1091),
-             rb = Qb(1115),
-             fb = Qb(1122),
-             mb = Qb(1124);
-           var Ab = Qb(1141),
-             Fb = Qb(1060),
-             wb = Qb(1131),
-             Xb = Qb(848),
-             Gb = Qb(1135);
-           const Tb = "wasmClientBucket";
- 
-           function kb(bb, Lb) {
-             var Qb;
- ... (43 more removed lines; see GitHub link above)
+           var AP = RP(1059),
+             fP = RP(1086),
+             sP = RP(1094),
+             SP = RP(1136);
```

#### 1166. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21799` → after: `L21826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21826) · [Before (L21799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21799)

```diff
-             Kb = Vb.d,
+             jP = fP.c,
```

#### 1167. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21808` → after: `L21831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21831) · [Before (L21808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21808)

```diff
-             return "wasm" === Lb || "js" === Lb ? Lb : null
+             return "wasm" === JP || "js" === JP ? JP : null
```

#### 1168. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21812-L21817` → after: `L21835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21835) · [Before (L21812-L21817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21812-L21817)

```diff
-             const Lb = bb.hostname === xb;
-             return {
-               capped: !Lb && null !== bb.surface && bb.bucket >= bb.shareCaps[bb.surface],
-               outsideShare: !Lb && bb.bucket >= (Qb = bb.share, Mb(Qb) ? Qb : lb)
-             };
-             var Qb
+             return !PP || !1
```

#### 1169. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21823-L21824` → after: `L21840-L21841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21840-L21841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21840-L21841) · [Before (L21823-L21824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21823-L21824)

```diff
-             if ("wasm" === Yb) return {
-               client: "wasm",
+             if (null !== JP) return {
+               client: JP,
```

#### 1170. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21827-L21831` → after: `L21844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21844) · [Before (L21827-L21831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21827-L21831)

```diff
-             if (!bb.drawn) return {
-               client: "js",
-               reason: "build"
-             };
-             if ("wasm" === ob(bb.search) && bb.jsClientGpu()) return {
+             if (PP.hostname === lP) return {
```

#### 1171. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21833` → after: `L21846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21846) · [Before (L21833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21833)

```diff
-               reason: "address"
+               reason: "staging"
```

#### 1172. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21835-L21848` → after: `L21848-L21849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21848-L21849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21848-L21849) · [Before (L21835-L21848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21835-L21848)

```diff
-             const Vb = bb.hostname === xb,
-               Hb = null !== bb.surface && "androidApp" !== bb.surface,
-               {
-                 capped: Sb,
-                 outsideShare: rb
-               } = jb(bb),
-               fb = "wasm" === (null === (Lb = bb.rule) || void 0 === Lb ? void 0 : Lb.client) && (!Hb || bb.rule.iosCapOverride);
-             return Sb && !fb ? {
-               client: "js",
-               reason: Hb ? "ios" : "share"
-             } : rb && !fb ? {
-               client: "js",
-               reason: Mb(bb.share) ? "share" : "unknown"
-             } : bb.killsDeclined ? {
+             const RP = PP.oldIos();
+             return null !== RP ? "number" === typeof(AP = PP.share) && Number.isInteger(AP) && AP >= 0 && AP < 100 ? {
```

#### 1173. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21850-L21859` → after: `L21851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21851) · [Before (L21850-L21859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21850-L21859)

```diff
-               reason: "kills"
-             } : "js" === Yb ? {
-               client: "js",
-               reason: "address"
-             } : bb.jsClientGpu() ? {
-               client: "js",
-               reason: "gpu"
-             } : "js" === (null === (Qb = bb.rule) || void 0 === Qb ? void 0 : Qb.client) ? {
-               client: "js",
-               reason: "rule"
+               reason: RP
```

#### 1174. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21862-L21863` → after: `L21854-L21859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21854-L21859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21854-L21859) · [Before (L21862-L21863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21862-L21863)

```diff
-               reason: Sb || rb ? "rule" : Vb ? "staging" : "share"
-             }
+               reason: RP
+             } : {
+               client: "wasm",
+               reason: "share"
+             };
+             var AP
```

#### 1175. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21866-L21875` → after: `L21862-L21863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21862-L21863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21862-L21863) · [Before (L21866-L21875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21866-L21875)

```diff
-           function Eb(bb) {
-             const Lb = window.__bloxdWasmClientShare;
-             if (Mb(Lb)) {
-               try {
-                 null === bb || void 0 === bb || bb.setItem(zb, String(Lb))
-               } catch {}
-               return Lb
-             }
-             const Qb = Number((0, Vb.m)(bb, zb) || NaN);
-             return Mb(Qb) ? Qb : Lb
+           function xP() {
+             return (0, SP.e)() ? Math.min(window.screen.width, window.screen.height) >= 600 ? "oldipad" : "oldios" : null
```

#### 1176. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21878` → after: `L21866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21866) · [Before (L21878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21878)

```diff
-             var bb;
+             const PP = !0;
```

#### 1177. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21884-L21885` → after: `L21872-L21880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21872-L21880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21872-L21880) · [Before (L21884-L21885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21884-L21885)

```diff
-               inputs: null,
-               killsArm: null
+               inputs: null
+             };
+             const JP = {
+               search: window.location.search,
+               hostname: window.location.hostname,
+               drawn: PP,
+               addressPicks: zP(PP),
+               oldIos: xP,
+               share: window.__bloxdWasmClientShare
```

#### 1178. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21928-L21929` → after: `L21884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21884) · [Before (L21928-L21929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21928-L21929)

```diff
-               inputs: lb,
-               killsArm: Ab
+               inputs: JP
```

#### 1179. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21932-L21934` → after: `L21887-L21889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21887-L21889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21887-L21889) · [Before (L21932-L21934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21932-L21934)

```diff
-           rb.b.noteClient(Ob.choice);
-           const Bb = "undefined" !== typeof window && (0, Vb.t)((0, Vb.v)(), gb, Date.now(), Kb),
-             hb = "undefined" !== typeof window && "reload" === (0, Yb.q)(),
+           sP.c.noteClient(LP.choice);
+           const HP = "undefined" !== typeof window && (0, fP.w)((0, fP.x)(), wP, Date.now(), jP),
+             ZP = "undefined" !== typeof window && "reload" === (0, AP.r)(),
```

#### 1180. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21938` → after: `L21893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21893) · [Before (L21938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21938)

```diff
-             const bb = (0, Vb.v)(),
+             const PP = (0, fP.x)(),
```

#### 1181. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21940-L21941` → after: `L21895-L21896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21895-L21896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21895-L21896) · [Before (L21940-L21941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21940-L21941)

```diff
-             if (Bb || (0, Vb.t)(bb, gb, Lb, Kb) || hb && (0, Vb.t)((0, Vb.h)(), Jb, Lb, eb)) return !1;
-             if (!(0, Vb.q)(gb, Lb, Kb)) return !1;
+             if (HP || (0, fP.w)(PP, wP, JP, jP) || ZP && (0, fP.w)((0, fP.j)(), IP, JP, gP)) return !1;
+             if (!(0, fP.s)(wP, JP, jP)) return !1;
```

#### 1182. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21944` → after: `L21899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21899) · [Before (L21944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21944)

```diff
-               null === (Qb = (0, Vb.h)()) || void 0 === Qb || Qb.setItem(Jb, String(Lb))
+               null === (RP = (0, fP.j)()) || void 0 === RP || RP.setItem(IP, String(JP))
```

#### 1183. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21950-L21956` → after: `L21905-L21906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21905-L21906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21905-L21906) · [Before (L21950-L21956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21950-L21956)

```diff
-             cb = Ob.killsArm,
-             yb = "wasm" === qb.client;
- 
-           function Wb() {
-             "wasm" === qb.client && "rule" === qb.reason && (0, Sb.w)("decline")
-           }
-         }, , , , , , , (bb, Lb, Qb) => {
+             aP = "wasm" === TP.client
+         }, , , , , (PP, JP, RP) => {
```

#### 1184. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21961` → after: `L21913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21913) · [Before (L21961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21961)

```diff
-             K: () => qb,
+             J: () => zJ,
```

#### 1185. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21963` → after: `L21915-L21917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21915-L21917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21915-L21917) · [Before (L21963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21963)

```diff
-             M: () => TL,
+             N: () => oP,
+             O: () => XP,
+             P: () => NP,
```

#### 1186. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21967` → after: `L21920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21920) · [Before (L21967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21967)

```diff
-             V: () => Eb,
+             U: () => UP,
```

#### 1187. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21974` → after: `L21924-L21925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21924-L21925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21924-L21925) · [Before (L21974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21974)

```diff
-             g: () => cb,
+             e: () => BP,
+             f: () => CP,
```

#### 1188. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21981-L21982` → after: `L21932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21932) · [Before (L21981-L21982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21981-L21982)

```diff
-             w: () => XL,
-             z: () => SL
+             x: () => SJ
```

#### 1189. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21984-L21988` → after: `L21934-L21935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21934-L21935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21934-L21935) · [Before (L21984-L21988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21984-L21988)

```diff
-           var Yb = Qb(445),
-             Vb = Qb(753),
-             Hb = Qb(1060),
-             Sb = Qb(810),
-             rb = Qb(40),
+           var AP = RP(457),
+             fP = RP(770),
```

#### 1190. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21990` → after: `L21937-L21940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21937-L21940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L21937-L21940) · [Before (L21990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L21990)

```diff
-             mb = Qb(1080);
+             SP = RP(832),
+             GP = RP(36),
+             lP = RP(1070),
+             wP = RP(1077);
```

#### 1191. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22093` → after: `L22043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22043) · [Before (L22093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22093)

```diff
-                 pb = "reload" === Db() ? Lb : {
+                 mP = "reload" === MP() ? JP : {
```

#### 1192. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22138` → after: `L22088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22088) · [Before (L22138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22138)

```diff
-                 } = null !== (bb = null === Qb || void 0 === Qb ? void 0 : Qb.snapshot) && void 0 !== bb ? bb : {};
+                 } = null !== (PP = null === RP || void 0 === RP ? void 0 : RP.snapshot) && void 0 !== PP ? PP : {};
```

#### 1193. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22141` → after: `L22091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22091) · [Before (L22141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22141)

```diff
-                 texturePack: "string" === typeof Yb ? Yb : null
+                 texturePack: "string" === typeof AP ? AP : null
```

#### 1194. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22158` → after: `L22108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22108) · [Before (L22158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22158)

```diff
-             return rb.m.removeItem(Ab), bb
+             return GP.j.removeItem(IP), PP
```

#### 1195. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22164` → after: `L22114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22114) · [Before (L22164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22164)

```diff
-             return rb.j.removeItem(wb), bb
+             return GP.h.removeItem(jP), PP
```

#### 1196. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22169` → after: `L22119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22119) · [Before (L22169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22169)

```diff
-             const bb = rb.j.getItem(wb);
+             const PP = GP.h.getItem(jP);
```

#### 1197. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22177` → after: `L22127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22127) · [Before (L22177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22177)

```diff
-             }(bb) ? bb : null
+             }(PP) ? PP : null
```

#### 1198. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22185` → after: `L22135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22135) · [Before (L22185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22185)

```diff
-             return null === bb || "string" === typeof bb && (0, Yb.Oc)(bb)
+             return null === PP || "string" === typeof PP && (0, AP.ed)(PP)
```

#### 1199. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22189-L22190` → after: `L22139-L22140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22139-L22140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22139-L22140) · [Before (L22189-L22190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22189-L22190)

```diff
-             const bb = rb.m.getItem(Ab);
-             return YL(bb) ? bb : null
+             const PP = GP.j.getItem(IP);
+             return AJ(PP) ? PP : null
```

#### 1200. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22199-L22200` → after: `L22149-L22150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22149-L22150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22149-L22150) · [Before (L22199-L22200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22199-L22200)

```diff
-             const bb = rb.m.getItem(Fb);
-             return Array.isArray(bb) ? bb : []
+             const PP = GP.j.getItem(gP);
+             return Array.isArray(PP) ? PP : []
```

#### 1201. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22204` → after: `L22154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22154) · [Before (L22204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22204)

```diff
-             rb.m.setItem(Fb, [...VL(), bb].slice(-Gb))
+             GP.j.setItem(gP, [...fJ(), PP].slice(-yP))
```

#### 1202. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22224` → after: `L22174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22174) · [Before (L22224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22224)

```diff
-             null === (bb = eb) || void 0 === bb || bb.close(), eb = null, rb.m.removeItem(Ab), rb.j.removeItem(wb)
+             null === (PP = iP) || void 0 === PP || PP.close(), iP = null, GP.j.removeItem(IP), GP.h.removeItem(jP)
```

#### 1203. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22243-L22244` → after: `L22193-L22194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22193-L22194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22193-L22194) · [Before (L22243-L22244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22243-L22244)

```diff
-                 release: String(Vb.e),
-                 build: (0, mb.d)()
+                 release: String(fP.c),
+                 build: (0, wP.e)()
```

#### 1204. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22246` → after: `L22196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22196) · [Before (L22246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22246)

```diff
-             if (rb.m.setItem(Ab, Qb)) {
+             if (GP.j.setItem(IP, RP)) {
```

#### 1205. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22249` → after: `L22199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22199) · [Before (L22249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22249)

```diff
-                 bb.hiddenAt = Qb.visible ? null : null !== (Yb = bb.hiddenAt) && void 0 !== Yb ? Yb : Qb.beatAt;
+                 PP.hiddenAt = RP.visible ? null : null !== (AP = PP.hiddenAt) && void 0 !== AP ? AP : RP.beatAt;
```

#### 1206. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22255` → after: `L22205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22205) · [Before (L22255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22255)

```diff
-                 rb.j.setItem(wb, Vb) || (bb.appCopy = !1, rb.j.removeItem(wb))
+                 GP.h.setItem(jP, fP) || (PP.appCopy = !1, GP.h.removeItem(jP))
```

#### 1207. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22305-L22308` → after: `L22255-L22258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22255-L22258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22255-L22258) · [Before (L22305-L22308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22305-L22308)

```diff
-               deviceMemory: null !== (bb = navigator.deviceMemory) && void 0 !== bb ? bb : null,
-               cores: null !== (Lb = navigator.hardwareConcurrency) && void 0 !== Lb ? Lb : null,
-               jsHeapMiB: Qb ? TL(Qb.QJ) : null,
-               jsHeapLimitMiB: Qb ? TL(Qb.mJ) : null
+               deviceMemory: null !== (PP = navigator.deviceMemory) && void 0 !== PP ? PP : null,
+               cores: null !== (JP = navigator.hardwareConcurrency) && void 0 !== JP ? JP : null,
+               jsHeapMiB: RP ? zJ(RP.IH) : null,
+               jsHeapLimitMiB: RP ? zJ(RP.jH) : null
```

#### 1208. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22329` → after: `L22279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22279) · [Before (L22329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22329)

```diff
-         }, , , (bb, Lb, Qb) => {
+         }, , , , , , , (PP, JP, RP) => {
```

#### 1209. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22337` → after: `L22287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22287) · [Before (L22337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22337)

```diff
-         }, , , , , , (bb, Lb, Qb) => {
+         }, , , , (PP, JP, RP) => {
```

#### 1210. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22349-L22351` → after: `L22299-L22301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22299-L22301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22299-L22301) · [Before (L22349-L22351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22349-L22351)

```diff
-           var Yb = Qb(1060),
-             Vb = Qb(1074),
-             Hb = Qb(40);
+           var AP = RP(1066),
+             fP = RP(1075),
+             sP = RP(36);
```

#### 1211. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22372` → after: `L22322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22322) · [Before (L22372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22372)

```diff
-             let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Hb.m;
+             let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sP.j;
```

#### 1212. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22374-L22376` → after: `L22324-L22326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22324-L22326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22324-L22326) · [Before (L22374-L22376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22374-L22376)

```diff
-               Qb = null !== Lb && (0, Vb.h)(bb, mb),
-               Sb = Qb ? Lb : (0, Yb.d)();
-             (0, Vb.p)(bb, mb, Sb);
+               RP = null !== JP && (0, fP.f)(PP, wP),
+               SP = RP ? JP : (0, AP.d)();
+             (0, fP.k)(PP, wP, SP);
```

#### 1213. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22388` → after: `L22338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22338) · [Before (L22388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22388)

```diff
-             let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Hb.m;
+             let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sP.j;
```

#### 1214. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22390` → after: `L22340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22340) · [Before (L22390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22390)

```diff
-             return null !== Lb && (0, Vb.h)(bb, mb) ? Lb : null
+             return null !== JP && (0, fP.f)(PP, wP) ? JP : null
```

#### 1215. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22394-L22395` → after: `L22344-L22345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22344-L22345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22344-L22345) · [Before (L22394-L22395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22394-L22395)

```diff
-             let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Hb.m;
-             lb(), (0, Vb.l)(Lb, mb);
+             let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sP.j;
+             HP(), (0, fP.h)(JP, wP);
```

#### 1216. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22397` → after: `L22347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22347) · [Before (L22397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22397)

```diff
-               bb() ? (0, Vb.h)(Lb, mb) ? (0, Vb.l)(Lb, mb) : Tb(Lb) : Ab === Qb && lb()
+               PP() ? (0, fP.f)(JP, wP) ? (0, fP.h)(JP, wP) : zP(JP) : IP === RP && HP()
```

#### 1217. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22439` → after: `L22389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22389) · [Before (L22439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22439)

```diff
-         }, , , , , , , , (bb, Lb, Qb) => {
+         }, , , , , (PP, JP, RP) => {
```

#### 1218. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22443-L22444` → after: `L22394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22394) · [Before (L22443-L22444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22443-L22444)

```diff
-             l: () => Sb,
-             p: () => rb
+             k: () => GP
```

#### 1219. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22446` → after: `L22396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22396) · [Before (L22446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22446)

```diff
-           var Yb = Qb(445);
+           var AP = RP(457);
```

#### 1220. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22450` → after: `L22400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22400) · [Before (L22450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22450)

```diff
-             return "string" === typeof Qb && (0, Yb.Oc)(Qb) ? Qb : null
+             return "string" === typeof RP && (0, AP.ed)(RP) ? RP : null
```

#### 1221. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22465` → after: `L22415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22415) · [Before (L22465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22465)

```diff
-         }, , , , , , (bb, Lb, Qb) => {
+         }, , (PP, JP, RP) => {
```

#### 1222. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22468` → after: `L22418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22418) · [Before (L22468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22468)

```diff
-             return null !== (bb = "c6caxy") ? bb : ""
+             return null !== (PP = "i61msn") ? PP : ""
```

#### 1223. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22479` → after: `L22429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22429) · [Before (L22479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22479)

```diff
-             d: () => Yb
+             e: () => AP
```

#### 1224. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22481` → after: `L22431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22431) · [Before (L22481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22481)

```diff
-         }, , , , , (bb, Lb, Qb) => {
+         }, , , , , , , , , (PP, JP, RP) => {
```

#### 1225. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22483` → after: `L22433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22433) · [Before (L22483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22483)

```diff
-             d: () => fb,
+             c: () => lP,
```

#### 1226. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22488-L22490` → after: `L22437-L22440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22437-L22440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22437-L22440) · [Before (L22488-L22490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22488-L22490)

```diff
-             q: () => Fb,
-             t: () => Ab,
-             v: () => mb
+             p: () => SP,
+             s: () => gP,
+             w: () => IP,
+             x: () => wP
```

#### 1227. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22492` → after: `L22442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22442) · [Before (L22492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22492)

```diff
-           var Yb = Qb(753);
+           var AP = RP(770);
```

#### 1228. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22497-L22498` → after: `L22447-L22448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22447-L22448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22447-L22448) · [Before (L22497-L22498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22497-L22498)

```diff
-             const [Hb, fb] = null !== (Lb = null === (Qb = Sb(Vb, bb)) || void 0 === Qb ? void 0 : Qb.split(":")) && void 0 !== Lb ? Lb : [];
-             return Hb === String(Yb.e) && void 0 !== fb ? fb : null
+             const [sP, lP] = null !== (JP = null === (RP = SP(fP, PP)) || void 0 === RP ? void 0 : RP.split(":")) && void 0 !== JP ? JP : [];
+             return sP === String(AP.c) && void 0 !== lP ? lP : null
```

#### 1229. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22504` → after: `L22454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22454) · [Before (L22504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22504)

```diff
-               null === Qb || void 0 === Qb || Qb.setItem(bb, `${String(Yb.e)}:${Lb}`)
+               null === RP || void 0 === RP || RP.setItem(PP, `${String(AP.c)}:${JP}`)
```

#### 1230. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22511` → after: `L22461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22461) · [Before (L22511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22511)

```diff
-               return null !== (Qb = null === bb || void 0 === bb ? void 0 : bb.getItem(Lb)) && void 0 !== Qb ? Qb : null
+               return null !== (RP = null === PP || void 0 === PP ? void 0 : PP.getItem(JP)) && void 0 !== RP ? RP : null
```

#### 1231. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22536` → after: `L22486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22486) · [Before (L22536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22536)

```diff
-             const Hb = Number(null !== (Vb = Sb(bb, Lb)) && void 0 !== Vb ? Vb : NaN);
+             const sP = Number(null !== (fP = SP(PP, JP)) && void 0 !== fP ? fP : NaN);
```

#### 1232. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22549` → after: `L22499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22499) · [Before (L22549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22549)

```diff
-         }, , , , , , (bb, Lb, Qb) => {
+         }, , , , , , , , (PP, JP, RP) => {
```

#### 1233. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22551` → after: `L22501-L22622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22501-L22622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22501-L22622) · [Before (L22551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22551)

```diff
-             e: () => Nb,
+             c: () => vP
+           });
+           var AP = RP(1122),
+             fP = RP(1102);
+ 
+           function sP(PP) {
+             return [...null === PP.client ? [] : [{
+               setting: "client",
+               value: PP.client
+             }], ...null === PP.renderer ? [] : [{
+               setting: "renderer",
+               value: PP.renderer
+             }], ...Object.entries(PP.clientOptions).map((PP => {
+               let [JP, RP] = PP;
+               return {
+                 setting: JP,
+ ... (106 more added lines; see GitHub link above)
```

#### 1234. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22556-L22560` → after: `L22629-L22630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22629-L22630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22629-L22630) · [Before (L22556-L22560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22556-L22560)

```diff
-             r: () => Fb,
-             t: () => Ab,
-             w: () => Tb,
-             x: () => Gb,
-             z: () => Xb
+             q: () => yP,
+             u: () => vP
```

#### 1235. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22562-L22565` → after: `L22632-L22635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22632-L22635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22632-L22635) · [Before (L22562-L22565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22562-L22565)

```diff
-           var Yb, Vb = Qb(1094),
-             Hb = Qb(1109),
-             Sb = Qb(885),
-             rb = Qb(1085);
+           var AP, fP = RP(1106),
+             sP = RP(1131),
+             SP = RP(886),
+             GP = RP(1086);
```

#### 1236. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22581-L22582` → after: `L22651-L22652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22651-L22652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22651-L22652) · [Before (L22581-L22582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22581-L22582)

```diff
-             } = Qb, fb = (0, Vb.d)(Yb);
-             return null === fb || Lb >= fb.expMs || null !== Sb && "string" !== typeof Sb || null !== rb && !Hb.d.includes(rb) ? null : {
+             } = RP, lP = (0, fP.b)(AP);
+             return null === lP || JP >= lP.expMs || null !== SP && "string" !== typeof SP || null !== GP && !sP.b.includes(GP) ? null : {
```

#### 1237. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22588-L22589` → after: `L22658-L22659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22658-L22659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22658-L22659) · [Before (L22588-L22589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22588-L22589)

```diff
-           const Ab = mb((0, rb.m)((0, rb.h)(), fb), Date.now()),
-             Fb = null !== (Yb = null === Ab || void 0 === Ab ? void 0 : Ab.claim) && void 0 !== Yb ? Yb : null,
+           const IP = wP((0, GP.p)((0, GP.j)(), lP), Date.now()),
+             gP = null !== (AP = null === IP || void 0 === IP ? void 0 : IP.claim) && void 0 !== AP ? AP : null,
```

#### 1238. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22593` → after: `L22663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22663) · [Before (L22593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22593)

```diff
-             const Lb = (0, rb.h)();
+             const JP = (0, GP.j)();
```

#### 1239. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22602` → after: `L22672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22672) · [Before (L22602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22602)

```diff
-             return mb((0, rb.m)((0, rb.h)(), fb), Date.now())
+             return wP((0, GP.p)((0, GP.j)(), lP), Date.now())
```

#### 1240. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22624` → after: `L22686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22686) · [Before (L22624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22624)

```diff
-             return null !== (bb = null === Lb || void 0 === Lb ? void 0 : Lb.arm.renderer) && void 0 !== bb ? bb : null
+             return null !== (PP = null === JP || void 0 === JP ? void 0 : JP.arm.renderer) && void 0 !== PP ? PP : null
```

#### 1241. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22630` → after: `L22692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22692) · [Before (L22630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22630)

```diff
-             return null !== (Lb = null === Qb || void 0 === Qb ? void 0 : Qb.arm.clientOptions[bb]) && void 0 !== Lb ? Lb : null
+             return null !== (JP = null === RP || void 0 === RP ? void 0 : RP.arm.clientOptions[PP]) && void 0 !== JP ? JP : null
```

#### 1242. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22640` → after: `L22702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22702) · [Before (L22640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22640)

```diff
-               abTestName: Sb.xb.diagRule,
+               abTestName: SP.Mb.diagRule,
```

#### 1243. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22643` → after: `L22705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22705) · [Before (L22643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22643)

```diff
-               abTestName: Sb.xb.diagArm,
+               abTestName: SP.Mb.diagArm,
```

#### 1244. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22646` → after: `L22708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22708) · [Before (L22646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22646)

```diff
-               abTestName: Sb.xb.diagClaim,
+               abTestName: SP.Mb.diagClaim,
```

#### 1245. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22650` → after: `L22712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22712) · [Before (L22650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22650)

```diff
-         }, , , (bb, Lb, Qb) => {
+         }, , , , (PP, JP, RP) => {
```

#### 1246. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22652` → after: `L22714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22714) · [Before (L22652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22652)

```diff
-             d: () => Fb
+             b: () => gP
```

#### 1247. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22654-L22655` → after: `L22716-L22717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22716-L22717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22716-L22717) · [Before (L22654-L22655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22654-L22655)

```diff
-           var Yb = Qb(872),
-             Vb = Qb(1098);
+           var AP = RP(878),
+             fP = RP(1115);
```

#### 1248. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22657-L22658` → after: `L22719-L22720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22719-L22720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22719-L22720) · [Before (L22657-L22658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22657-L22658)

```diff
-           (0, Vb.n)(Yb.j);
-           var Sb = Qb(1101);
+           (0, fP.l)(AP.p);
+           var SP = RP(1122);
```

#### 1249. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22663` → after: `L22725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22725) · [Before (L22663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22663)

```diff
-             const Lb = Object.keys(Sb.d);
+             const JP = Object.keys(SP.f);
```

#### 1250. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22667` → after: `L22729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22729) · [Before (L22667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22667)

```diff
-               const Lb = bb.oneOf(Yb, Sb.d[Yb].values);
+               const JP = PP.oneOf(AP, SP.f[AP].values);
```

#### 1251. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22676` → after: `L22738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22738) · [Before (L22676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22676)

```diff
-               armId: null !== Lb && void 0 !== Lb ? Lb : bb.string("armId", fb),
+               armId: null !== JP && void 0 !== JP ? JP : PP.string("armId", lP),
```

#### 1252. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22678` → after: `L22740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22740) · [Before (L22678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22678)

```diff
-               topics: null !== (Yb = bb.list("topics", Sb.g, Sb.g.length, 0)) && void 0 !== Yb ? Yb : [],
+               topics: null !== (AP = PP.list("topics", SP.m, SP.m.length, 0)) && void 0 !== AP ? AP : [],
```

#### 1253. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22680` → after: `L22742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22742) · [Before (L22680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22680)

```diff
-               renderer: bb.oneOf("renderer", Sb.k),
+               renderer: PP.oneOf("renderer", SP.n),
```

#### 1254. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22687` → after: `L22749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22749) · [Before (L22687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22687)

```diff
-             if (!(0, Vb.g)(bb)) return null;
+             if (!(0, fP.e)(PP)) return null;
```

#### 1255. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22689` → after: `L22751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22751) · [Before (L22689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22689)

```diff
-               Yb = new Vb.e(bb, "", Qb);
+               AP = new fP.c(PP, "", RP);
```

#### 1256. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22695` → after: `L22757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22757) · [Before (L22695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22695)

```diff
-               perClientLines: Yb.whole("perClientLines", 1, Sb.f),
+               perClientLines: AP.whole("perClientLines", 1, SP.i),
```

#### 1257. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22701` → after: `L22763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22763) · [Before (L22701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22701)

```diff
-         }, , , , (bb, Lb, Qb) => {
+         }, , , , , , , , , (PP, JP, RP) => {
```

#### 1258. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22704-L22706` → after: `L22767-L22768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22767-L22768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22767-L22768) · [Before (L22704-L22706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22704-L22706)

```diff
-             g: () => Vb,
-             k: () => Hb,
-             n: () => Sb
+             h: () => sP,
+             l: () => SP
```

#### 1259. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22708` → after: `L22770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22770) · [Before (L22708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22708)

```diff
-           var Yb = Qb(877);
+           var AP = RP(882);
```

#### 1260. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22719` → after: `L22781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22781) · [Before (L22719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22719)

```diff
-             return bb.filter((bb => bb !== Yb.i))
+             return PP.filter((PP => PP !== AP.l))
```

#### 1261. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22726` → after: `L22788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22788) · [Before (L22726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22726)

```diff
-               this.errors.push(`${this.where}${bb}`)
+               this.errors.push(`${this.where}${PP}`)
```

#### 1262. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22729` → after: `L22791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22791) · [Before (L22729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22729)

```diff
-               for (const Lb of Object.keys(this.fields)) bb.includes(Lb) || this.fail(`unknown field ${JSON.stringify(Lb)}`)
+               for (const JP of Object.keys(this.fields)) PP.includes(JP) || this.fail(`unknown field ${JSON.stringify(JP)}`)
```

#### 1263. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22736-L22737` → after: `L22798-L22799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22798-L22799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22798-L22799) · [Before (L22736-L22737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22736-L22737)

```diff
-               const Vb = null !== (Yb = this.fields[bb]) && void 0 !== Yb ? Yb : Qb;
-               return "string" === typeof Vb && Lb.test(Vb) ? Vb : (this.fail(`${bb} must be a string matching ${String(Lb)}`), "")
+               const fP = null !== (AP = this.fields[PP]) && void 0 !== AP ? AP : RP;
+               return "string" === typeof fP && JP.test(fP) ? fP : (this.fail(`${PP} must be a string matching ${String(JP)}`), "")
```

#### 1264. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22741` → after: `L22803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22803) · [Before (L22741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22741)

```diff
-               const Hb = null !== (Vb = this.fields[bb]) && void 0 !== Vb ? Vb : Yb;
+               const sP = null !== (fP = this.fields[PP]) && void 0 !== fP ? fP : AP;
```

#### 1265. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22744` → after: `L22806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22806) · [Before (L22744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22744)

```diff
-               }(Hb, Lb, Qb) ? Hb : (this.fail(`${bb} must be a whole number from ${Lb} to ${Qb}`), Lb)
+               }(sP, JP, RP) ? sP : (this.fail(`${PP} must be a whole number from ${JP} to ${RP}`), JP)
```

#### 1266. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22748` → after: `L22810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22810) · [Before (L22748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22748)

```diff
-               return null === (null !== (Yb = this.fields[bb]) && void 0 !== Yb ? Yb : null) ? null : this.whole(bb, Lb, Qb)
+               return null === (null !== (AP = this.fields[PP]) && void 0 !== AP ? AP : null) ? null : this.whole(PP, JP, RP)
```

#### 1267. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22753` → after: `L22815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22815) · [Before (L22753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22753)

```diff
-               void 0 !== Lb && this.fail(`${bb} must be true or false`)
+               void 0 !== JP && this.fail(`${PP} must be true or false`)
```

#### 1268. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22758` → after: `L22820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22820) · [Before (L22758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22758)

```diff
-               return Hb(Lb, Yb) ? Yb : ((Qb || void 0 !== Yb && null !== Yb) && this.fail(`${bb} must be one of ${Lb.join(", ")}`), null)
+               return sP(JP, AP) ? AP : ((RP || void 0 !== AP && null !== AP) && this.fail(`${PP} must be one of ${JP.join(", ")}`), null)
```

#### 1269. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22767-L22768` → after: `L22829-L22830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22829-L22830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22829-L22830) · [Before (L22767-L22768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22767-L22768)

```diff
-                 const Vb = Lb instanceof RegExp ? `strings matching ${String(Lb)}` : `values from ${Lb.join(", ")}`;
-                 this.fail(`${bb} must be a list of ${Yb} to ${Qb} distinct ${Vb}`)
+                 const fP = JP instanceof RegExp ? `strings matching ${String(JP)}` : `values from ${JP.join(", ")}`;
+                 this.fail(`${PP} must be a list of ${AP} to ${RP} distinct ${fP}`)
```

#### 1270. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22784` → after: `L22846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22846) · [Before (L22784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22784)

```diff
-               this.fail(`${bb} must be {min?, max?}, numbers with min no more than max`)
+               this.fail(`${PP} must be {min?, max?}, numbers with min no more than max`)
```

#### 1271. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22789-L22790` → after: `L22851-L22852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22851-L22852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22851-L22852) · [Before (L22789-L22790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22789-L22790)

```diff
-               const Yb = null !== (Lb = this.fields[bb]) && void 0 !== Lb ? Lb : Qb ? null : {};
-               return Vb(Yb) || this.fail(`${bb} must be an object`), new rb(Vb(Yb) ? Yb : {}, `${this.where}${bb}.`, this.errors)
+               const AP = null !== (JP = this.fields[PP]) && void 0 !== JP ? JP : RP ? null : {};
+               return fP(AP) || this.fail(`${PP} must be an object`), new GP(fP(AP) ? AP : {}, `${this.where}${PP}.`, this.errors)
```

#### 1272. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22794` → after: `L22856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22856) · [Before (L22794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22794)

```diff
-               return !Array.isArray(Yb) || Yb.length < Lb || Yb.length > Qb || !Yb.every(Vb) ? (this.fail(`${bb} must be a list of ${Lb} to ${Qb} objects`), []) : Yb.map(((Lb, Qb) => new rb(Lb, `${this.where}${bb}[${Qb}].`, this.errors)))
+               return !Array.isArray(AP) || AP.length < JP || AP.length > RP || !AP.every(fP) ? (this.fail(`${PP} must be a list of ${JP} to ${RP} objects`), []) : AP.map(((JP, RP) => new GP(JP, `${this.where}${PP}[${RP}].`, this.errors)))
```

#### 1273. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22797` → after: `L22859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22859) · [Before (L22797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22797)

```diff
-         }, , , (bb, Lb, Qb) => {
+         }, , , , , , , (PP, JP, RP) => {
```

#### 1274. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22802-L22803` → after: `L22863-L22865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22863-L22865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22863-L22865) · [Before (L22802-L22803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22802-L22803)

```diff
-             g: () => Yb,
-             k: () => Vb
+             i: () => SP,
+             m: () => AP,
+             n: () => fP
```

#### 1275. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22825-L23048` → after: `L22887-L22900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22887-L22900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22887-L22900) · [Before (L22825-L23048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L22825-L23048)

```diff
-                 renderer: "lite",
-                 values: ["off", "on"]
-               },
-               instancedTerrain: {
-                 renderer: "webgl2",
-                 values: ["0", "1"]
-               },
-               lifeformFold: {
-                 renderer: "webgl2",
-                 values: ["0", "1"]
-               },
-               framePacing: {
-                 renderer: "lite",
-                 values: ["0", "8"]
-               }
-             },
- ... (208 more removed lines; see GitHub link above)
+                 renderer: "lite",
+                 values: ["off", "on"]
+               },
+               instancedTerrain: {
+                 renderer: "webgl2",
+                 values: ["0", "1"]
+               },
+               lifeformFold: {
+                 renderer: "webgl2",
+                 values: ["0", "1"]
+               },
+               framePacing: {
+                 renderer: "lite",
+                 values: ["0", "8"]
```

#### 1276. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23050-L23059` → after: `L22902-L22905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22902-L22905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22902-L22905) · [Before (L23050-L23059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23050-L23059)

```diff
-             } catch {
-               return null
-             }
-           }
-         }, , , , (bb, Lb, Qb) => {
-           function Yb(bb) {
-             let Lb = 2166136261;
-             for (let Qb = 0; Qb < bb.length; Qb++) Lb = Math.imul(Lb ^ bb.charCodeAt(Qb), 16777619);
-             return Lb = Math.imul(Lb ^ Lb >>> 16, 2246822507), Lb = Math.imul(Lb ^ Lb >>> 13, 3266489909), (Lb ^ Lb >>> 16) >>> 0
-           }
+             },
+             SP = 5e3,
+             GP = /^[0-9a-f]{16}$/
+         }, , , , , , , , , (PP, JP, RP) => {
```

#### 1277. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23062-L23063` → after: `L22909-L22912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22909-L22912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22909-L22912) · [Before (L23062-L23063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23062-L23063)

```diff
-           })
-         }, , , , , , (bb, Lb, Qb) => {
+           });
+           const AP = "/index/diag/match",
+             fP = ["webgpuLoss", "decline", "pageKill", "reloadOntoJs", "noTerrain"]
+         }, , , , , (PP, JP, RP) => {
```

#### 1278. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23065-L23067` → after: `L22914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22914) · [Before (L23065-L23067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23065-L23067)

```diff
-             b: () => rb,
-             e: () => Vb,
-             i: () => Sb
+             e: () => fP
```

#### 1279. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23069-L23080` → after: `L22916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22916) · [Before (L23069-L23080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23069-L23080)

```diff
-           const Yb = "wqMm7LRJ1jI9sp9B6bWKtsw3fJ7j";
- 
-           function Vb(bb) {
-             let Lb = "";
-             return Lb += bb[26], Lb += Yb[9], Lb += bb[10], Lb += Yb[24], Lb += bb[15], Lb += Yb[23], Lb += Yb[19], Lb += Yb[16], Lb += Yb[7], Lb += bb[4], Lb += bb[12], Lb += Yb[11], Lb += Yb[3], Lb += bb[31], Lb += bb[27], Lb += bb[9], Lb += bb[29], Lb += bb[7], Lb += bb[16], L … [truncated]
-           }
-           const Hb = "-OUv0hdWLNE4_EvgagxGBAuuxA5zKtG_kc2KXpv-DupjG-OugR56GFbhNcz0WCQx3Mg7hm-4xA45nErR8275n2PDPQcDclD9mRRgyIAAigWD6xHFj3pSSJwo5XkPpRg3Fg9vEoD7KdcfwXva0SM6CspiVn4IzwFv_PrHcZS7LVXuNSBgC58QHGKxUAS";
- 
-           function Sb(bb, Lb, Qb) {
-             let Yb = "";
-             return Yb += Hb[30], Yb += Lb[17], Yb += Hb[12], Yb += Hb[129], Yb += Hb[11], Yb += Hb[132], Yb += Hb[6], Yb += Hb[176], Yb += Qb[19], Yb += Lb[16], Yb += Hb[65], Yb += Hb[45], Yb += Hb[67], Yb += Lb[4], Yb += Hb[86], Yb += Lb[0], Yb += bb[1], Yb += Hb[146], Yb += Hb[ … [truncated]
-           }
+           var AP = RP(115);
```

#### 1280. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23082-L23093` → after: `L22918-L22919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22918-L22919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22918-L22919) · [Before (L23082-L23093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23082-L23093)

```diff
-           function rb(bb) {
-             if (!bb || 250 !== bb.length) return null;
-             let Lb = "";
-             if (Lb += bb[221], Lb += bb[18], Lb += bb[226], Lb += bb[209], Lb += bb[139], Lb += bb[150], Lb += bb[6], Lb += bb[53], Lb += bb[181], Lb += bb[86], Lb += bb[83], Lb += bb[4], Lb += bb[2], Lb += bb[178], Lb += bb[202], Lb += bb[228], Lb += bb[38], Lb += bb[174], Lb += … [truncated]
-             let Qb = "",
-               Yb = "",
-               Vb = "";
-             return Qb += bb[95], Qb += bb[16], Qb += bb[46], Qb += bb[198], Qb += bb[195], Qb += bb[196], Qb += bb[132], Qb += bb[72], Qb += bb[201], Qb += bb[215], Qb += bb[26], Qb += bb[113], Qb += bb[110], Qb += bb[77], Qb += bb[25], Qb += bb[73], Qb += bb[210], Qb += bb[241], … [truncated]
-               x: Qb,
-               y: Yb,
-               z: Vb
-             }
+           function fP() {
+             return "undefined" !== typeof HTMLElement && "ios" === (0, AP.pageOperatingSystem)() && !("popover" in HTMLElement.prototype)
```

#### 1281. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23095` → after: `L22921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22921) · [Before (L23095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23095)

```diff
-         }, , , , , , , , , (bb, Lb, Qb) => {
+         }, , , , , , (PP, JP, RP) => {
```

#### 1282. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23101-L23103` → after: `L22927-L22929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22927-L22929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22927-L22929) · [Before (L23101-L23103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23101-L23103)

```diff
-             c: () => Vb,
-             g: () => Yb,
-             i: () => Hb
+             b: () => fP,
+             d: () => AP,
+             f: () => sP
```

#### 1283. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23109` → after: `L22935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22935) · [Before (L23109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23109)

```diff
-             const Sb = null !== (Lb = null !== (Qb = Yb(bb)) && void 0 !== Qb ? Qb : null === (Hb = /\bVersion\/(\d+)/.exec(bb)) || void 0 === Hb ? void 0 : Hb[1]) && void 0 !== Lb ? Lb : null,
+             const SP = null !== (JP = null !== (RP = AP(PP)) && void 0 !== RP ? RP : null === (sP = /\bVersion\/(\d+)/.exec(PP)) || void 0 === sP ? void 0 : sP[1]) && void 0 !== JP ? JP : null,
```

#### 1284. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23113` → after: `L22939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22939) · [Before (L23113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23113)

```diff
-         }, , , , , , , , , (bb, Lb, Qb) => {
+         }, , , , , (PP, JP, RP) => {
```

#### 1285. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23116-L23120` → after: `L22942-L22946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22942-L22946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22942-L22946) · [Before (L23116-L23120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23116-L23120)

```diff
-             h: () => Gb,
-             l: () => kb,
-             n: () => Tb,
-             r: () => wb,
-             v: () => ib
+             f: () => yP,
+             i: () => pP,
+             m: () => zP,
+             p: () => jP,
+             t: () => xP
```

#### 1286. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23122-L23125` → after: `L22948-L22951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22948-L22951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22948-L22951) · [Before (L23122-L23125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23122-L23125)

```diff
-           var Yb = Qb(967),
-             Vb = Qb(111),
-             Hb = Qb(1150),
-             Sb = Qb(1161);
+           var AP = RP(948),
+             fP = RP(115),
+             sP = RP(1142),
+             SP = RP(1155);
```

#### 1287. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23140` → after: `L22966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22966) · [Before (L23140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23140)

```diff
-             const Vb = (0, Hb.i)(Lb);
+             const fP = (0, sP.f)(JP);
```

#### 1288. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23158` → after: `L22984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L22984) · [Before (L23158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23158)

```diff
-               return Xb() && (bb = (0, Vb.getOperatingSystem)(), Lb = navigator.userAgent, Qb = wb(), Hb = Sb.f, rb = Yb.c.ios26_app_webgpu_hold_v1, Ab(bb, Lb, Qb, Hb) || "webgl_hold" === rb && Fb(bb, Qb, Hb))
+               return vP() && (PP = (0, fP.getOperatingSystem)(), JP = navigator.userAgent, RP = jP(), sP = SP.f, GP = AP.e.ios26_app_webgpu_hold_v1, IP(PP, JP, RP, sP) || "webgl_hold" === GP && gP(PP, RP, sP))
```

#### 1289. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23174` → after: `L23000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23000) · [Before (L23174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23174)

```diff
-             return "webgpu_packs_paused" === Yb.c.ios26_app_webgpu_hold_v1 && Tb()
+             return "webgpu_packs_paused" === AP.e.ios26_app_webgpu_hold_v1 && zP()
```

#### 1290. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23180` → after: `L23006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23006) · [Before (L23180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23180)

```diff
-         }, , (bb, Lb, Qb) => {
+         }, , , , , , , , (PP, JP, RP) => {
```

#### 1291. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23182` → after: `L23008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23008) · [Before (L23182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23182)

```diff
-             d: () => ib,
+             c: () => xP,
```

#### 1292. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23184-L23185` → after: `L23010-L23011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23010-L23011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23010-L23011) · [Before (L23184-L23185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23184-L23185)

```diff
-             g: () => Pb,
-             h: () => gb
+             h: () => hP,
+             i: () => aP
```

#### 1293. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23187-L23192` → after: `L23013-L23018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23013-L23018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23013-L23018) · [Before (L23187-L23192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23187-L23192)

```diff
-           var Yb = Qb(885),
-             Vb = Qb(1098),
-             Hb = Qb(111),
-             Sb = Qb(810),
-             rb = Qb(116),
-             fb = Qb(40);
+           var AP = RP(886),
+             fP = RP(1115),
+             sP = RP(115),
+             SP = RP(832),
+             GP = RP(127),
+             lP = RP(36);
```

#### 1294. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23204-L23205` → after: `L23030-L23031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23030-L23031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23030-L23031) · [Before (L23204-L23205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23204-L23205)

```diff
-             } = null !== bb && void 0 !== bb ? bb : {};
-             return "string" === typeof Lb && Yb.s.test(Lb) && Number.isSafeInteger(Qb) && Qb > 0
+             } = null !== PP && void 0 !== PP ? PP : {};
+             return "string" === typeof JP && AP.n.test(JP) && Number.isSafeInteger(RP) && RP > 0
```

#### 1295. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23214` → after: `L23040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23040) · [Before (L23214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23214)

```diff
-                 return rb.currentUrl.removeSearchParam(mb), rb.currentUrl.removeSearchParam(Ab), (0, Hb.isMobileApp)() && Tb(bb) ? (fb.m.setItem(wb, bb), bb) : (console.warn("Ignoring a mobile app install the analytics server would reject, or passed outside the apps", bb), null)
+                 return GP.currentUrl.removeSearchParam(wP), GP.currentUrl.removeSearchParam(IP), (0, sP.isMobileApp)() && zP(PP) ? (lP.j.setItem(jP, PP), PP) : (console.warn("Ignoring a mobile app install the analytics server would reject, or passed outside the apps", PP), null)
```

#### 1296. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23216-L23217` → after: `L23042-L23043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23042-L23043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23042-L23043) · [Before (L23216-L23217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23216-L23217)

```diff
-               const bb = fb.m.getItem(wb);
-               return (0, Hb.isMobileApp)() && Tb(bb) ? bb : null
+               const PP = lP.j.getItem(jP);
+               return (0, sP.isMobileApp)() && zP(PP) ? PP : null
```

#### 1297. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23222` → after: `L23048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23048) · [Before (L23222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23222)

```diff
-                 return rb.currentUrl.removeSearchParam(Fb), "mobileIos" === Sb.siteUsed && Gb.test(bb) ? (fb.m.setItem(Xb, bb), bb) : (console.warn("Ignoring an iOS version that isn't one, or passed outside the iOS app", bb), null)
+                 return GP.currentUrl.removeSearchParam(gP), "mobileIos" === SP.siteUsed && yP.test(PP) ? (lP.j.setItem(vP, PP), PP) : (console.warn("Ignoring an iOS version that isn't one, or passed outside the iOS app", PP), null)
```

#### 1298. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23224-L23225` → after: `L23050-L23051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23050-L23051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23050-L23051) · [Before (L23224-L23225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23224-L23225)

```diff
-               const bb = fb.m.getItem(Xb);
-               return "mobileIos" === Sb.siteUsed && "string" === typeof bb && Gb.test(bb) ? bb : null
+               const PP = lP.j.getItem(vP);
+               return "mobileIos" === SP.siteUsed && "string" === typeof PP && yP.test(PP) ? PP : null
```

#### 1299. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23237` → after: `L23063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23063) · [Before (L23237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23237)

```diff
-             return null === bb ? null : (0, Vb.k)(lb, bb) ? bb : (console.warn("Ignoring an unknown renderer gone reason from the app", bb), null)
+             return null === PP ? null : (0, fP.h)(HP, PP) ? PP : (console.warn("Ignoring an unknown renderer gone reason from the app", PP), null)
```

#### 1300. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23244` → after: `L23070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23070) · [Before (L23244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23244)

```diff
-             return (0, Vb.k)(Nb, Qb) ? {
+             return (0, fP.h)(ZP, RP) ? {
```

#### 1301. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23259` → after: `L23085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23085) · [Before (L23259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23259)

```diff
-         }, , , , , , , , , (bb, Lb, Qb) => {
+         }, , , , , , (PP, JP, RP) => {
```

#### 1302. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23263-L23264` → after: `L23088-L23090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23088-L23090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23088-L23090) · [Before (L23263-L23264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23263-L23264)

```diff
-             g: () => ab,
-             j: () => Tb
+             i: () => xP,
+             j: () => LP,
+             n: () => zP
```

#### 1303. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23266-L23269` → after: `L23092-L23095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23092-L23095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23092-L23095) · [Before (L23266-L23269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23266-L23269)

```diff
-           var Yb = Qb(430),
-             Vb = Qb(1179),
-             Hb = Qb(40),
-             Sb = Qb(1187);
+           var AP = RP(445),
+             fP = RP(1170),
+             sP = RP(36),
+             SP = RP(1175);
```

#### 1304. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23276` → after: `L23102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23102) · [Before (L23276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23276)

```diff
-             return bb ? (Vb = Lb, Ab.includes(Vb) ? Lb : Qb ? Yb ? "bothNoticeDue" : "packNoticeDue" : Yb ? "webGpuNoticeDue" : null) : null;
+             return PP ? (fP = JP, IP.includes(fP) ? JP : RP ? AP ? "bothNoticeDue" : "packNoticeDue" : AP ? "webGpuNoticeDue" : null) : null;
```

#### 1305. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23283` → after: `L23109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23109) · [Before (L23283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23283)

```diff
-             return "packsOnly" === bb ? fb : rb
+             return "packsOnly" === PP ? lP : GP
```

#### 1306. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23290-L23293` → after: `L23116-L23119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23116-L23119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23116-L23119) · [Before (L23290-L23293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23290-L23293)

```diff
-                 Qb = Hb.j.getItem(Lb),
-                 rb = "guard" === bb && (!0 === Hb.j.getItem(Yb.qc) || !0 === Hb.j.getItem(Sb.b)),
-                 fb = !(!0 === Hb.j.getItem(mb)) && !0 === Hb.j.getItem(Vb.e);
-               wb = Fb(null !== bb, Qb, fb, rb), null !== wb && wb !== Qb && ("guard" === bb && (Hb.j.removeItem(Yb.qc), Hb.j.removeItem(Sb.b)), Hb.j.setItem(Lb, wb))
+                 RP = sP.h.getItem(JP),
+                 GP = "guard" === PP && (!0 === sP.h.getItem(AP.sc) || !0 === sP.h.getItem(SP.c)),
+                 lP = !(!0 === sP.h.getItem(wP)) && !0 === sP.h.getItem(fP.b);
+               jP = gP(null !== PP, RP, lP, GP), null !== jP && jP !== RP && ("guard" === PP && (sP.h.removeItem(AP.sc), sP.h.removeItem(SP.c)), sP.h.setItem(JP, jP))
```

#### 1307. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23309` → after: `L23135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23135) · [Before (L23309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23309)

```diff
-             null !== bb && ("webGpu" !== bb && Hb.j.setItem(mb, !0), wb = "paused", Hb.j.setItem(Gb(Xb), wb))
+             null !== PP && ("webGpu" !== PP && sP.h.setItem(wP, !0), jP = "paused", sP.h.setItem(yP(vP), jP))
```

#### 1308. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23313` → after: `L23139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23139) · [Before (L23313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23313)

```diff
-             e: () => Yb
+             b: () => AP
```

#### 1309. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23316` → after: `L23142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23142) · [Before (L23316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23316)

```diff
-         }, , , , , , , , (bb, Lb, Qb) => {
+         }, , , , , (PP, JP, RP) => {
```

#### 1310. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23318` → after: `L23144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23144) · [Before (L23318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23318)

```diff
-             b: () => Yb
+             c: () => AP
```

#### 1311. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23321` → after: `L23147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23147) · [Before (L23321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23321)

```diff
-         }, , , , , , , (bb, Lb, Qb) => {
+         }, , , , (PP, JP, RP) => {
```

#### 1312. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23323` → after: `L23149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23149) · [Before (L23323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23323)

```diff
-             b: () => Vb
+             e: () => fP
```

#### 1313. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23325-L23326` → after: `L23151-L23152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23151-L23152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23151-L23152) · [Before (L23325-L23326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23325-L23326)

```diff
-           var Yb = Qb(1201);
-           const Vb = "undefined" !== typeof navigator && (Hb = navigator.userAgent, (0, Yb.d)(Hb));
+           var AP = RP(1012);
+           const fP = "undefined" !== typeof navigator && (sP = navigator.userAgent, (0, AP.f)(sP));
```

#### 1314. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23328-L23335` → after: `L23154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23154) · [Before (L23328-L23335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23328-L23335)

```diff
-         }, , , , , , , (bb, Lb, Qb) => {
-           function Yb(bb) {
-             return bb.includes("Firefox/")
-           }
-           Qb.d(Lb, {
-             d: () => Yb
-           })
-         }, , , (bb, Lb, Qb) => {
+         }, , (PP, JP, RP) => {
```

#### 1315. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23337` → after: `L23156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23156) · [Before (L23337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23337)

```diff
-             e: () => Yb
+             b: () => AP
```

#### 1316. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23344` → after: `L23163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23163) · [Before (L23344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23344)

```diff
-         }, , , (bb, Lb, Qb) => {
+         }, , , , , (PP, JP, RP) => {
```

#### 1317. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23348-L23349` → after: `L23167-L23168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23167-L23168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23167-L23168) · [Before (L23348-L23349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23348-L23349)

```diff
-             g: () => Hb,
-             i: () => Vb
+             j: () => sP,
+             n: () => fP
```

#### 1318. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23355` → after: `L23174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23174) · [Before (L23355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23355)

```diff
-         }, , , , , , , (bb, Lb, Qb) => {
+         }, , , (PP, JP, RP) => {
```

#### 1319. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23360` → after: `L23178-L23179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23178-L23179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23178-L23179) · [Before (L23360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23360)

```diff
-             l: () => Gb
+             j: () => pP,
+             m: () => yP
```

#### 1320. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23362-L23367` → after: `L23181-L23186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23181-L23186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23181-L23186) · [Before (L23362-L23367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23362-L23367)

```diff
-           var Yb = Qb(430),
-             Vb = Qb(1220),
-             Hb = Qb(1239),
-             Sb = Qb(967),
-             rb = Qb(40),
-             fb = Qb(1252);
+           var AP = RP(445),
+             fP = RP(1196),
+             sP = RP(1214),
+             SP = RP(948),
+             GP = RP(36),
+             lP = RP(1229);
```

#### 1321. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23371` → after: `L23190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23190) · [Before (L23371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23371)

```diff
-             return "new" === bb ? "on" === Sb.c.mobile_action_buttons_v2 : "kept_on" === bb
+             return "new" === PP ? "on" === SP.e.mobile_action_buttons_v2 : "kept_on" === PP
```

#### 1322. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23376-L23377` → after: `L23195-L23196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23195-L23196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23195-L23196) · [Before (L23376-L23377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23376-L23377)

```diff
-               cameraFOV: Hb.e,
-               cameraFOVPortrait: (0, fb.o)(),
+               cameraFOV: sP.d,
+               cameraFOVPortrait: (0, lP.n)(),
```

#### 1323. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23383` → after: `L23202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23202) · [Before (L23383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23383)

```diff
-               touchEdgeGuard: "off" !== Sb.c.mobile_edge_guard_v1
+               touchEdgeGuard: "off" !== SP.e.mobile_edge_guard_v1
```

#### 1324. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23388` → after: `L23207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23207) · [Before (L23388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23388)

```diff
-             return "long" === Sb.c.mobile_edge_guard_v1
+             return "long" === SP.e.mobile_edge_guard_v1
```

#### 1325. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23394` → after: `L23213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23213) · [Before (L23394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23394)

```diff
-             return Fb() ? Xb : wb
+             return gP() ? vP : jP
```

#### 1326. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23402` → after: `L23221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23221) · [Before (L23402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23402)

```diff
-                 return [Qb, null !== (Lb = rb.j.getItem(Qb)) && void 0 !== Lb ? Lb : Yb]
+                 return [RP, null !== (JP = GP.h.getItem(RP)) && void 0 !== JP ? JP : AP]
```

#### 1327. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23404` → after: `L23223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23223) · [Before (L23404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23404)

```diff
-             return Lb.cameraFOVPortrait = (0, fb.k)(), Yb.Bb.includes(Lb.joystickMode) || (console.warn("Dropping stored joystick mode", Lb.joystickMode), rb.j.removeItem("joystickMode"), Lb.joystickMode = bb.joystickMode), Lb
+             return JP.cameraFOVPortrait = (0, lP.l)(), AP.Mb.includes(JP.joystickMode) || (console.warn("Dropping stored joystick mode", JP.joystickMode), GP.h.removeItem("joystickMode"), JP.joystickMode = PP.joystickMode), JP
```

#### 1328. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23410-L23411` → after: `L23229-L23230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23229-L23230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23229-L23230) · [Before (L23410-L23411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23410-L23411)

```diff
-               Vb = (0, fb.s)();
-             for (const Hb of Object.keys(Qb)) bb[Hb] !== Lb[Hb] && "cameraFOVPortrait" !== Hb && (bb[Hb] === Qb[Hb] ? rb.j.removeItem(Hb) : rb.j.setItem(Hb, bb[Hb]));
+               fP = (0, lP.r)();
+             for (const sP of Object.keys(RP)) PP[sP] !== JP[sP] && "cameraFOVPortrait" !== sP && (PP[sP] === RP[sP] ? GP.h.removeItem(sP) : GP.h.setItem(sP, PP[sP]));
```

#### 1329. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23414` → after: `L23233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23233) · [Before (L23414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23414)

```diff
-         }, , , , , , (bb, Lb, Qb) => {
+         }, , , , , , , (PP, JP, RP) => {
```

#### 1330. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23418-L23421` → after: `L23237-L23240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23237-L23240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23237-L23240) · [Before (L23418-L23421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23418-L23421)

```diff
-           var Yb = Qb(972),
-             Vb = Qb(111),
-             Hb = Qb(40),
-             Sb = Qb(1228);
+           var AP = RP(957),
+             fP = RP(115),
+             sP = RP(36),
+             SP = RP(1199);
```

#### 1331. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23428-L23429` → after: `L23247-L23248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23247-L23248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23247-L23248) · [Before (L23428-L23429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23428-L23429)

```diff
-               const bb = parseFloat(Hb.j.getItem(fb));
-               return bb >= 0 && bb < 1 ? (0, Yb.b)({
+               const PP = parseFloat(sP.h.getItem(lP));
+               return PP >= 0 && PP < 1 ? (0, AP.e)({
```

#### 1332. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23434` → after: `L23253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23253) · [Before (L23434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23434)

```diff
-             return null !== Lb ? "on" === Lb ? "kept_on" : "kept_off" : bb && null === Hb.j.getItem("touchActionButtons") ? Vb.featureFlags.tellsNewPlayers ? "new" : "excluded" : "kept_off"
+             return null !== JP ? "on" === JP ? "kept_on" : "kept_off" : PP && null === sP.h.getItem("touchActionButtons") ? fP.featureFlags.tellsNewPlayers ? "new" : "excluded" : "kept_off"
```

#### 1333. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23439-L23443` → after: `L23258-L23262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23258-L23262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23258-L23262) · [Before (L23439-L23443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23439-L23443)

```diff
-               const Lb = Hb.j.getItem(rb);
-               "new" === (bb = Lb) || "kept_on" === bb || "kept_off" === bb || "excluded" === bb ? mb = Lb : (mb = Ab(Sb.t), "new" !== mb || function() {
-                 const bb = Hb.j.setItem(rb, "new");
-                 return Hb.j.removeItem(rb), bb
-               }() || (mb = "excluded"), Sb.f.then(wb))
+               const JP = sP.h.getItem(GP);
+               "new" === (PP = JP) || "kept_on" === PP || "kept_off" === PP || "excluded" === PP ? wP = JP : (wP = IP(SP.w), "new" !== wP || function() {
+                 const PP = sP.h.setItem(GP, "new");
+                 return sP.h.removeItem(GP), PP
+               }() || (wP = "excluded"), SP.g.then(jP))
```

#### 1334. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23450` → after: `L23269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23269) · [Before (L23450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23450)

```diff
-             mb = Ab(bb), Hb.j.setItem(rb, mb) || "new" !== mb || (mb = "excluded")
+             wP = IP(PP), sP.h.setItem(GP, wP) || "new" !== wP || (wP = "excluded")
```

#### 1335. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23452` → after: `L23271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23271) · [Before (L23452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23452)

```diff
-         }, , , , , , , , (bb, Lb, Qb) => {
+         }, , , (PP, JP, RP) => {
```

#### 1336. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23456` → after: `L23274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23274) · [Before (L23456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23456)

```diff
-             d: () => xb,
+             e: () => hP,
```

#### 1337. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23459-L23461` → after: `L23278-L23279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23278-L23279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23278-L23279) · [Before (L23459-L23461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23459-L23461)

```diff
-             k: () => pb,
-             l: () => Mb,
-             p: () => tb,
+             m: () => oP,
+             q: () => NP,
```

#### 1338. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23463-L23464` → after: `L23281-L23283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23281-L23283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23281-L23283) · [Before (L23463-L23464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23463-L23464)

```diff
-             u: () => eb,
-             v: () => Cb
+             w: () => qP,
+             y: () => rP,
+             z: () => QP
```

#### 1339. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23466-L23471` → after: `L23285-L23290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23285-L23290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23285-L23290) · [Before (L23466-L23471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23466-L23471)

```diff
-           var Yb = Qb(1141),
-             Vb = Qb(1060),
-             Hb = Qb(817),
-             Sb = Qb(826),
-             rb = Qb(40),
-             fb = Qb(1231);
+           var AP = RP(1207),
+             fP = RP(1066),
+             sP = RP(835),
+             SP = RP(846),
+             GP = RP(36),
+             lP = RP(1205);
```

#### 1340. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23473-L23475` → after: `L23292-L23301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23292-L23301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23292-L23301) · [Before (L23473-L23475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23473-L23475)

```diff
-           var Ab = Qb(111),
-             Fb = Qb(848),
-             wb = Qb(1131);
+           var IP = RP(115),
+             gP = RP(862);
+           const jP = "___Secure-3PSIDMC",
+             vP = "___Secure-3PSIDMCPT",
+             yP = "guestTokenBackup";
+           let zP = null;
+ 
+           function pP(PP) {
+             zP = PP
+           }
```

#### 1341. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23483-L23484` → after: `L23309-L23310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23309-L23310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23309-L23310) · [Before (L23483-L23484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23483-L23484)

```diff
-             const Lb = rb.c.getItem(bb);
-             return (0, rb.t)(Lb) ? Lb : null
+             const JP = GP.d.getItem(PP);
+             return (0, GP.r)(JP) ? JP : null
```

#### 1342. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23488-L23489` → after: `L23314-L23315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23314-L23315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23314-L23315) · [Before (L23488-L23489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23488-L23489)

```diff
-             const bb = rb.j.getItem(wb.d);
-             return "string" === typeof bb ? bb : null
+             const PP = GP.h.getItem(yP);
+             return "string" === typeof PP ? PP : null
```

#### 1343. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23502` → after: `L23328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23328) · [Before (L23502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23502)

```diff
-             return null !== (bb = null !== (Lb = ab(wb.e, Xb)) && void 0 !== Lb ? Lb : ab(wb.h, Gb)) && void 0 !== bb ? bb : function() {
+             return null !== (PP = null !== (JP = DP(jP, xP)) && void 0 !== JP ? JP : DP(vP, LP)) && void 0 !== PP ? PP : function() {
```

#### 1344. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23504` → after: `L23330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23330) · [Before (L23504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23504)

```diff
-                 Lb = rb.j.getItem(Xb);
+                 JP = GP.h.getItem(xP);
```

#### 1345. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23507` → after: `L23333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23333) · [Before (L23507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23507)

```diff
-                 recoveredGuestId: "string" === typeof Lb ? Lb : null
+                 recoveredGuestId: "string" === typeof JP ? JP : null
```

#### 1346. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23514` → after: `L23340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23340) · [Before (L23514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23514)

```diff
-             return null !== (bb = null === (Lb = lb()) || void 0 === Lb ? void 0 : Lb.token) && void 0 !== bb ? bb : null
+             return null !== (PP = null === (JP = TP()) || void 0 === JP ? void 0 : JP.token) && void 0 !== PP ? PP : null
```

#### 1347. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23518` → after: `L23344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23344) · [Before (L23518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23518)

```diff
-             return (0, Yb.i)((0, Vb.d)(), (0, Vb.d)(), (0, Vb.d)())
+             return (0, AP.k)((0, fP.d)(), (0, fP.d)(), (0, fP.d)())
```

#### 1348. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23523` → after: `L23349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23349) · [Before (L23523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23523)

```diff
-             return null !== (Lb = null === (Qb = (0, Yb.b)(bb)) || void 0 === Qb ? void 0 : Qb.x) && void 0 !== Lb ? Lb : null
+             return null !== (JP = null === (RP = (0, AP.e)(PP)) || void 0 === RP ? void 0 : RP.x) && void 0 !== JP ? JP : null
```

#### 1349. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23530-L23531` → after: `L23356-L23357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23356-L23357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23356-L23357) · [Before (L23530-L23531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23530-L23531)

```diff
-             const Qb = null !== (bb = (0, wb.i)()) && void 0 !== bb ? bb : sb();
-             return (0, wb.o)(Qb), Qb
+             const RP = null !== (PP = zP) && void 0 !== PP ? PP : aP();
+             return pP(RP), RP
```

#### 1350. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23536` → after: `L23362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23362) · [Before (L23536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23536)

```diff
-             rb.c.setItem(bb, Qb.token, Yb), null !== Qb.recoveredGuestId ? rb.c.setItem(Lb, Qb.recoveredGuestId, Yb) : null !== kb(Lb) && rb.c.removeItem(Lb, Yb)
+             GP.d.setItem(PP, RP.token, AP), null !== RP.recoveredGuestId ? GP.d.setItem(JP, RP.recoveredGuestId, AP) : null !== ZP(JP) && GP.d.removeItem(JP, AP)
```

#### 1351. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23540` → after: `L23366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23366) · [Before (L23540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23540)

```diff
-             rb.j.setItem(wb.d, bb.token), null !== bb.recoveredGuestId ? rb.j.setItem(Xb, bb.recoveredGuestId) : rb.j.removeItem(Xb)
+             GP.h.setItem(yP, PP.token), null !== PP.recoveredGuestId ? GP.h.setItem(xP, PP.recoveredGuestId) : GP.h.removeItem(xP)
```

#### 1352. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23549-L23553` → after: `L23375-L23379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23375-L23379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23375-L23379) · [Before (L23549-L23553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23549-L23553)

```diff
-             Pb(wb.e, Xb, Yb), (0, Fb.d)() ? kb(wb.e) === bb ? function() {
-               null !== kb(wb.h) && rb.c.removeItem(wb.h, Tb);
-               null !== kb(Gb) && rb.c.removeItem(Gb, Tb);
-               null !== ib() && (rb.j.removeItem(wb.d), rb.j.removeItem(Xb))
-             }() : (Pb(wb.h, Gb, Yb, Tb), gb(Yb)) : (0, Ab.isMobileApp)() && gb(Yb)
+             WP(jP, xP, AP), (0, gP.e)() ? ZP(jP) === PP ? function() {
+               null !== ZP(vP) && GP.d.removeItem(vP, HP);
+               null !== ZP(LP) && GP.d.removeItem(LP, HP);
+               null !== nP() && (GP.h.removeItem(yP), GP.h.removeItem(xP))
+             }() : (WP(vP, LP, AP, HP), mP(AP)) : (0, IP.isMobileApp)() && mP(AP)
```

#### 1353. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23557` → after: `L23383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23383) · [Before (L23557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23557)

```diff
-             (0, wb.o)(null), Jb(bb, Lb.fromRecovery), Ib.keep(Kb(bb))
+             pP(null), OP(PP, JP.fromRecovery), kP.keep(XP(PP))
```

#### 1354. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23565` → after: `L23391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23391) · [Before (L23565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23565)

```diff
-               accountId: null !== (Lb = xb(bb)) && void 0 !== Lb ? Lb : void 0
+               accountId: null !== (JP = YP(PP)) && void 0 !== JP ? JP : void 0
```

#### 1355. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23571-L23572` → after: `L23397-L23398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23397-L23398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23397-L23398) · [Before (L23571-L23572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23571-L23572)

```diff
-             const Yb = null !== (Lb = null === (Qb = lb()) || void 0 === Qb ? void 0 : Qb.recoveredGuestId) && void 0 !== Lb ? Lb : null;
-             return null !== Yb && xb(bb) === Yb ? Yb : null
+             const AP = null !== (JP = null === (RP = TP()) || void 0 === RP ? void 0 : RP.recoveredGuestId) && void 0 !== JP ? JP : null;
+             return null !== AP && YP(PP) === AP ? AP : null
```

#### 1356. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23576` → after: `L23402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23402) · [Before (L23576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23576)

```diff
-             return (0, wb.o)(null), rb.c.removeItem(wb.e), rb.c.removeItem(Xb), rb.c.removeItem(wb.h, Tb), rb.c.removeItem(Gb, Tb), rb.j.removeItem(wb.d), rb.j.removeItem(Xb), Ib.keep(null)
+             return pP(null), GP.d.removeItem(jP), GP.d.removeItem(xP), GP.d.removeItem(vP, HP), GP.d.removeItem(LP, HP), GP.h.removeItem(yP), GP.h.removeItem(xP), kP.keep(null)
```

#### 1357. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23579` → after: `L23405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23405) · [Before (L23579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23579)

```diff
-             jb = ob ? (0, Hb.d)() : null,
+             FP = cP ? (0, sP.e)() : null,
```

#### 1358. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23582` → after: `L23408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23408) · [Before (L23582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23582)

```diff
-                 this.loadBridge = bb, this.page = Lb, this.appHello = Qb, this.repliesWithHello = Yb, this.read = !1, this.conflicting = null, this.zA = void 0, this.wanted = void 0, this.lastStore = Promise.resolve(), this.listeners = new Set, this.markReplied = () => {}, this.r … [truncated]
+                 this.loadBridge = PP, this.page = JP, this.appHello = RP, this.repliesWithHello = AP, this.read = !1, this.conflicting = null, this.held = void 0, this.wanted = void 0, this.lastStore = Promise.resolve(), this.listeners = new Set, this.markReplied = () => {}, this … [truncated]
```

#### 1359. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23600` → after: `L23426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23426) · [Before (L23600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23600)

```diff
-                   Qb = this.zA;
+                   RP = this.held;
```

#### 1360. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23635` → after: `L23461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23461) · [Before (L23635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23635)

```diff
-                 await this.waitForReply(), void 0 === this.zA && this.sync(), await this.lastStore
+                 await this.waitForReply(), void 0 === this.held && this.sync(), await this.lastStore
```

#### 1361. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23638` → after: `L23464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23464) · [Before (L23638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23638)

```diff
-                 this.read || rb.j.setItem(mb, bb)
+                 this.read || GP.h.setItem(wP, PP)
```

#### 1362. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23647` → after: `L23473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23473) · [Before (L23647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23647)

```diff
-                   unread: rb.j.getItem(mb) === Lb
+                   unread: GP.h.getItem(wP) === JP
```

#### 1363. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23668` → after: `L23494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23494) · [Before (L23668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23668)

```diff
-                     await Lb.request("guestBackup.store", null !== bb && void 0 !== bb ? bb : {
+                     await JP.request("guestBackup.store", null !== PP && void 0 !== PP ? PP : {
```

#### 1364. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23671` → after: `L23497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23497) · [Before (L23671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23671)

```diff
-                     }), this.zA = bb, null !== bb && bb.accountId === rb.j.getItem(mb) && rb.j.removeItem(mb)
+                     }), this.held = PP, null !== PP && PP.accountId === GP.h.getItem(wP) && GP.h.removeItem(wP)
```

#### 1365. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23673` → after: `L23499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23499) · [Before (L23673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23673)

```diff
-                     this.zA = void 0, console.error("The app's guest token backup may keep an outdated token, as storing the current one failed:", Lb)
+                     this.held = void 0, console.error("The app's guest token backup may keep an outdated token, as storing the current one failed:", JP)
```

#### 1366. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23679-L23680` → after: `L23505-L23506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23505-L23506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23505-L23506) · [Before (L23679-L23680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23679-L23680)

```diff
-                 const Lb = this.zA;
-                 return void 0 === Lb || null === bb || null === Lb ? Lb === bb : Lb.token === bb.token && Lb.fromRecovery === bb.fromRecovery && Lb.accountId === bb.accountId
+                 const JP = this.held;
+                 return void 0 === JP || null === PP || null === JP ? JP === PP : JP.token === PP.token && JP.fromRecovery === PP.fromRecovery && JP.accountId === PP.accountId
```

#### 1367. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23683` → after: `L23509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23509) · [Before (L23683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23683)

```diff
-                 this.read = !0, this.zA = bb;
+                 this.read = !0, this.held = PP;
```

#### 1368. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23691` → after: `L23517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23517) · [Before (L23691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23691)

```diff
-                 return null !== Qb && (null !== Yb && Yb.accountId !== Qb.accountId ? (this.conflicting = Qb, console.warn("The app's guest token backup holds another account's token than the page's guest, which it keeps"), !1) : (rb.j.removeItem(mb), null === Yb && (this.page.re … [truncated]
+                 return null !== RP && (null !== AP && AP.accountId !== RP.accountId ? (this.conflicting = RP, console.warn("The app's guest token backup holds another account's token than the page's guest, which it keeps"), !1) : (GP.h.removeItem(wP), null === AP && (this.page.re … [truncated]
```

#### 1369. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23695` → after: `L23521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23521) · [Before (L23695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23695)

```diff
-                 return this.repliesWithHello || this.listsGuestBackup() || null !== bb && (0, Sb.j)(bb, "storeAccount")
+                 return this.repliesWithHello || this.listsGuestBackup() || null !== PP && (0, SP.m)(PP, "storeAccount")
```

#### 1370. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23698` → after: `L23524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23524) · [Before (L23698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23698)

```diff
-                 return null !== this.appHello && (0, Sb.j)(this.appHello, "guestBackup")
+                 return null !== this.appHello && (0, SP.m)(this.appHello, "guestBackup")
```

#### 1371. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23703` → after: `L23529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23529) · [Before (L23703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23703)

```diff
-             }((async () => (await Promise.resolve().then((() => Qb(2113)))).appBridge), {
+             }((async () => (await Promise.resolve().then((() => RP(2084)))).appBridge), {
```

#### 1372. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23716` → after: `L23542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23542) · [Before (L23716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23716)

```diff
-             }, jb, ob && null === jb && (0, Hb.e)(), ob ? (0, Hb.i)() : void 0),
+             }, FP, cP && null === FP && (0, sP.i)(), cP ? (0, sP.j)() : void 0),
```

#### 1373. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23726` → after: `L23552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23552) · [Before (L23726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23726)

```diff
-             return await Ob, null !== (bb = Nb()) && void 0 !== bb ? bb : hb(zb())
+             return await eP, null !== (PP = hP()) && void 0 !== PP ? PP : KP(iP())
```

#### 1374. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23735-L23736` → after: `L23561-L23562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23561-L23562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23561-L23562) · [Before (L23735-L23736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23735-L23736)

```diff
-           Eb || null !== kb(wb.e) || console.warn(null === kb(wb.h) ? "Using the guest account's local storage backup, as its cookie was lost" : "Using the guest account's partitioned cookie, as its cookie was lost")
-         }, , , (bb, Lb, Qb) => {
+           qP || null !== ZP(jP) || console.warn(null === ZP(vP) ? "Using the guest account's local storage backup, as its cookie was lost" : "Using the guest account's partitioned cookie, as its cookie was lost")
+         }, , , , , , (PP, JP, RP) => {
```

#### 1375. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23739-L23741` → after: `L23565-L23567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23565-L23567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23565-L23567) · [Before (L23739-L23741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23739-L23741)

```diff
-             g: () => Vb,
-             k: () => Yb,
-             m: () => Sb
+             e: () => fP,
+             i: () => AP,
+             k: () => SP
```

#### 1376. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23755` → after: `L23581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23581) · [Before (L23755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23755)

```diff
-                 this.pF()
+                 this.cg()
```

#### 1377. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23787` → after: `L23613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23613) · [Before (L23787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23787)

```diff
-         }, , , , , , , , (bb, Lb, Qb) => {
+         }, , (PP, JP, RP) => {
```

#### 1378. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23795-L23797` → after: `L23617-L23655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23617-L23655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23617-L23655) · [Before (L23795-L23797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23795-L23797)

```diff
-             j: () => rb,
-             l: () => Hb,
-             m: () => Vb,
+             k: () => SP
+           });
+           const AP = "wqMm7LRJ1jI9sp9B6bWKtsw3fJ7j";
+ 
+           function fP(PP) {
+             let JP = "";
+             return JP += PP[26], JP += AP[9], JP += PP[10], JP += AP[24], JP += PP[15], JP += AP[23], JP += AP[19], JP += AP[16], JP += AP[7], JP += PP[4], JP += PP[12], JP += AP[11], JP += AP[3], JP += PP[31], JP += PP[27], JP += PP[9], JP += PP[29], JP += PP[7], JP += PP[16], J … [truncated]
+           }
+           const sP = "-OUv0hdWLNE4_EvgagxGBAuuxA5zKtG_kc2KXpv-DupjG-OugR56GFbhNcz0WCQx3Mg7hm-4xA45nErR8275n2PDPQcDclD9mRRgyIAAigWD6xHFj3pSSJwo5XkPpRg3Fg9vEoD7KdcfwXva0SM6CspiVn4IzwFv_PrHcZS7LVXuNSBgC58QHGKxUAS";
+ 
+           function SP(PP, JP, RP) {
+             let AP = "";
+             return AP += sP[30], AP += JP[17], AP += sP[12], AP += sP[129], AP += sP[11], AP += sP[132], AP += sP[6], AP += sP[176], AP += RP[19], AP += JP[16], AP += sP[65], AP += sP[45], AP += sP[67], AP += JP[4], AP += sP[86], AP += JP[0], AP += PP[1], AP += sP[146], AP += sP[ … [truncated]
+           }
+ 
+           function GP(PP) {
+ ... (23 more added lines; see GitHub link above)
```

#### 1379. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23799-L23802` → after: `L23657-L23660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23657-L23660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23657-L23660) · [Before (L23799-L23802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23799-L23802)

```diff
-             r: () => Mb,
-             t: () => pb,
-             v: () => Fb,
-             x: () => sb
+             s: () => fP,
+             u: () => DP,
+             x: () => OP,
+             z: () => mP
```

#### 1380. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23804` → after: `L23662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23662) · [Before (L23804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23804)

```diff
-           var Yb = Qb(1241);
+           var AP = RP(1219);
```

#### 1381. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23821` → after: `L23679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23679) · [Before (L23821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23821)

```diff
-             return Ab() && (0, Yb.h)(Fb)
+             return IP() && (0, AP.d)(gP)
```

#### 1382. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23855` → after: `L23713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23713) · [Before (L23855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23855)

```diff
-               kb = document.documentElement.clientWidth, mb = wb(), (0, Yb.u)(lb), window.addEventListener("focusout", Nb)
+               pP = document.documentElement.clientWidth, wP = jP(), (0, AP.q)(HP), window.addEventListener("focusout", ZP)
```

#### 1383. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23862` → after: `L23720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23720) · [Before (L23862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23862)

```diff
-             return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sb()) && null !== (Lb = bb.cameraFOVPortrait) && void 0 !== Lb ? Lb : bb.cameraFOV
+             return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nP()) && null !== (JP = PP.cameraFOVPortrait) && void 0 !== JP ? JP : PP.cameraFOV
```

#### 1384. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23904` → after: `L23762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23762) · [Before (L23904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23904)

```diff
-             return Lb > 0 && Qb > 0 ? Lb / Qb : 1
+             return JP > 0 && RP > 0 ? JP / RP : 1
```

#### 1385. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23915` → after: `L23773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23773) · [Before (L23915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23915)

```diff
-         }, , (bb, Lb, Qb) => {
+         }, , , , , (PP, JP, RP) => {
```

#### 1386. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23917` → after: `L23775-L23776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23775-L23776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23775-L23776) · [Before (L23917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23917)

```diff
-             e: () => ab,
+             b: () => LP,
+             d: () => HP,
```

#### 1387. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23921-L23922` → after: `L23780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23780) · [Before (L23921-L23922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23921-L23922)

```diff
-             r: () => sb,
-             u: () => Nb
+             q: () => ZP
```

#### 1388. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23924-L23926` → after: `L23782-L23784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23782-L23784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23782-L23784) · [Before (L23924-L23926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23924-L23926)

```diff
-           var Yb = Qb(73),
-             Vb = Qb(90),
-             Hb = Qb(1243);
+           var AP = RP(71),
+             fP = RP(93),
+             sP = RP(1227);
```

#### 1389. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23966` → after: `L23824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23824) · [Before (L23966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23966)

```diff
-             const Lb = "function" === typeof window.matchMedia ? (0, Hb.h)("(orientation: portrait)", bb) : null;
+             const JP = "function" === typeof window.matchMedia ? (0, sP.i)("(orientation: portrait)", PP) : null;
```

#### 1390. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23987` → after: `L23845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23845) · [Before (L23987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23987)

```diff
-         }, , (bb, Lb, Qb) => {
+         }, , , , , , , , (PP, JP, RP) => {
```

#### 1391. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23989` → after: `L23847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23847) · [Before (L23989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23989)

```diff
-             c: () => Vb,
+             d: () => fP,
```

#### 1392. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23991` → after: `L23849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23849) · [Before (L23991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23991)

```diff
-             h: () => Hb
+             i: () => sP
```

#### 1393. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23993` → after: `L23851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23851) · [Before (L23993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L23993)

```diff
-           var Yb = Qb(73);
+           var AP = RP(71);
```

#### 1394. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24013` → after: `L23871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23871) · [Before (L24013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24013)

```diff
-         }, , , , , , , , , (bb, Lb, Qb) => {
+         }, , (PP, JP, RP) => {
```

#### 1395. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24016-L24020` → after: `L23874-L23878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23874-L23878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23874-L23878) · [Before (L24016-L24020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24016-L24020)

```diff
-             g: () => Fb,
-             i: () => Gb,
-             k: () => Tb,
-             o: () => mb,
-             s: () => Xb,
+             f: () => gP,
+             h: () => yP,
+             l: () => zP,
+             n: () => wP,
+             r: () => vP,
```

#### 1396. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24023-L24025` → after: `L23881-L23883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23881-L23883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23881-L23883) · [Before (L24023-L24025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24023-L24025)

```diff
-           var Yb = Qb(1239),
-             Vb = Qb(967),
-             Hb = Qb(40);
+           var AP = RP(1214),
+             fP = RP(948),
+             sP = RP(36);
```

#### 1397. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24031` → after: `L23889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23889) · [Before (L24031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24031)

```diff
-             return "wide" === Vb.c.portrait_fov_v1 ? Sb : Yb.e
+             return "wide" === fP.e.portrait_fov_v1 ? SP : AP.d
```

#### 1398. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24035` → after: `L23893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23893) · [Before (L24035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24035)

```diff
-             return null !== Hb.j.getItem("cameraFOV")
+             return null !== sP.h.getItem("cameraFOV")
```

#### 1399. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24039` → after: `L23897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23897) · [Before (L24039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24039)

```diff
-             return null !== Hb.j.getItem("cameraFOVPortrait")
+             return null !== sP.h.getItem("cameraFOVPortrait")
```

#### 1400. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24043-L24044` → after: `L23901-L23902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23901-L23902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23901-L23902) · [Before (L24043-L24044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24043-L24044)

```diff
-             const bb = Hb.j.getItem("cameraFOV");
-             return null !== bb && !0 !== Hb.j.getItem(rb) ? bb : mb()
+             const PP = sP.h.getItem("cameraFOV");
+             return null !== PP && !0 !== sP.h.getItem(GP) ? PP : wP()
```

#### 1401. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24048-L24049` → after: `L23906-L23907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23906-L23907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23906-L23907) · [Before (L24048-L24049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24048-L24049)

```diff
-             const bb = Hb.j.getItem(fb);
-             return "eligible" === bb || "saved" === bb ? bb : Ab() || Fb() ? "saved" : "eligible"
+             const PP = sP.h.getItem(lP);
+             return "eligible" === PP || "saved" === PP ? PP : IP() || gP() ? "saved" : "eligible"
```

#### 1402. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24058` → after: `L23916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23916) · [Before (L24058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24058)

```diff
-             return null !== (bb = Hb.j.getItem("cameraFOVPortrait")) && void 0 !== bb ? bb : wb()
+             return null !== (PP = sP.h.getItem("cameraFOVPortrait")) && void 0 !== PP ? PP : jP()
```

#### 1403. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24063` → after: `L23921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23921) · [Before (L24063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24063)

```diff
-             (Vb || bb.cameraFOVPortrait !== Lb.cameraFOVPortrait) && Hb.j.setItem(fb, Yb);
+             (fP || PP.cameraFOVPortrait !== JP.cameraFOVPortrait) && sP.h.setItem(lP, AP);
```

#### 1404. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24065` → after: `L23923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23923) · [Before (L24065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24065)

```diff
-             Sb && !Qb && Hb.j.setItem(rb, !0), (bb.cameraFOVPortrait !== Lb.cameraFOVPortrait || Sb) && (bb.cameraFOVPortrait === wb() ? Hb.j.removeItem("cameraFOVPortrait") : Hb.j.setItem("cameraFOVPortrait", bb.cameraFOVPortrait))
+             SP && !RP && sP.h.setItem(GP, !0), (PP.cameraFOVPortrait !== JP.cameraFOVPortrait || SP) && (PP.cameraFOVPortrait === jP() ? sP.h.removeItem("cameraFOVPortrait") : sP.h.setItem("cameraFOVPortrait", PP.cameraFOVPortrait))
```

#### 1405. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24067` → after: `L23925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23925) · [Before (L24067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24067)

```diff
-         }, , , , , , , (bb, Lb, Qb) => {
+         }, , , , , , (PP, JP, RP) => {
```

#### 1406. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24069-L24070` → after: `L23927-L23928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23927-L23928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23927-L23928) · [Before (L24069-L24070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24069-L24070)

```diff
-             c: () => Hb,
-             d: () => Sb
+             b: () => sP,
+             c: () => SP
```

#### 1407. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24072` → after: `L23930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23930) · [Before (L24072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24072)

```diff
-           var Yb = Qb(40);
+           var AP = RP(36);
```

#### 1408. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24076` → after: `L23934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23934) · [Before (L24076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24076)

```diff
-             return Yb.j.getItem(Vb)
+             return AP.h.getItem(fP)
```

#### 1409. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24080` → after: `L23938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23938) · [Before (L24080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24080)

```diff
-             null === bb ? Yb.j.removeItem(Vb) : Yb.j.setItem(Vb, bb)
+             null === PP ? AP.h.removeItem(fP) : AP.h.setItem(fP, PP)
```

#### 1410. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24082` → after: `L23940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23940) · [Before (L24082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24082)

```diff
-         }, , , , , , , (bb, Lb, Qb) => {
+         }, , , , , , (PP, JP, RP) => {
```

#### 1411. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24089` → after: `L23947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23947) · [Before (L24089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24089)

```diff
-             Sb = `${Yb}, ${Vb}`,
+             SP = `${AP}, ${fP}`,
```

#### 1412. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24129` → after: `L23987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23987) · [Before (L24129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24129)

```diff
-         }, , , , , (bb, Lb, Qb) => {
+         }, , , , , , , , (PP, JP, RP) => {
```

#### 1413. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24132-L24133` → after: `L23990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23990) · [Before (L24132-L24133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24132-L24133)

```diff
-             g: () => Ob,
-             i: () => hb,
+             h: () => cP,
```

#### 1414. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24135` → after: `L23992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23992) · [Before (L24135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24135)

```diff
-             o: () => Eb,
+             l: () => FP,
```

#### 1415. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24137-L24138` → after: `L23994-L23996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23994-L23996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23994-L23996) · [Before (L24137-L24138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24137-L24138)

```diff
-             r: () => ob,
-             v: () => jb,
+             s: () => OP,
+             u: () => rP,
+             x: () => XP,
```

#### 1416. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24141-L24156` → after: `L23999-L24014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23999-L24014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L23999-L24014) · [Before (L24141-L24156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24141-L24156)

```diff
-           var Yb = Qb(1378),
-             Vb = Qb(127),
-             Hb = Qb(1319),
-             Sb = Qb(1326),
-             rb = Qb(1334),
-             fb = Qb(1341),
-             mb = Qb(1344),
-             Ab = Qb(1353),
-             Fb = Qb(1374),
-             wb = Qb(810),
-             Xb = Qb(396),
-             Gb = Qb(745),
-             Tb = Qb(430),
-             kb = Qb(760),
-             ib = Qb(1275),
-             ab = Qb(1301);
+           var AP = RP(1334),
+             fP = RP(143),
+             sP = RP(1293),
+             SP = RP(1298),
+             GP = RP(1301),
+             lP = RP(1304),
+             wP = RP(1307),
+             IP = RP(1314),
+             gP = RP(1330),
+             jP = RP(832),
+             vP = RP(416),
+             yP = RP(766),
+             zP = RP(445),
+             pP = RP(779),
+             xP = RP(1252),
+             LP = RP(1272);
```

#### 1417. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24183-L24187` → after: `L24041-L24045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24041-L24045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24041-L24045) · [Before (L24183-L24187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24183-L24187)

```diff
-               crazyGamesNinetyNineNightsBundle: Hb.e,
-               coolmathgames: Sb.b,
-               preprod: rb.c,
-               staging: fb.c,
-               "bloxd.io": mb.d
+               crazyGamesNinetyNineNightsBundle: sP.c,
+               coolmathgames: SP.d,
+               preprod: GP.e,
+               staging: lP.d,
+               "bloxd.io": wP.b
```

#### 1418. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24193` → after: `L24051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24051) · [Before (L24193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24193)

```diff
-               } if (console.log(`Aggregator is ${bb}`), "bloxd.io" === bb && ab.g) return Kb = !0,
+               } if (console.log(`Aggregator is ${PP}`), "bloxd.io" === PP && LP.m) return WP = !0,
```

#### 1419. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24200` → after: `L24058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24058) · [Before (L24200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24200)

```diff
-                   Hb = bb => !Yb.has(bb) && !(0, Gb.I)(Vb.d[bb]) && (Yb.add(bb), !0),
+                   sP = PP => !AP.has(PP) && !(0, yP.J)(fP.e[PP]) && (AP.add(PP), !0),
```

#### 1420. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24218-L24219` → after: `L24076-L24077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24076-L24077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24076-L24077) · [Before (L24218-L24219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24218-L24219)

```diff
-               }(mb.d);
-             if ("bloxd.io" === bb && ib.c) {
+               }(wP.b);
+             if ("bloxd.io" === PP && xP.b) {
```

#### 1421. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24228` → after: `L24086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24086) · [Before (L24228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24228)

```diff
-                   return 0 !== Lb ? Vb : 0 === Qb ? [...Vb, Nb] : [...Vb, ...null !== (Yb = sb[Qb]) && void 0 !== Yb ? Yb : []]
+                   return 0 !== JP ? fP : 0 === RP ? [...fP, ZP] : [...fP, ...null !== (AP = nP[RP]) && void 0 !== AP ? AP : []]
```

#### 1422. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24237-L24238` → after: `L24095-L24096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24095-L24096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24095-L24096) · [Before (L24237-L24238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24237-L24238)

```diff
-               }(mb.d);
-               return Qb = mb.d, eb = Qb.homeRowSize + lb, bb
+               }(wP.b);
+               return RP = wP.b, iP = RP.homeRowSize + HP, PP
```

#### 1423. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24245` → after: `L24103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24103) · [Before (L24245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24245)

```diff
-             return Kb ? Pb : Tb.Tb
+             return WP ? hP : zP.Wb
```

#### 1424. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24258` → after: `L24116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24116) · [Before (L24258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24258)

```diff
-               const bb = Vb.d[Cb];
+               const PP = fP.e[eP];
```

#### 1425. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24268-L24269` → after: `L24126-L24127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24126-L24127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24126-L24127) · [Before (L24268-L24269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24268-L24269)

```diff
-             const Lb = null !== (bb = Eb().availableGameNamesWithVariation.categoryGroup) && void 0 !== bb ? bb : [];
-             return (0, Ab.h)(Lb)
+             const JP = null !== (PP = NP().availableGameNamesWithVariation.categoryGroup) && void 0 !== PP ? PP : [];
+             return (0, IP.k)(JP)
```

#### 1426. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24280-L24281` → after: `L24138-L24139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24138-L24139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24138-L24139) · [Before (L24280-L24281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24280-L24281)

```diff
-             const bb = (0, Fb.e)(Eb());
-             return Yb.f.filter((Lb => bb.includes(Lb)))
+             const PP = (0, gP.d)(NP());
+             return AP.d.filter((JP => PP.includes(JP)))
```

#### 1427. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24287-L24291` → after: `L24145-L24149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24145-L24149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24145-L24149) · [Before (L24287-L24291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24287-L24291)

```diff
-             const Yb = new Set((0, Tb.gc)(Qb));
-             return [...new Set((0, Fb.e)(Eb()))].filter((bb => {
-               if ((0, kb.l)(bb)) return !1;
-               const Hb = Vb.d[bb];
-               return !(0, Gb.I)(Hb) && (Lb(Hb.title).toLowerCase().includes(Qb) || Lb(Hb.description).toLowerCase().includes(Qb) || Yb.has(Hb.type))
+             const AP = new Set((0, zP.kc)(RP));
+             return [...new Set((0, gP.d)(NP()))].filter((PP => {
+               if ((0, pP.o)(PP)) return !1;
+               const sP = fP.e[PP];
+               return !(0, yP.J)(sP) && (JP(sP.title).toLowerCase().includes(RP) || JP(sP.description).toLowerCase().includes(RP) || AP.has(sP.type))
```

#### 1428. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24294` → after: `L24152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24152) · [Before (L24294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24294)

```diff
-         }, , , , (bb, Lb, Qb) => {
+         }, , , (PP, JP, RP) => {
```

#### 1429. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24297-L24299` → after: `L24156-L24157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24156-L24157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24156-L24157) · [Before (L24297-L24299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24297-L24299)

```diff
-             e: () => ib,
-             h: () => Fb,
-             l: () => kb
+             d: () => gP,
+             f: () => pP
```

#### 1430. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24301-L24304` → after: `L24159-L24162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24159-L24162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24159-L24162) · [Before (L24301-L24304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24301-L24304)

```diff
-           var Yb = Qb(1279),
-             Vb = Qb(967),
-             Hb = Qb(810),
-             Sb = Qb(40);
+           var AP = RP(1254),
+             fP = RP(948),
+             sP = RP(832),
+             SP = RP(36);
```

#### 1431. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24317` → after: `L24175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24175) · [Before (L24317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24317)

```diff
-             Ab = (0, Yb.b)("cg_first_screen_v1", (() => (0, Yb.c)("cg_first_screen_v1"))),
+             IP = (0, AP.c)("cg_first_screen_v1", (() => (0, AP.f)("cg_first_screen_v1"))),
```

#### 1432. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24319` → after: `L24177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24177) · [Before (L24319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24319)

```diff
-             wb = Ab.inCohort ? Vb.c.cg_first_screen_v1 : null,
+             jP = IP.inCohort ? fP.e.cg_first_screen_v1 : null,
```

#### 1433. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24323` → after: `L24181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24181) · [Before (L24323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24323)

```diff
-             return null !== wb && wb in fb ? wb : null
+             return null !== jP && jP in lP ? jP : null
```

#### 1434. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24327-L24328` → after: `L24185-L24186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24185-L24186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24185-L24186) · [Before (L24327-L24328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24327-L24328)

```diff
-             const bb = Sb.j.getItem(rb);
-             return "number" === typeof bb && Number.isFinite(bb) ? bb : 0
+             const PP = SP.h.getItem(GP);
+             return "number" === typeof PP && Number.isFinite(PP) ? PP : 0
```

#### 1435. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24332` → after: `L24190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24190) · [Before (L24332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24332)

```diff
-             null !== Gb() && Sb.j.setItem(rb, Tb() + 1)
+             null !== yP() && SP.h.setItem(GP, zP() + 1)
```

#### 1436. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24339` → after: `L24197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24197) · [Before (L24339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24339)

```diff
-         }, , , , (bb, Lb, Qb) => {
+         }, , (PP, JP, RP) => {
```

#### 1437. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24341-L24342` → after: `L24199-L24200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24199-L24200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24199-L24200) · [Before (L24341-L24342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24341-L24342)

```diff
-             b: () => wb,
-             c: () => Xb
+             c: () => jP,
+             f: () => vP
```

#### 1438. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24344-L24349` → after: `L24202-L24207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24202-L24207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24202-L24207) · [Before (L24344-L24349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24344-L24349)

```diff
-           var Yb = Qb(1285),
-             Vb = Qb(967),
-             Hb = Qb(810),
-             Sb = Qb(116),
-             rb = Qb(1293),
-             fb = Qb(40);
+           var AP = RP(1260),
+             fP = RP(948),
+             sP = RP(832),
+             SP = RP(127),
+             GP = RP(1268),
+             lP = RP(36);
```

#### 1439. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24358` → after: `L24216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24216) · [Before (L24358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24358)

```diff
-             if ("undefined" === typeof window || !(0, Vb.g)(bb)) return {
+             if ("undefined" === typeof window || !(0, fP.q)(PP)) return {
```

#### 1440. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24362` → after: `L24220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24220) · [Before (L24362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24362)

```diff
-             const Qb = fb.j.getItem(mb[bb]);
+             const RP = lP.h.getItem(wP[PP]);
```

#### 1441. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24368` → after: `L24226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24226) · [Before (L24368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24368)

```diff
-               Hb = fb.j.setItem(mb[bb], Yb ? "in" : "out"),
+               sP = lP.h.setItem(wP[PP], AP ? "in" : "out"),
```

#### 1442. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24378-L24380` → after: `L24236-L24238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24236-L24238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24236-L24238) · [Before (L24378-L24380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24378-L24380)

```diff
-             if ("crazygames" !== Hb.siteUsed || "true" !== Sb.currentUrl.getSearchParam("isFirstSession") || !rb.k || (0, Yb.g)()) return !1;
-             if ((0, Hb.is99NightsCrazyGamesBundle)()) return "cg_first_screen_v1" === bb && "in" !== fb.j.getItem(mb.classic_home_v1);
-             const Qb = null !== (Lb = Fb) && void 0 !== Lb ? Lb : fb.j.getItem(Ab);
+             if ("crazygames" !== sP.siteUsed || "true" !== SP.currentUrl.getSearchParam("isFirstSession") || !GP.n || (0, AP.k)()) return !1;
+             if ((0, sP.is99NightsCrazyGamesBundle)()) return "cg_first_screen_v1" === PP && "in" !== lP.h.getItem(wP.classic_home_v1);
+             const RP = null !== (JP = gP) && void 0 !== JP ? JP : lP.h.getItem(IP);
```

#### 1443. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24385` → after: `L24243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24243) · [Before (L24385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24385)

```diff
-               const Lb = fb.j.getItem(mb[bb]);
+               const JP = lP.h.getItem(wP[PP]);
```

#### 1444. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24387` → after: `L24245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24245) · [Before (L24387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24387)

```diff
-             }(Xb) && (!(0, Vb.g)(Xb) || (Fb = Math.random() < .5 ? bb : Xb, fb.j.setItem(Ab, Fb), Fb === bb))
+             }(vP) && (!(0, fP.q)(vP) || (gP = Math.random() < .5 ? PP : vP, lP.h.setItem(IP, gP), gP === PP))
```

#### 1445. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24391-L24392` → after: `L24249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24249) · [Before (L24391-L24392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24391-L24392)

```diff
-             b: () => wb,
-             e: () => Fb,
+             c: () => jP,
```

#### 1446. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24394` → after: `L24251-L24252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24251-L24252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24251-L24252) · [Before (L24394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24394)

```diff
-             h: () => Ab
+             k: () => GP,
+             l: () => IP
```

#### 1447. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24396-L24399` → after: `L24254-L24257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24254-L24257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24254-L24257) · [Before (L24396-L24399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24396-L24399)

```diff
-           var Yb = Qb(30),
-             Vb = Qb(810),
-             Hb = Qb(116),
-             Sb = Qb(1293);
+           var AP = RP(23),
+             fP = RP(832),
+             sP = RP(127),
+             SP = RP(1268);
```

#### 1448. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24402` → after: `L24260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24260) · [Before (L24402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24402)

```diff
-             return (0, Sb.p)() || Hb.currentUrl.hasSearchParam("g") || (0, Vb.is99NightsCrazyGamesBundle)()
+             return (0, SP.q)() || sP.currentUrl.hasSearchParam("g") || (0, fP.is99NightsCrazyGamesBundle)()
```

#### 1449. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24412` → after: `L24270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24270) · [Before (L24412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24412)

```diff
-             let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Sb.p;
+             let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : SP.q;
```

#### 1450. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24417` → after: `L24275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24275) · [Before (L24417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24417)

```diff
-             let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Sb.p;
+             let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : SP.q;
```

#### 1451. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24421` → after: `L24279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24279) · [Before (L24421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24421)

```diff
-                 Yb.i.unsubscribe(Ab), mb.delete(rb), Lb()
+                 AP.m.unsubscribe(IP), wP.delete(GP), JP()
```

#### 1452. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24426` → after: `L24284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24284) · [Before (L24426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24426)

```diff
-               Ab = Yb.i.subscribe("appManagerUpdated|gameState", (bb => {
+               IP = AP.m.subscribe("appManagerUpdated|gameState", (PP => {
```

#### 1453. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24439-L24443` → after: `L24296-L24301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24296-L24301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24296-L24301) · [Before (L24439-L24443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24439-L24443)

```diff
-             i: () => Hb,
-             k: () => mb,
-             m: () => fb,
-             p: () => rb,
-             q: () => Sb
+             g: () => AP,
+             j: () => sP,
+             n: () => wP,
+             o: () => lP,
+             q: () => GP,
+             u: () => SP
```

#### 1454. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24460` → after: `L24318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24318) · [Before (L24460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24460)

```diff
-         }, , , , , , , , (bb, Lb, Qb) => {
+         }, , , , (PP, JP, RP) => {
```

#### 1455. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24462-L24465` → after: `L24320-L24323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24320-L24323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24320-L24323) · [Before (L24462-L24465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24462-L24465)

```diff
-             b: () => Fb,
-             c: () => fb,
-             e: () => Ab,
-             g: () => wb
+             d: () => gP,
+             h: () => lP,
+             j: () => IP,
+             m: () => jP
```

#### 1456. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24467-L24471` → after: `L24325-L24329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24325-L24329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24325-L24329) · [Before (L24467-L24471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24467-L24471)

```diff
-           var Yb = Qb(967),
-             Vb = Qb(1279),
-             Hb = Qb(810),
-             Sb = Qb(1306),
-             rb = Qb(40);
+           var AP = RP(948),
+             fP = RP(1254),
+             sP = RP(832),
+             SP = RP(1281),
+             GP = RP(36);
```

#### 1457. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24473-L24474` → after: `L24331-L24332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24331-L24332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24331-L24332) · [Before (L24473-L24474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24473-L24474)

```diff
-           const mb = (0, Vb.b)("classic_home_v1", (function() {
-               return "crazygames" === Hb.siteUsed ? (0, Vb.c)("classic_home_v1") : Sb.h
+           const wP = (0, fP.c)("classic_home_v1", (function() {
+               return "crazygames" === sP.siteUsed ? (0, fP.f)("classic_home_v1") : SP.d
```

#### 1458. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24477-L24479` → after: `L24335-L24337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24335-L24337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24335-L24337) · [Before (L24477-L24479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24477-L24479)

```diff
-             Fb = mb.inCohort ? Yb.c.classic_home_v1 : null,
-             wb = "classic" === Fb && !0 !== rb.j.getItem(fb) && !(0, Hb.is99NightsCrazyGamesBundle)()
-         }, , , , , (bb, Lb, Qb) => {
+             gP = wP.inCohort ? AP.e.classic_home_v1 : null,
+             jP = "classic" === gP && !0 !== GP.h.getItem(lP) && !(0, sP.is99NightsCrazyGamesBundle)()
+         }, , , , , , , , , (PP, JP, RP) => {
```

#### 1459. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24481-L24482` → after: `L24339-L24340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24339-L24340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24339-L24340) · [Before (L24481-L24482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24481-L24482)

```diff
-             d: () => Xb,
-             h: () => wb
+             b: () => vP,
+             d: () => jP
```

#### 1460. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24484-L24489` → after: `L24342-L24347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24342-L24347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24342-L24347) · [Before (L24484-L24489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24484-L24489)

```diff
-           var Yb = Qb(1311),
-             Vb = Qb(1285),
-             Hb = Qb(111),
-             Sb = Qb(1293),
-             rb = Qb(40),
-             fb = Qb(1228);
+           var AP = RP(1290),
+             fP = RP(1260),
+             sP = RP(115),
+             SP = RP(1268),
+             GP = RP(36),
+             lP = RP(1199);
```

#### 1461. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24493` → after: `L24351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24351) · [Before (L24493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24493)

```diff
-             return Hb.featureFlags.tellsNewPlayers && Sb.k && !(0, Vb.g)() && !Yb.e
+             return sP.featureFlags.tellsNewPlayers && SP.n && !(0, fP.k)() && !AP.d
```

#### 1462. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24497` → after: `L24355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24355) · [Before (L24497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24497)

```diff
-             const bb = rb.j.getItem(mb);
+             const PP = GP.h.getItem(wP);
```

#### 1463. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24500` → after: `L24358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24358) · [Before (L24500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24500)

```diff
-           const wb = "undefined" !== typeof window && fb.t && Ab() && !Fb(),
+           const jP = "undefined" !== typeof window && lP.w && IP() && !gP(),
```

#### 1464. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24503-L24504` → after: `L24361-L24362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24361-L24362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24361-L24362) · [Before (L24503-L24504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24503-L24504)

```diff
-               const bb = Ab() && await fb.f;
-               return rb.j.setItem(mb, bb ? "in" : "out"), bb
+               const PP = IP() && await lP.g;
+               return GP.h.setItem(wP, PP ? "in" : "out"), PP
```

#### 1465. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24506` → after: `L24364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24364) · [Before (L24506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24506)

```diff
-         }, , , , , (bb, Lb, Qb) => {
+         }, , , , , , , , , (PP, JP, RP) => {
```

#### 1466. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24508-L24509` → after: `L24366-L24367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24366-L24367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24366-L24367) · [Before (L24508-L24509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24508-L24509)

```diff
-             e: () => Yb,
-             g: () => Vb
+             d: () => AP,
+             e: () => fP
```

#### 1467. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24515` → after: `L24373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24373) · [Before (L24515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24515)

```diff
-             const Lb = null !== (bb = window.bloxdRecoveryLink) && void 0 !== bb ? bb : null;
+             const JP = null !== (PP = window.bloxdRecoveryLink) && void 0 !== PP ? PP : null;
```

#### 1468. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24518` → after: `L24376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24376) · [Before (L24518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24518)

```diff
-         }, , , , , , , , (bb, Lb, Qb) => {
+         }, , , (PP, JP, RP) => {
```

#### 1469. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24520` → after: `L24378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24378) · [Before (L24520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24520)

```diff
-             e: () => Yb
+             c: () => AP
```

#### 1470. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24539` → after: `L24397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24397) · [Before (L24539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24539)

```diff
-         }, , , , , , , (bb, Lb, Qb) => {
+         }, , , , , (PP, JP, RP) => {
```

#### 1471. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24541` → after: `L24399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24399) · [Before (L24541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24541)

```diff
-             b: () => Yb
+             d: () => AP
```

#### 1472. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24572` → after: `L24430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24430) · [Before (L24572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24572)

```diff
-         }, , , , , , , , (bb, Lb, Qb) => {
+         }, , , (PP, JP, RP) => {
```

#### 1473. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24574` → after: `L24432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24432) · [Before (L24574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24574)

```diff
-             c: () => Vb
+             e: () => fP
```

#### 1474. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24588` → after: `L24446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24446) · [Before (L24588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24588)

```diff
-         }, , , , , , , (bb, Lb, Qb) => {
+         }, , , (PP, JP, RP) => {
```

#### 1475. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24590` → after: `L24448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24448) · [Before (L24590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24590)

```diff
-             c: () => Yb
+             d: () => AP
```

#### 1476. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24608` → after: `L24466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24466) · [Before (L24608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24608)

```diff
-             d: () => Yb
+             b: () => AP
```

#### 1477. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24625` → after: `L24483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24483) · [Before (L24625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24625)

```diff
-         }, , , , , , , , , (bb, Lb, Qb) => {
+         }, , , , , , , (PP, JP, RP) => {
```

#### 1478. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24627-L24629` → after: `L24485-L24487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24485-L24487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24485-L24487) · [Before (L24627-L24629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24627-L24629)

```diff
-             c: () => mb,
-             f: () => Ab,
-             h: () => Fb
+             d: () => wP,
+             g: () => IP,
+             k: () => gP
```

#### 1479. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24631-L24636` → after: `L24489-L24494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24489-L24494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24489-L24494) · [Before (L24631-L24636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24631-L24636)

```diff
-           var Yb = Qb(760),
-             Vb = Qb(1360),
-             Hb = Qb(1368),
-             Sb = Qb(765),
-             rb = Qb(127);
-           const fb = new Set([...Hb.g, Sb.g]);
+           var AP = RP(779),
+             fP = RP(1316),
+             sP = RP(1325),
+             SP = RP(784),
+             GP = RP(143);
+           const lP = new Set([...sP.f, SP.f]);
```

#### 1480. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24640` → after: `L24498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24498) · [Before (L24640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24640)

```diff
-             for (const Qb of Object.keys(rb.d)) {
+             for (const RP of Object.keys(GP.e)) {
```

#### 1481. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24642-L24643` → after: `L24500-L24501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24500-L24501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24500-L24501) · [Before (L24642-L24643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24642-L24643)

```diff
-               if (!fb.has(Qb) || (0, Yb.l)(Hb)) continue;
-               const Sb = (0, Vb.e)(Hb, !0);
+               if (!lP.has(RP) || (0, AP.o)(sP)) continue;
+               const SP = (0, fP.f)(sP, !0);
```

#### 1482. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24656` → after: `L24514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24514) · [Before (L24656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24656)

```diff
-             return null !== (Lb = mb.find((Lb => Lb === bb))) && void 0 !== Lb ? Lb : null
+             return null !== (JP = wP.find((JP => JP === PP))) && void 0 !== JP ? JP : null
```

#### 1483. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24667` → after: `L24525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24525) · [Before (L24667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24667)

```diff
-         }, , , , , , , (bb, Lb, Qb) => {
+         }, , (PP, JP, RP) => {
```

#### 1484. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24670-L24671` → after: `L24528-L24529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24528-L24529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24528-L24529) · [Before (L24670-L24671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24670-L24671)

```diff
-             e: () => rb,
-             f: () => mb
+             f: () => GP,
+             g: () => wP
```

#### 1485. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24673-L24675` → after: `L24531-L24533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24531-L24533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24531-L24533) · [Before (L24673-L24675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24673-L24675)

```diff
-           var Yb = Qb(760),
-             Vb = Qb(445),
-             Hb = Qb(765);
+           var AP = RP(779),
+             fP = RP(457),
+             sP = RP(784);
```

#### 1486. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24679` → after: `L24537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24537) · [Before (L24679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24679)

```diff
-             return (0, Yb.l)(bb) ? fb((0, Yb.s)(bb)) : bb !== Hb.d || Lb ? Sb.includes(bb) ? "classic_survivalFactory" : "classic" === (0, Vb.dc)(bb) ? bb : (0, Vb.dc)(bb) : "classic_worlds"
+             return (0, AP.o)(PP) ? lP((0, AP.u)(PP)) : PP !== sP.e || JP ? SP.includes(PP) ? "classic_survivalFactory" : "classic" === (0, fP.ec)(PP) ? PP : (0, fP.ec)(PP) : "classic_worlds"
```

#### 1487. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24683` → after: `L24541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24541) · [Before (L24683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24683)

```diff
-             return (0, Yb.A)(bb)
+             return (0, AP.z)(PP)
```

#### 1488. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24687-L24688` → after: `L24545-L24546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24545-L24546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24545-L24546) · [Before (L24687-L24688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24687-L24688)

```diff
-             const Lb = (0, Yb.s)(bb);
-             return Lb && (0, Vb.Oc)(Lb) ? Lb : null
+             const JP = (0, AP.u)(PP);
+             return JP && (0, fP.ed)(JP) ? JP : null
```

#### 1489. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24690` → after: `L24548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24548) · [Before (L24690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24690)

```diff
-         }, , , , , , , , (bb, Lb, Qb) => {
+         }, , , , , , , , , (PP, JP, RP) => {
```

#### 1490. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24692-L24693` → after: `L24550-L24551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24550-L24551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24550-L24551) · [Before (L24692-L24693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24692-L24693)

```diff
-             e: () => Vb,
-             g: () => Yb
+             c: () => fP,
+             f: () => AP
```

#### 1491. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24697` → after: `L24555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24555) · [Before (L24697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24697)

```diff
-         }, , , , , , (bb, Lb, Qb) => {
+         }, , , , , (PP, JP, RP) => {
```

#### 1492. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24709` → after: `L24567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/main.js#L24567) · [Before (L24709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/main.js#L24709)

```diff
-             e: () => Yb
+             d: () => AP
```
