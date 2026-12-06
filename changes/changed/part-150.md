# Changed — Bundle Modifications Report (Part 150 / 231)

- **Updated at**: `2026-12-07T06:03 JST`
- **Part**: `150 / 231` (**457** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 149](part-149.md) · [Part 151 →](part-151.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/685.js` (03psyh.04fd175c → g2svyd.62c6887b · continued)

- **File**: `bundles/bloxd.io/chunks/js/685.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040d)

#### 4. `bundles/bloxd.io/chunks/js/685.js` (Changed code · before: `L17-L70` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040dR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040d) · [After (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/685.js#L70) · [Before (L17-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/685.js#L17-L70)

```diff
-   57180: (ss, Ms, qs) => {
-     qs.d(Ms, {
-       b: () => bs
-     });
-     var Ps = qs(43379);
-     const as = "bumpVertexDeclaration",
-       Ys = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL) \nvarying vTBN0: vec3f;varying vTBN1: vec3f;varying vTBN2: vec3f;\n#endif\n#endif\n";
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
-     const bs = {
-       name: as,
-       shader: Ys
-     }
-   },
-   57133: (ss, Ms, qs) => {
-     qs.d(Ms, {
-       e: () => bs
- ... (38 more removed lines; see GitHub link above)
+   57089: (ss, Cs, ts) => {
```

#### 5. `bundles/bloxd.io/chunks/js/685.js` (Changed code · before: `L74-L75` → after: `L74-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040dR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040d) · [After (L74-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/685.js#L74-L81) · [Before (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/685.js#L74-L75)

```diff
-     var Ps = qs(43379),
-       as = qs(57129),
+     var ks = ts(43442),
+       os = ts(57095),
+       Es = ts(57097),
+       Ps = ts(57102),
+       Os = ts(57107),
+       zs = ts(57115),
+       hs = ts(57121),
+       ps = ts(57126),
```

#### 6. `bundles/bloxd.io/chunks/js/685.js` (Changed code · before: `L78-L88` → after: `L84-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040dR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040d) · [After (L84-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/685.js#L84-L88) · [Before (L78-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/685.js#L78-L88)

```diff
-       gs = qs(57136),
-       vs = qs(57138),
-       Fs = qs(57145),
-       zs = qs(57150),
-       Xs = qs(57155),
-       ds = qs(57162),
-       os = qs(57170),
-       Bs = qs(57175),
-       Os = qs(57180),
-       is = qs(57184),
-       Ds = qs(57189);
+       qs = ts(57137),
+       fs = ts(57139),
+       Hs = ts(57141),
+       Ts = ts(57146),
+       Ms = ts(57148);
```

#### 7. `bundles/bloxd.io/chunks/js/685.js` (Changed code · before: `L96-L103` → after: `L96-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040dR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040d) · [After (L96-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/685.js#L96-L108) · [Before (L96-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/685.js#L96-L103)

```diff
-     var Us = qs(57191),
-       Qs = qs(57193),
-       Ws = qs(57198),
-       Es = qs(57206),
-       cs = qs(57208),
-       Ss = qs(57210),
-       ps = qs(57218),
-       Hs = qs(57220),
+     var Ss = ts(57155),
+       us = ts(57159),
+       ns = ts(57161),
+       vs = ts(57166),
+       ls = ts(57174),
+       Vs = ts(57181),
+       Gs = ts(57186),
+       as = ts(57188),
+       Fs = ts(57197),
+       Bs = ts(57199),
+       bs = ts(57202),
+       cs = ts(57209),
+       Ks = ts(57217),
```

#### 8. `bundles/bloxd.io/chunks/js/685.js` (Changed code · before: `L106-L115` → after: `L112-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040dR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040d) · [After (L112-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/685.js#L112-L115) · [Before (L106-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/685.js#L106-L115)

```diff
-       Is = qs(57233),
-       ks = qs(57236),
-       xs = qs(57243),
-       Ls = qs(57248),
-       Ts = qs(57254),
-       ls = qs(57257),
-       As = qs(57263),
-       fs = qs(57265),
-       Rs = qs(57273),
-       ys = qs(57275);
+       Us = ts(57235),
+       ys = ts(57242),
+       Ws = ts(57244),
+       is = ts(57248);
```

#### 9. `bundles/bloxd.io/chunks/js/685.js` (Changed code · before: `L119` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040dR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040d) · [After (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/685.js#L119) · [Before (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/685.js#L119)

```diff
-     const hs = [as.e, Ys.c, bs.e, gs.e, vs.c, Fs.b, zs.e, Xs.b, ds.b, os.e, Bs.d, Os.b, is.c, Ds.e, Zs, Us.b, Qs.c, Ws.e, Es.b, cs.d, Ss.e, ps.e, Hs.b, Ks.c, ns.c, Is.d, ks.c, xs.b, Ls.c, Ts.c, ls.c, As.e, fs.e, Rs.d, ys.e];
+     const Qs = [os.c, Es.d, Ps.e, Os.b, zs.d, hs.b, ps.b, xs.b, Ds.e, qs.c, fs.c, Hs.e, Ts.e, Ms.d, As, Ss.b, us.b, ns.c, vs.e, ls.e, Vs.b, Gs.b, as.e, Fs.b, Bs.c, bs.d, cs.e, Ks.e, Rs.e, Ls.b, gs.b, Us.e, ys.b, Ws.b, is.b];
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/686.js` (03psyh.04fd175c → g2svyd.62c6887b)

- **File**: `bundles/bloxd.io/chunks/js/686.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-945bae06ee162af4146e298f47fd978f3e4a0c331b10b358e35cd2bbf6e78c4a)

#### 1. `bundles/bloxd.io/chunks/js/686.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-945bae06ee162af4146e298f47fd978f3e4a0c331b10b358e35cd2bbf6e78c4aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-945bae06ee162af4146e298f47fd978f3e4a0c331b10b358e35cd2bbf6e78c4a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/686.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/686.js#L4)

```diff
-   57155: (ss, Ms, qs) => {
+   57131: (ss, Cs, ts) => {
```

#### 2. `bundles/bloxd.io/chunks/js/686.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-945bae06ee162af4146e298f47fd978f3e4a0c331b10b358e35cd2bbf6e78c4aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-945bae06ee162af4146e298f47fd978f3e4a0c331b10b358e35cd2bbf6e78c4a) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/686.js#L8-L9) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/686.js#L8-L9)

```diff
-     var Ps = qs(43379);
-     const as = "instancesDeclaration",
+     var ks = ts(43442);
+     const os = "instancesDeclaration",
```

#### 3. `bundles/bloxd.io/chunks/js/686.js` (Changed code · before: `L11` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-945bae06ee162af4146e298f47fd978f3e4a0c331b10b358e35cd2bbf6e78c4aR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-945bae06ee162af4146e298f47fd978f3e4a0c331b10b358e35cd2bbf6e78c4a) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/686.js#L11) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/686.js#L11)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 4. `bundles/bloxd.io/chunks/js/686.js` (Changed code · before: `L13` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-945bae06ee162af4146e298f47fd978f3e4a0c331b10b358e35cd2bbf6e78c4aR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-945bae06ee162af4146e298f47fd978f3e4a0c331b10b358e35cd2bbf6e78c4a) · [After (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/686.js#L13) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/686.js#L13)

```diff
-       name: as,
+       name: os,
```

#### 5. `bundles/bloxd.io/chunks/js/686.js` (Changed code · before: `L17` → after: `L17-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-945bae06ee162af4146e298f47fd978f3e4a0c331b10b358e35cd2bbf6e78c4aR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-945bae06ee162af4146e298f47fd978f3e4a0c331b10b358e35cd2bbf6e78c4a) · [After (L17-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/686.js#L17-L43) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/686.js#L17)

```diff
-   57222: (ss, Ms, qs) => {
+   57197: (ss, Cs, ts) => {
+     ts.d(Cs, {
+       b: () => Ps
+     });
+     var ks = ts(43442);
+     const os = "instancesVertex",
+       Es = "#ifdef INSTANCES\nvar finalWorld=mat4x4<f32>(vertexInputs.world0,vertexInputs.world1,vertexInputs.world2,vertexInputs.world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nvar finalPreviousWorld=m … [truncated]
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
+     const Ps = {
+       name: os,
+       shader: Es
+     }
+   },
+   57097: (ss, Cs, ts) => {
+     ts.d(Cs, {
+       d: () => Ps
+ ... (11 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/686.js` (Changed code · before: `L21-L24` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-945bae06ee162af4146e298f47fd978f3e4a0c331b10b358e35cd2bbf6e78c4aR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-945bae06ee162af4146e298f47fd978f3e4a0c331b10b358e35cd2bbf6e78c4a) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/686.js#L47-L50) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/686.js#L21-L24)

```diff
-     var Ps = qs(43379);
-     const as = "instancesVertex",
-       Ys = "#ifdef INSTANCES\nvar finalWorld=mat4x4<f32>(vertexInputs.world0,vertexInputs.world1,vertexInputs.world2,vertexInputs.world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nvar finalPreviousWorld=m … [truncated]
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     var ks = ts(43442);
+     const os = "sceneUboDeclaration",
+       Es = "struct Scene {viewProjection : mat4x4<f32>,\n#ifdef MULTIVIEW\nviewProjectionR : mat4x4<f32>,\n#endif \nview : mat4x4<f32>,\nprojection : mat4x4<f32>,\nvEyePosition : vec4<f32>,\ninverseProjection : mat4x4<f32>,};\n#define SCENE_UBO\nvar<uniform> scene : Scene;\n";
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 7. `bundles/bloxd.io/chunks/js/686.js` (Changed code · before: `L26` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-945bae06ee162af4146e298f47fd978f3e4a0c331b10b358e35cd2bbf6e78c4aR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-945bae06ee162af4146e298f47fd978f3e4a0c331b10b358e35cd2bbf6e78c4a) · [After (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/686.js#L52) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/686.js#L26)

```diff
-       name: as,
+       name: os,
```

#### 8. `bundles/bloxd.io/chunks/js/686.js` (Changed code · before: `L30-L56` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-945bae06ee162af4146e298f47fd978f3e4a0c331b10b358e35cd2bbf6e78c4aR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-945bae06ee162af4146e298f47fd978f3e4a0c331b10b358e35cd2bbf6e78c4a) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/686.js#L56) · [Before (L30-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/686.js#L30-L56)

```diff
-   57131: (ss, Ms, qs) => {
-     qs.d(Ms, {
-       c: () => bs
-     });
-     var Ps = qs(43379);
-     const as = "meshUboDeclaration",
-       Ys = "struct Mesh {world : mat4x4<f32>,\nvisibility : f32,};var<uniform> mesh : Mesh;\n#define WORLD_UBO\n";
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
-     const bs = {
-       name: as,
-       shader: Ys
-     }
-   },
-   57129: (ss, Ms, qs) => {
-     qs.d(Ms, {
-       e: () => bs
- ... (11 more removed lines; see GitHub link above)
+   67759: (ss, Cs, ts) => {
```

#### 9. `bundles/bloxd.io/chunks/js/686.js` (Changed code · before: `L60-L62` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-945bae06ee162af4146e298f47fd978f3e4a0c331b10b358e35cd2bbf6e78c4aR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-945bae06ee162af4146e298f47fd978f3e4a0c331b10b358e35cd2bbf6e78c4a) · [After (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/686.js#L60) · [Before (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/686.js#L60-L62)

```diff
-     var Ps = qs(43379),
-       as = qs(57155),
-       Ys = qs(57129),
+     var ks = ts(43442),
```

#### 10. `bundles/bloxd.io/chunks/js/686.js` (Changed code · before: `L64` → after: `L62-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-945bae06ee162af4146e298f47fd978f3e4a0c331b10b358e35cd2bbf6e78c4aR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-945bae06ee162af4146e298f47fd978f3e4a0c331b10b358e35cd2bbf6e78c4a) · [After (L62-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/686.js#L62-L64) · [Before (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/686.js#L64)

```diff
-       gs = qs(57222);
+       Es = ts(57095),
+       Ps = ts(57097),
+       Os = ts(57197);
```

#### 11. `bundles/bloxd.io/chunks/js/686.js` (Changed code · before: `L68` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-945bae06ee162af4146e298f47fd978f3e4a0c331b10b358e35cd2bbf6e78c4aR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-945bae06ee162af4146e298f47fd978f3e4a0c331b10b358e35cd2bbf6e78c4a) · [After (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/686.js#L68) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/686.js#L68)

```diff
-     const zs = [as.b, Ys.e, bs.c, gs.c];
+     const ps = [os.b, Es.c, Ps.d, Os.b];
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/687.js` (03psyh.04fd175c → g2svyd.62c6887b)

- **File**: `bundles/bloxd.io/chunks/js/687.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52e)

#### 1. `bundles/bloxd.io/chunks/js/687.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/687.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/687.js#L4)

```diff
-   57133: (ss, Ms, qs) => {
+   57102: (ss, Cs, ts) => {
```

#### 2. `bundles/bloxd.io/chunks/js/687.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52e) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/687.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/687.js#L8-L10)

```diff
-     var Ps = qs(43379);
-     qs(57129), qs(57131);
-     const as = "defaultUboDeclaration",
+     var ks = ts(43442);
+     ts(57095), ts(57097);
+     const os = "defaultUboDeclaration",
```

#### 3. `bundles/bloxd.io/chunks/js/687.js` (Changed code · before: `L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52eR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52e) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/687.js#L12) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/687.js#L12)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 4. `bundles/bloxd.io/chunks/js/687.js` (Changed code · before: `L14` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52eR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52e) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/687.js#L14) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/687.js#L14)

```diff
-       name: as,
+       name: os,
```

#### 5. `bundles/bloxd.io/chunks/js/687.js` (Changed code · before: `L18` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52eR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52e) · [After (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/687.js#L18) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/687.js#L18)

```diff
-   57138: (ss, Ms, qs) => {
+   57115: (ss, Cs, ts) => {
```

#### 6. `bundles/bloxd.io/chunks/js/687.js` (Changed code · before: `L20` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52eR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52e) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/687.js#L20) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/687.js#L20)

```diff
-       c: () => bs
+       d: () => Ps
```

#### 7. `bundles/bloxd.io/chunks/js/687.js` (Changed code · before: `L22-L23` → after: `L22-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52eR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52e) · [After (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/687.js#L22-L23) · [Before (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/687.js#L22-L23)

```diff
-     var Ps = qs(43379);
-     const as = "helperFunctions",
+     var ks = ts(43442);
+     const os = "helperFunctions",
```

#### 8. `bundles/bloxd.io/chunks/js/687.js` (Changed code · before: `L25` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52eR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52e) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/687.js#L25) · [Before (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/687.js#L25)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 9. `bundles/bloxd.io/chunks/js/687.js` (Changed code · before: `L27` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52eR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52e) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/687.js#L27) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/687.js#L27)

```diff
-       name: as,
+       name: os,
```

#### 10. `bundles/bloxd.io/chunks/js/687.js` (Changed code · before: `L31` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52eR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52e) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/687.js#L31) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/687.js#L31)

```diff
-   57129: (ss, Ms, qs) => {
+   57095: (ss, Cs, ts) => {
```

#### 11. `bundles/bloxd.io/chunks/js/687.js` (Changed code · before: `L33` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52eR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52e) · [After (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/687.js#L33) · [Before (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/687.js#L33)

```diff
-       e: () => bs
+       c: () => Ps
```

#### 12. `bundles/bloxd.io/chunks/js/687.js` (Changed code · before: `L35-L36` → after: `L35-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52eR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52e) · [After (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/687.js#L35-L36) · [Before (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/687.js#L35-L36)

```diff
-     var Ps = qs(43379);
-     const as = "sceneUboDeclaration",
+     var ks = ts(43442);
+     const os = "sceneUboDeclaration",
```

#### 13. `bundles/bloxd.io/chunks/js/687.js` (Changed code · before: `L38` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52eR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52e) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/687.js#L38) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/687.js#L38)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 14. `bundles/bloxd.io/chunks/js/687.js` (Changed code · before: `L40` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52eR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52e) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/687.js#L40) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/687.js#L40)

```diff
-       name: as,
+       name: os,
```

#### 15. `bundles/bloxd.io/chunks/js/687.js` (Changed code · before: `L44` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52eR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52e) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/687.js#L44) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/687.js#L44)

```diff
-   57280: (ss, Ms, qs) => {
+   57251: (ss, Cs, ts) => {
```

#### 16. `bundles/bloxd.io/chunks/js/687.js` (Changed code · before: `L48-L59` → after: `L48-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52eR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52e) · [After (L48-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/687.js#L48-L59) · [Before (L48-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/687.js#L48-L59)

```diff
-     var Ps = qs(43379),
-       as = qs(57129),
-       Ys = qs(57131),
-       bs = qs(57133),
-       gs = qs(57285),
-       vs = qs(57291),
-       Fs = qs(57293),
-       zs = qs(57170),
-       Xs = qs(57138),
-       ds = qs(57298),
-       os = qs(57305),
-       Bs = qs(57309);
+     var ks = ts(43442),
+       os = ts(57095),
+       Es = ts(57097),
+       Ps = ts(57102),
+       Os = ts(57254),
+       zs = ts(57262),
+       hs = ts(57271),
+       ps = ts(57137),
+       xs = ts(57115),
+       Ds = ts(57277),
+       qs = ts(57284),
+       fs = ts(57289);
```

#### 17. `bundles/bloxd.io/chunks/js/687.js` (Changed code · before: `L74-L75` → after: `L74-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52eR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52e) · [After (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/687.js#L74-L75) · [Before (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/687.js#L74-L75)

```diff
-     var Us = qs(57314),
-       Qs = qs(57316);
+     var Ss = ts(57295),
+       us = ts(57301);
```

#### 18. `bundles/bloxd.io/chunks/js/687.js` (Changed code · before: `L83-L86` → after: `L83-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52eR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52e) · [After (L83-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/687.js#L83-L90) · [Before (L83-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/687.js#L83-L86)

```diff
-     var Ss = qs(57325),
-       ps = qs(57328),
-       Hs = qs(57337),
-       Ks = qs(57342),
+     var Vs = ts(57310),
+       Gs = ts(57319),
+       as = ts(57324),
+       Fs = ts(57327),
+       Bs = ts(57333),
+       bs = ts(57338),
+       cs = ts(57340),
+       Ks = ts(57166),
```

#### 19. `bundles/bloxd.io/chunks/js/687.js` (Changed code · before: `L88-L94` → after: `L92-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52eR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52e) · [After (L92-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/687.js#L92-L94) · [Before (L88-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/687.js#L88-L94)

```diff
-       Is = qs(57358),
-       ks = qs(57367),
-       xs = qs(57206),
-       Ls = qs(57372),
-       Ts = qs(57379),
-       ls = qs(57381),
-       As = qs(57383);
+       Ls = ts(57353),
+       gs = ts(57357),
+       Us = ts(57366);
```

#### 20. `bundles/bloxd.io/chunks/js/687.js` (Changed code · before: `L102-L107` → after: `L102-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52eR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52e) · [After (L102-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/687.js#L102-L107) · [Before (L102-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/687.js#L102-L107)

```diff
-     var Cs = qs(57388),
-       es = qs(57396),
-       hs = qs(57404),
-       Ns = qs(57408),
-       us = qs(57415),
-       Vs = qs(57421);
+     var rs = ts(57375),
+       Zs = ts(57384),
+       Qs = ts(57388),
+       Is = ts(57394),
+       Ys = ts(57401),
+       ds = ts(57409);
```

#### 21. `bundles/bloxd.io/chunks/js/687.js` (Changed code · before: `L111` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52eR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52e) · [After (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/687.js#L111) · [Before (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/687.js#L111)

```diff
-     const ms = [as.e, Ys.c, bs.e, gs.c, vs.e, Fs.b, zs.e, Xs.c, ds.c, os.c, Bs.c, Ds, Zs, Us.c, Qs.b, cs, Ss.e, ps.e, Hs.d, Ks.c, ns.d, Is.c, ks.e, xs.b, Ls.b, Ts.d, ls.e, As.d, ys, Cs.c, es.d, hs.b, Ns.d, us.b, Vs.b];
+     const ms = [os.c, Es.d, Ps.e, Os.c, zs.b, hs.d, ps.c, xs.d, Ds.e, qs.b, fs.b, Ms, As, Ss.b, us.d, ls, Vs.c, Gs.c, as.b, Fs.e, Bs.e, bs.b, cs.b, Ks.e, Rs.e, Ls.b, gs.e, Us.d, is, rs.c, Zs.c, Qs.c, Is.c, Ys.b, ds.b];
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/688.js` (03psyh.04fd175c → g2svyd.62c6887b)

- **File**: `bundles/bloxd.io/chunks/js/688.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eee)

#### 1. `bundles/bloxd.io/chunks/js/688.js` (Changed code · before: `L4` → after: `L4-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eeeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eee) · [After (L4-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/688.js#L4-L30) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/688.js#L4)

```diff
-   57138: (ss, Ms, qs) => {
+   57115: (ss, Cs, ts) => {
+     ts.d(Cs, {
+       d: () => Ps
+     });
+     var ks = ts(43442);
+     const os = "helperFunctions",
+       Es = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
+     const Ps = {
+       name: os,
+       shader: Es
+     }
+   },
+   67516: (ss, Cs, ts) => {
+     ts.d(Cs, {
+       d: () => Ps
+ ... (11 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/688.js` (Changed code · before: `L8-L11` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eeeR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eee) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/688.js#L34-L37) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/688.js#L8-L11)

```diff
-     var Ps = qs(43379);
-     const as = "helperFunctions",
-       Ys = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     var ks = ts(43442);
+     const os = "sceneUboDeclaration",
+       Es = "struct Scene {viewProjection : mat4x4<f32>,\n#ifdef MULTIVIEW\nviewProjectionR : mat4x4<f32>,\n#endif \nview : mat4x4<f32>,\nprojection : mat4x4<f32>,\nvEyePosition : vec4<f32>,\ninverseProjection : mat4x4<f32>,};\n#define SCENE_UBO\nvar<uniform> scene : Scene;\n";
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 3. `bundles/bloxd.io/chunks/js/688.js` (Changed code · before: `L13-L39` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eeeR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eee) · [After (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/688.js#L39) · [Before (L13-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/688.js#L13-L39)

```diff
-       name: as,
-       shader: Ys
-     }
-   },
-   67629: (ss, Ms, qs) => {
-     qs.d(Ms, {
-       c: () => bs
-     });
-     var Ps = qs(43379);
-     const as = "pbrBRDFFunctions",
-       Ys = "#define FRESNEL_MAXIMUM_ON_ROUGH 0.25\n#define BRDF_DIFFUSE_MODEL_EON 0\n#define BRDF_DIFFUSE_MODEL_BURLEY 1\n#define BRDF_DIFFUSE_MODEL_LAMBERT 2\n#define BRDF_DIFFUSE_MODEL_LEGACY 3\n#define DIELECTRIC_SPECULAR_MODEL_GLTF 0\n#define DIELECTRIC_SPECULAR_MODEL_OPENPBR … [truncated]
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
-     const bs = {
-       name: as,
-       shader: Ys
-     }
- ... (11 more removed lines; see GitHub link above)
+       name: os,
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/689.js` (03psyh.04fd175c → g2svyd.62c6887b)

- **File**: `bundles/bloxd.io/chunks/js/689.js` (75 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a)

#### 1. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L4)

```diff
-   57233: (ss, Ms, qs) => {
+   57202: (ss, Cs, ts) => {
```

#### 2. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L8-L9) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L8-L9)

```diff
-     var Ps = qs(43379);
-     const as = "bakedVertexAnimation",
+     var ks = ts(43442);
+     const os = "bakedVertexAnimation",
```

#### 3. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L11` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L11) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L11)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 4. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L13` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L13) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L13)

```diff
-       name: as,
+       name: os,
```

#### 5. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L17)

```diff
-   57150: (ss, Ms, qs) => {
+   57126: (ss, Cs, ts) => {
```

#### 6. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L19)

```diff
-       e: () => bs
+       b: () => Ps
```

#### 7. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L21-L22) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L21-L22)

```diff
-     var Ps = qs(43379);
-     const as = "bakedVertexAnimationDeclaration",
+     var ks = ts(43442);
+     const os = "bakedVertexAnimationDeclaration",
```

#### 8. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L24) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L24)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 9. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L26) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L26)

```diff
-       name: as,
+       name: os,
```

#### 10. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L30)

```diff
-   57145: (ss, Ms, qs) => {
+   57121: (ss, Cs, ts) => {
```

#### 11. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L34-L35` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L34-L35) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L34-L35)

```diff
-     var Ps = qs(43379);
-     const as = "bonesDeclaration",
+     var ks = ts(43442);
+     const os = "bonesDeclaration",
```

#### 12. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L37` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L37) · [Before (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L37)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 13. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L39` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L39) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L39)

```diff
-       name: as,
+       name: os,
```

#### 14. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L43)

```diff
-   57230: (ss, Ms, qs) => {
+   57199: (ss, Cs, ts) => {
```

#### 15. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L47-L48` → after: `L47-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L47-L48) · [Before (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L47-L48)

```diff
-     var Ps = qs(43379);
-     const as = "bonesVertex",
+     var ks = ts(43442);
+     const os = "bonesVertex",
```

#### 16. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L50) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L50)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 17. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L52` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L52) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L52)

```diff
-       name: as,
+       name: os,
```

#### 18. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L56` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L56) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L56)

```diff
-   57254: (ss, Ms, qs) => {
+   57225: (ss, Cs, ts) => {
```

#### 19. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L58` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L58) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L58)

```diff
-       c: () => bs
+       b: () => Ps
```

#### 20. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L60-L61` → after: `L60-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L60-L61) · [Before (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L60-L61)

```diff
-     var Ps = qs(43379);
-     const as = "bumpVertex",
+     var ks = ts(43442);
+     const os = "bumpVertex",
```

#### 21. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L63` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L63) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L63)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 22. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L65` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L65) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L65)

```diff
-       name: as,
+       name: os,
```

#### 23. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L69) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L69)

```diff
-   57257: (ss, Ms, qs) => {
+   57230: (ss, Cs, ts) => {
```

#### 24. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L71) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L71)

```diff
-       c: () => bs
+       b: () => Ps
```

#### 25. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L73-L74` → after: `L73-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L73-L74) · [Before (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L73-L74)

```diff
-     var Ps = qs(43379);
-     const as = "clipPlaneVertex",
+     var ks = ts(43442);
+     const os = "clipPlaneVertex",
```

#### 26. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L76` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L76) · [Before (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L76)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 27. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L78` → after: `L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L78) · [Before (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L78)

```diff
-       name: as,
+       name: os,
```

#### 28. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L82)

```diff
-   57184: (ss, Ms, qs) => {
+   57146: (ss, Cs, ts) => {
```

#### 29. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L84) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L84)

```diff
-       c: () => bs
+       e: () => Ps
```

#### 30. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L86-L87` → after: `L86-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L86-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L86-L87) · [Before (L86-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L86-L87)

```diff
-     var Ps = qs(43379);
-     const as = "clipPlaneVertexDeclaration",
+     var ks = ts(43442);
+     const os = "clipPlaneVertexDeclaration",
```

#### 31. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L89` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L89) · [Before (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L89)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 32. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L91` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L91) · [Before (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L91)

```diff
-       name: as,
+       name: os,
```

#### 33. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L95` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L95) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L95)

```diff
-   67635: (ss, Ms, qs) => {
+   67525: (ss, Cs, ts) => {
```

#### 34. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L97` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L97) · [Before (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L97)

```diff
-       b: () => bs
+       d: () => Ps
```

#### 35. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L99-L100` → after: `L99-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L99-L100) · [Before (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L99-L100)

```diff
-     var Ps = qs(43379);
-     const as = "harmonicsFunctions",
+     var ks = ts(43442);
+     const os = "harmonicsFunctions",
```

#### 36. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L102` → after: `L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L102) · [Before (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L102)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 37. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L104` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L104) · [Before (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L104)

```diff
-       name: as,
+       name: os,
```

#### 38. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L108` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L108) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L108)

```diff
-   57155: (ss, Ms, qs) => {
+   57131: (ss, Cs, ts) => {
```

#### 39. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L112-L113` → after: `L112-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L112-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L112-L113) · [Before (L112-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L112-L113)

```diff
-     var Ps = qs(43379);
-     const as = "instancesDeclaration",
+     var ks = ts(43442);
+     const os = "instancesDeclaration",
```

#### 40. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L115` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L115) · [Before (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L115)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 41. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L117` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L117) · [Before (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L117)

```diff
-       name: as,
+       name: os,
```

#### 42. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L121` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L121) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L121)

```diff
-   57222: (ss, Ms, qs) => {
+   57197: (ss, Cs, ts) => {
```

#### 43. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L123` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L123) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L123)

```diff
-       c: () => bs
+       b: () => Ps
```

#### 44. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L125-L126` → after: `L125-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L125-L126) · [Before (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L125-L126)

```diff
-     var Ps = qs(43379);
-     const as = "instancesVertex",
+     var ks = ts(43442);
+     const os = "instancesVertex",
```

#### 45. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L128` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L128) · [Before (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L128)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 46. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L130` → after: `L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L130) · [Before (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L130)

```diff
-       name: as,
+       name: os,
```

#### 47. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L134` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L134) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L134)

```diff
-   57220: (ss, Ms, qs) => {
+   57188: (ss, Cs, ts) => {
```

#### 48. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L136` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L136) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L136)

```diff
-       b: () => bs
+       e: () => Ps
```

#### 49. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L138-L139` → after: `L138-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L138-L139) · [Before (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L138-L139)

```diff
-     var Ps = qs(43379);
-     const as = "morphTargetsVertex",
+     var ks = ts(43442);
+     const os = "morphTargetsVertex",
```

#### 50. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L141` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L141) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L141)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 51. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L143` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L143) · [Before (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L143)

```diff
-       name: as,
+       name: os,
```

#### 52. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L147` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L147) · [Before (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L147)

```diff
-   57198: (ss, Ms, qs) => {
+   57161: (ss, Cs, ts) => {
```

#### 53. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L149` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L149) · [Before (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L149)

```diff
-       e: () => bs
+       c: () => Ps
```

#### 54. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L151-L152` → after: `L151-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L151-L152) · [Before (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L151-L152)

```diff
-     var Ps = qs(43379);
-     const as = "morphTargetsVertexDeclaration",
+     var ks = ts(43442);
+     const os = "morphTargetsVertexDeclaration",
```

#### 55. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L154` → after: `L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L154) · [Before (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L154)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 56. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L156` → after: `L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L156) · [Before (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L156)

```diff
-       name: as,
+       name: os,
```

#### 57. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L160` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L160) · [Before (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L160)

```diff
-   57218: (ss, Ms, qs) => {
+   57186: (ss, Cs, ts) => {
```

#### 58. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L162` → after: `L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L162) · [Before (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L162)

```diff
-       e: () => bs
+       b: () => Ps
```

#### 59. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L164-L165` → after: `L164-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L164-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L164-L165) · [Before (L164-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L164-L165)

```diff
-     var Ps = qs(43379);
-     const as = "morphTargetsVertexGlobal",
+     var ks = ts(43442);
+     const os = "morphTargetsVertexGlobal",
```

#### 60. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L167` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L167) · [Before (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L167)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 61. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L169` → after: `L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L169) · [Before (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L169)

```diff
-       name: as,
+       name: os,
```

#### 62. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L173` → after: `L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L173) · [Before (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L173)

```diff
-   57193: (ss, Ms, qs) => {
+   57159: (ss, Cs, ts) => {
```

#### 63. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L175` → after: `L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L175) · [Before (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L175)

```diff
-       c: () => bs
+       b: () => Ps
```

#### 64. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L177-L178` → after: `L177-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L177-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L177-L178) · [Before (L177-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L177-L178)

```diff
-     var Ps = qs(43379);
-     const as = "morphTargetsVertexGlobalDeclaration",
+     var ks = ts(43442);
+     const os = "morphTargetsVertexGlobalDeclaration",
```

#### 65. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L180` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L180) · [Before (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L180)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 66. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L182` → after: `L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L182) · [Before (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L182)

```diff
-       name: as,
+       name: os,
```

#### 67. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L186` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L186) · [Before (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L186)

```diff
-   57129: (ss, Ms, qs) => {
+   57095: (ss, Cs, ts) => {
```

#### 68. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L188` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L188) · [Before (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L188)

```diff
-       e: () => bs
+       c: () => Ps
```

#### 69. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L190-L191` → after: `L190-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L190-L191) · [Before (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L190-L191)

```diff
-     var Ps = qs(43379);
-     const as = "sceneUboDeclaration",
+     var ks = ts(43442);
+     const os = "sceneUboDeclaration",
```

#### 70. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L193` → after: `L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L193) · [Before (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L193)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 71. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L195` → after: `L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L195) · [Before (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L195)

```diff
-       name: as,
+       name: os,
```

#### 72. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L199` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L199) · [Before (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L199)

```diff
-   67839: (ss, Ms, qs) => {
+   67707: (ss, Cs, ts) => {
```

#### 73. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L203-L214` → after: `L203-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L203-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L203-L216) · [Before (L203-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L203-L214)

```diff
-     var Ps = qs(43379),
-       as = qs(57145),
-       Ys = qs(57150),
-       bs = qs(57193),
-       gs = qs(57198),
-       vs = qs(57155),
-       Fs = qs(57129),
-       zs = qs(57184),
-       Xs = qs(67635),
-       ds = qs(57218),
-       os = qs(57220),
-       Bs = qs(57222),
+     var ks = ts(43442),
+       os = ts(57121),
+       Es = ts(57126),
+       Ps = ts(57159),
+       Os = ts(57161),
+       zs = ts(57131),
+       hs = ts(57095),
+       ps = ts(57146),
+       xs = ts(67525),
+       Ds = ts(57186),
+       qs = ts(57188),
+       fs = ts(57197),
+       Hs = ts(57199),
+       Ts = ts(57202),
```

#### 74. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L216-L218` → after: `L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L218) · [Before (L216-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L216-L218)

```diff
-       is = qs(57233),
-       Ds = qs(57257),
-       ts = qs(57254);
+       ws = ts(57225);
```

#### 75. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L222` → after: `L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/689.js#L222) · [Before (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/689.js#L222)

```diff
-     const Us = [as.b, Ys.e, bs.c, gs.e, vs.b, Fs.e, zs.c, Xs.b, ds.e, os.b, Bs.c, Os.c, is.d, Ds.c, ts.c];
+     const Ss = [os.b, Es.b, Ps.b, Os.c, zs.b, hs.c, ps.e, xs.d, Ds.b, qs.e, fs.b, Hs.c, Ts.d, Ms.b, ws.b];
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/690.js` (03psyh.04fd175c → g2svyd.62c6887b)

- **File**: `bundles/bloxd.io/chunks/js/690.js` (139 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421)

#### 1. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L4)

```diff
-   57233: (ss, Ms, qs) => {
+   57202: (ss, Cs, ts) => {
```

#### 2. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L8-L9) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L8-L9)

```diff
-     var Ps = qs(43379);
-     const as = "bakedVertexAnimation",
+     var ks = ts(43442);
+     const os = "bakedVertexAnimation",
```

#### 3. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L11` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L11) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L11)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 4. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L13` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L13) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L13)

```diff
-       name: as,
+       name: os,
```

#### 5. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L17)

```diff
-   57150: (ss, Ms, qs) => {
+   57126: (ss, Cs, ts) => {
```

#### 6. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L19)

```diff
-       e: () => bs
+       b: () => Ps
```

#### 7. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L21-L22) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L21-L22)

```diff
-     var Ps = qs(43379);
-     const as = "bakedVertexAnimationDeclaration",
+     var ks = ts(43442);
+     const os = "bakedVertexAnimationDeclaration",
```

#### 8. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L24) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L24)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 9. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L26) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L26)

```diff
-       name: as,
+       name: os,
```

#### 10. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L30)

```diff
-   57145: (ss, Ms, qs) => {
+   57121: (ss, Cs, ts) => {
```

#### 11. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L34-L35` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L34-L35) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L34-L35)

```diff
-     var Ps = qs(43379);
-     const as = "bonesDeclaration",
+     var ks = ts(43442);
+     const os = "bonesDeclaration",
```

#### 12. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L37` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L37) · [Before (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L37)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 13. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L39` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L39) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L39)

```diff
-       name: as,
+       name: os,
```

#### 14. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L43)

```diff
-   57230: (ss, Ms, qs) => {
+   57199: (ss, Cs, ts) => {
```

#### 15. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L47-L48` → after: `L47-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L47-L48) · [Before (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L47-L48)

```diff
-     var Ps = qs(43379);
-     const as = "bonesVertex",
+     var ks = ts(43442);
+     const os = "bonesVertex",
```

#### 16. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L50) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L50)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 17. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L52` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L52) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L52)

```diff
-       name: as,
+       name: os,
```

#### 18. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L56` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L56) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L56)

```diff
-   57257: (ss, Ms, qs) => {
+   57230: (ss, Cs, ts) => {
```

#### 19. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L58` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L58) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L58)

```diff
-       c: () => bs
+       b: () => Ps
```

#### 20. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L60-L61` → after: `L60-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L60-L61) · [Before (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L60-L61)

```diff
-     var Ps = qs(43379);
-     const as = "clipPlaneVertex",
+     var ks = ts(43442);
+     const os = "clipPlaneVertex",
```

#### 21. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L63` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L63) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L63)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 22. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L65` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L65) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L65)

```diff
-       name: as,
+       name: os,
```

#### 23. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L69) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L69)

```diff
-   57184: (ss, Ms, qs) => {
+   57146: (ss, Cs, ts) => {
```

#### 24. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L71) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L71)

```diff
-       c: () => bs
+       e: () => Ps
```

#### 25. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L73-L74` → after: `L73-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L73-L74) · [Before (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L73-L74)

```diff
-     var Ps = qs(43379);
-     const as = "clipPlaneVertexDeclaration",
+     var ks = ts(43442);
+     const os = "clipPlaneVertexDeclaration",
```

#### 26. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L76` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L76) · [Before (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L76)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 27. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L78` → after: `L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L78) · [Before (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L78)

```diff
-       name: as,
+       name: os,
```

#### 28. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L82)

```diff
-   57263: (ss, Ms, qs) => {
+   57235: (ss, Cs, ts) => {
```

#### 29. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L86-L87` → after: `L86-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L86-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L86-L87) · [Before (L86-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L86-L87)

```diff
-     var Ps = qs(43379);
-     const as = "fogVertex",
+     var ks = ts(43442);
+     const os = "fogVertex",
```

#### 30. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L89` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L89) · [Before (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L89)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 31. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L91` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L91) · [Before (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L91)

```diff
-       name: as,
+       name: os,
```

#### 32. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L95` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L95) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L95)

```diff
-   57189: (ss, Ms, qs) => {
+   57148: (ss, Cs, ts) => {
```

#### 33. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L97` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L97) · [Before (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L97)

```diff
-       e: () => bs
+       d: () => Ps
```

#### 34. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L99-L100` → after: `L99-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L99-L100) · [Before (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L99-L100)

```diff
-     var Ps = qs(43379);
-     const as = "fogVertexDeclaration",
+     var ks = ts(43442);
+     const os = "fogVertexDeclaration",
```

#### 35. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L102` → after: `L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L102) · [Before (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L102)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 36. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L104` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L104) · [Before (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L104)

```diff
-       name: as,
+       name: os,
```

#### 37. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L108` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L108) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L108)

```diff
-   57155: (ss, Ms, qs) => {
+   57131: (ss, Cs, ts) => {
```

#### 38. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L112-L113` → after: `L112-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L112-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L112-L113) · [Before (L112-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L112-L113)

```diff
-     var Ps = qs(43379);
-     const as = "instancesDeclaration",
+     var ks = ts(43442);
+     const os = "instancesDeclaration",
```

#### 39. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L115` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L115) · [Before (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L115)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 40. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L117` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L117) · [Before (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L117)

```diff
-       name: as,
+       name: os,
```

#### 41. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L121` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L121) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L121)

```diff
-   57222: (ss, Ms, qs) => {
+   57197: (ss, Cs, ts) => {
```

#### 42. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L123` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L123) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L123)

```diff
-       c: () => bs
+       b: () => Ps
```

#### 43. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L125-L126` → after: `L125-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L125-L126) · [Before (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L125-L126)

```diff
-     var Ps = qs(43379);
-     const as = "instancesVertex",
+     var ks = ts(43442);
+     const os = "instancesVertex",
```

#### 44. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L128` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L128) · [Before (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L128)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 45. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L130` → after: `L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L130) · [Before (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L130)

```diff
-       name: as,
+       name: os,
```

#### 46. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L134` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L134) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L134)

```diff
-   57191: (ss, Ms, qs) => {
+   57155: (ss, Cs, ts) => {
```

#### 47. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L138-L139` → after: `L138-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L138-L139) · [Before (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L138-L139)

```diff
-     var Ps = qs(43379);
-     const as = "lightVxUboDeclaration",
+     var ks = ts(43442);
+     const os = "lightVxUboDeclaration",
```

#### 48. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L141` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L141) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L141)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 49. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L143` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L143) · [Before (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L143)

```diff
-       name: as,
+       name: os,
```

#### 50. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L147` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L147) · [Before (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L147)

```diff
-   57206: (ss, Ms, qs) => {
+   57166: (ss, Cs, ts) => {
```

#### 51. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L149` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L149) · [Before (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L149)

```diff
-       b: () => bs
+       e: () => Ps
```

#### 52. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L151-L152` → after: `L151-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L151-L152) · [Before (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L151-L152)

```diff
-     var Ps = qs(43379);
-     const as = "logDepthDeclaration",
+     var ks = ts(43442);
+     const os = "logDepthDeclaration",
```

#### 53. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L154` → after: `L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L154) · [Before (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L154)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 54. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L156` → after: `L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L156) · [Before (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L156)

```diff
-       name: as,
+       name: os,
```

#### 55. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L160` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L160) · [Before (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L160)

```diff
-   57275: (ss, Ms, qs) => {
+   57248: (ss, Cs, ts) => {
```

#### 56. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L162` → after: `L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L162) · [Before (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L162)

```diff
-       e: () => bs
+       b: () => Ps
```

#### 57. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L164-L165` → after: `L164-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L164-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L164-L165) · [Before (L164-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L164-L165)

```diff
-     var Ps = qs(43379);
-     const as = "logDepthVertex",
+     var ks = ts(43442);
+     const os = "logDepthVertex",
```

#### 58. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L167` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L167) · [Before (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L167)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 59. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L169` → after: `L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L169) · [Before (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L169)

```diff
-       name: as,
+       name: os,
```

#### 60. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L173` → after: `L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L173) · [Before (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L173)

```diff
-   57170: (ss, Ms, qs) => {
+   57137: (ss, Cs, ts) => {
```

#### 61. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L175` → after: `L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L175) · [Before (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L175)

```diff
-       e: () => bs
+       c: () => Ps
```

#### 62. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L177-L178` → after: `L177-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L177-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L177-L178) · [Before (L177-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L177-L178)

```diff
-     var Ps = qs(43379);
-     const as = "mainUVVaryingDeclaration",
+     var ks = ts(43442);
+     const os = "mainUVVaryingDeclaration",
```

#### 63. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L180` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L180) · [Before (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L180)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 64. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L182` → after: `L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L182) · [Before (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L182)

```diff
-       name: as,
+       name: os,
```

#### 65. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L186` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L186) · [Before (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L186)

```diff
-   57131: (ss, Ms, qs) => {
+   57097: (ss, Cs, ts) => {
```

#### 66. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L188` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L188) · [Before (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L188)

```diff
-       c: () => bs
+       d: () => Ps
```

#### 67. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L190-L191` → after: `L190-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L190-L191) · [Before (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L190-L191)

```diff
-     var Ps = qs(43379);
-     const as = "meshUboDeclaration",
+     var ks = ts(43442);
+     const os = "meshUboDeclaration",
```

#### 68. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L193` → after: `L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L193) · [Before (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L193)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 69. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L195` → after: `L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L195) · [Before (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L195)

```diff
-       name: as,
+       name: os,
```

#### 70. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L199` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L199) · [Before (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L199)

```diff
-   57220: (ss, Ms, qs) => {
+   57188: (ss, Cs, ts) => {
```

#### 71. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L201` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L201) · [Before (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L201)

```diff
-       b: () => bs
+       e: () => Ps
```

#### 72. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L203-L204` → after: `L203-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L203-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L203-L204) · [Before (L203-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L203-L204)

```diff
-     var Ps = qs(43379);
-     const as = "morphTargetsVertex",
+     var ks = ts(43442);
+     const os = "morphTargetsVertex",
```

#### 73. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L206` → after: `L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L206) · [Before (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L206)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 74. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L208` → after: `L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L208) · [Before (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L208)

```diff
-       name: as,
+       name: os,
```

#### 75. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L212` → after: `L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L212) · [Before (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L212)

```diff
-   57198: (ss, Ms, qs) => {
+   57161: (ss, Cs, ts) => {
```

#### 76. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L214` → after: `L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L214) · [Before (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L214)

```diff
-       e: () => bs
+       c: () => Ps
```

#### 77. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L216-L217` → after: `L216-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L216-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L216-L217) · [Before (L216-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L216-L217)

```diff
-     var Ps = qs(43379);
-     const as = "morphTargetsVertexDeclaration",
+     var ks = ts(43442);
+     const os = "morphTargetsVertexDeclaration",
```

#### 78. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L219` → after: `L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L219) · [Before (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L219)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 79. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L221` → after: `L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L221) · [Before (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L221)

```diff
-       name: as,
+       name: os,
```

#### 80. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L225` → after: `L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L225) · [Before (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L225)

```diff
-   57218: (ss, Ms, qs) => {
+   57186: (ss, Cs, ts) => {
```

#### 81. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L227` → after: `L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L227) · [Before (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L227)

```diff
-       e: () => bs
+       b: () => Ps
```

#### 82. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L229-L230` → after: `L229-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L229-L230) · [Before (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L229-L230)

```diff
-     var Ps = qs(43379);
-     const as = "morphTargetsVertexGlobal",
+     var ks = ts(43442);
+     const os = "morphTargetsVertexGlobal",
```

#### 83. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L232` → after: `L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L232) · [Before (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L232)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 84. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L234` → after: `L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L234) · [Before (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L234)

```diff
-       name: as,
+       name: os,
```

#### 85. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L238` → after: `L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L238) · [Before (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L238)

```diff
-   57193: (ss, Ms, qs) => {
+   57159: (ss, Cs, ts) => {
```

#### 86. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L240` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L240) · [Before (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L240)

```diff
-       c: () => bs
+       b: () => Ps
```

#### 87. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L242-L243` → after: `L242-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L242-L243) · [Before (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L242-L243)

```diff
-     var Ps = qs(43379);
-     const as = "morphTargetsVertexGlobalDeclaration",
+     var ks = ts(43442);
+     const os = "morphTargetsVertexGlobalDeclaration",
```

#### 88. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L245` → after: `L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L245) · [Before (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L245)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 89. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L247` → after: `L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L247) · [Before (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L247)

```diff
-       name: as,
+       name: os,
```

#### 90. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L251` → after: `L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L251) · [Before (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L251)

```diff
-   57236: (ss, Ms, qs) => {
+   57209: (ss, Cs, ts) => {
```

#### 91. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L253` → after: `L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L253) · [Before (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L253)

```diff
-       c: () => bs
+       e: () => Ps
```

#### 92. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L255-L256` → after: `L255-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L255-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L255-L256) · [Before (L255-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L255-L256)

```diff
-     var Ps = qs(43379);
-     const as = "prePassVertex",
+     var ks = ts(43442);
+     const os = "prePassVertex",
```

#### 93. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L258` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L258) · [Before (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L258)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 94. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L260` → after: `L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L260) · [Before (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L260)

```diff
-       name: as,
+       name: os,
```

#### 95. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L264` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L264) · [Before (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L264)

```diff
-   57162: (ss, Ms, qs) => {
+   57133: (ss, Cs, ts) => {
```

#### 96. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L266` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L266) · [Before (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L266)

```diff
-       b: () => bs
+       e: () => Ps
```

#### 97. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L268-L269` → after: `L268-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L268-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L268-L269) · [Before (L268-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L268-L269)

```diff
-     var Ps = qs(43379);
-     const as = "prePassVertexDeclaration",
+     var ks = ts(43442);
+     const os = "prePassVertexDeclaration",
```

#### 98. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L271` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L271) · [Before (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L271)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 99. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L273` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L273) · [Before (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L273)

```diff
-       name: as,
+       name: os,
```

#### 100. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L277` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L277) · [Before (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L277)

```diff
-   57175: (ss, Ms, qs) => {
+   57139: (ss, Cs, ts) => {
```

#### 101. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L279` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L279) · [Before (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L279)

```diff
-       d: () => bs
+       c: () => Ps
```

#### 102. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L281-L282` → after: `L281-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L281-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L281-L282) · [Before (L281-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L281-L282)

```diff
-     var Ps = qs(43379);
-     const as = "samplerVertexDeclaration",
+     var ks = ts(43442);
+     const os = "samplerVertexDeclaration",
```

#### 103. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L284` → after: `L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L284) · [Before (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L284)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 104. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L286` → after: `L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L286) · [Before (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L286)

```diff
-       name: as,
+       name: os,
```

#### 105. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L290` → after: `L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L290) · [Before (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L290)

```diff
-   57248: (ss, Ms, qs) => {
+   57222: (ss, Cs, ts) => {
```

#### 106. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L292` → after: `L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L292) · [Before (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L292)

```diff
-       c: () => bs
+       e: () => Ps
```

#### 107. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L294-L295` → after: `L294-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L294-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L294-L295) · [Before (L294-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L294-L295)

```diff
-     var Ps = qs(43379);
-     const as = "samplerVertexImplementation",
+     var ks = ts(43442);
+     const os = "samplerVertexImplementation",
```

#### 108. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L297` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L297) · [Before (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L297)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 109. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L299` → after: `L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L299) · [Before (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L299)

```diff
-       name: as,
+       name: os,
```

#### 110. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L303` → after: `L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L303) · [Before (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L303)

```diff
-   57265: (ss, Ms, qs) => {
+   57242: (ss, Cs, ts) => {
```

#### 111. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L305` → after: `L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L305) · [Before (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L305)

```diff
-       e: () => bs
+       b: () => Ps
```

#### 112. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L307-L308` → after: `L307-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L307-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L307-L308) · [Before (L307-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L307-L308)

```diff
-     var Ps = qs(43379);
-     const as = "shadowsVertex",
+     var ks = ts(43442);
+     const os = "shadowsVertex",
```

#### 113. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L310` → after: `L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L310) · [Before (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L310)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 114. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L312` → after: `L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L312) · [Before (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L312)

```diff
-       name: as,
+       name: os,
```

#### 115. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L316` → after: `L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L316) · [Before (L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L316)

```diff
-   57136: (ss, Ms, qs) => {
+   57107: (ss, Cs, ts) => {
```

#### 116. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L318` → after: `L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L318) · [Before (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L318)

```diff
-       e: () => bs
+       b: () => Ps
```

#### 117. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L320-L321` → after: `L320-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L320-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L320-L321) · [Before (L320-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L320-L321)

```diff
-     var Ps = qs(43379);
-     const as = "uvAttributeDeclaration",
+     var ks = ts(43442);
+     const os = "uvAttributeDeclaration",
```

#### 118. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L323` → after: `L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L323) · [Before (L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L323)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 119. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L325` → after: `L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L325) · [Before (L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L325)

```diff
-       name: as,
+       name: os,
```

#### 120. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L329` → after: `L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L329) · [Before (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L329)

```diff
-   57243: (ss, Ms, qs) => {
+   57217: (ss, Cs, ts) => {
```

#### 121. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L331` → after: `L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L331) · [Before (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L331)

```diff
-       b: () => bs
+       e: () => Ps
```

#### 122. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L333-L334` → after: `L333-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L333-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L333-L334) · [Before (L333-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L333-L334)

```diff
-     var Ps = qs(43379);
-     const as = "uvVariableDeclaration",
+     var ks = ts(43442);
+     const os = "uvVariableDeclaration",
```

#### 123. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L336` → after: `L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L336) · [Before (L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L336)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 124. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L338` → after: `L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L338) · [Before (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L338)

```diff
-       name: as,
+       name: os,
```

#### 125. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L342` → after: `L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L342) · [Before (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L342)

```diff
-   57273: (ss, Ms, qs) => {
+   57244: (ss, Cs, ts) => {
```

#### 126. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L344` → after: `L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L344) · [Before (L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L344)

```diff
-       d: () => bs
+       b: () => Ps
```

#### 127. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L346-L347` → after: `L346-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L346-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L346-L347) · [Before (L346-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L346-L347)

```diff
-     var Ps = qs(43379);
-     const as = "vertexColorMixing",
+     var ks = ts(43442);
+     const os = "vertexColorMixing",
```

#### 128. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L349` → after: `L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L349) · [Before (L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L349)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 129. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L351` → after: `L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L351) · [Before (L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L351)

```diff
-       name: as,
+       name: os,
```

#### 130. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L355` → after: `L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L355) · [Before (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L355)

```diff
-   57208: (ss, Ms, qs) => {
+   57174: (ss, Cs, ts) => {
```

#### 131. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L357` → after: `L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L357) · [Before (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L357)

```diff
-       d: () => bs
+       e: () => Ps
```

#### 132. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L359-L360` → after: `L359-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L359-L360) · [Before (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L359-L360)

```diff
-     var Ps = qs(43379);
-     const as = "vertexPullingDeclaration",
+     var ks = ts(43442);
+     const os = "vertexPullingDeclaration",
```

#### 133. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L362` → after: `L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L362) · [Before (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L362)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 134. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L364` → after: `L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L364) · [Before (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L364)

```diff
-       name: as,
+       name: os,
```

#### 135. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L368` → after: `L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L368) · [Before (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L368)

```diff
-   57210: (ss, Ms, qs) => {
+   57181: (ss, Cs, ts) => {
```

#### 136. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L370` → after: `L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L370) · [Before (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L370)

```diff
-       e: () => bs
+       b: () => Ps
```

#### 137. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L372-L373` → after: `L372-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L372-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L372-L373) · [Before (L372-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L372-L373)

```diff
-     var Ps = qs(43379);
-     const as = "vertexPullingVertex",
+     var ks = ts(43442);
+     const os = "vertexPullingVertex",
```

#### 138. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L375` → after: `L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L375) · [Before (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L375)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 139. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L377` → after: `L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/690.js#L377) · [Before (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/690.js#L377)

```diff
-       name: as,
+       name: os,
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/691.js` (03psyh.04fd175c → g2svyd.62c6887b)

- **File**: `bundles/bloxd.io/chunks/js/691.js` (111 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069)

#### 1. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L4)

```diff
-   57379: (ss, Ms, qs) => {
+   57353: (ss, Cs, ts) => {
```

#### 2. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L6)

```diff
-       d: () => bs
+       b: () => Ps
```

#### 3. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L8-L9) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L8-L9)

```diff
-     var Ps = qs(43379);
-     const as = "clipPlaneFragment",
+     var ks = ts(43442);
+     const os = "clipPlaneFragment",
```

#### 4. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L11` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L11) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L11)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 5. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L13` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L13) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L13)

```diff
-       name: as,
+       name: os,
```

#### 6. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L17)

```diff
-   57367: (ss, Ms, qs) => {
+   57340: (ss, Cs, ts) => {
```

#### 7. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L19)

```diff
-       e: () => bs
+       b: () => Ps
```

#### 8. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L21-L22) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L21-L22)

```diff
-     var Ps = qs(43379);
-     const as = "clipPlaneFragmentDeclaration",
+     var ks = ts(43442);
+     const os = "clipPlaneFragmentDeclaration",
```

#### 9. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L24) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L24)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 10. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L26) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L26)

```diff
-       name: as,
+       name: os,
```

#### 11. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L30)

```diff
-   57309: (ss, Ms, qs) => {
+   57289: (ss, Cs, ts) => {
```

#### 12. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L32)

```diff
-       c: () => bs
+       b: () => Ps
```

#### 13. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L34-L35` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L34-L35) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L34-L35)

```diff
-     var Ps = qs(43379);
-     const as = "clusteredLightingFunctions",
+     var ks = ts(43442);
+     const os = "clusteredLightingFunctions",
```

#### 14. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L37` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L37) · [Before (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L37)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 15. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L39` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L39) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L39)

```diff
-       name: as,
+       name: os,
```

#### 16. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L43)

```diff
-   57388: (ss, Ms, qs) => {
+   57375: (ss, Cs, ts) => {
```

#### 17. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L47-L48` → after: `L47-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L47-L48) · [Before (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L47-L48)

```diff
-     var Ps = qs(43379);
-     const as = "depthPrePass",
+     var ks = ts(43442);
+     const os = "depthPrePass",
```

#### 18. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L50) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L50)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 19. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L52` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L52) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L52)

```diff
-       name: as,
+       name: os,
```

#### 20. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L56` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L56) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L56)

```diff
-   57408: (ss, Ms, qs) => {
+   57394: (ss, Cs, ts) => {
```

#### 21. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L58` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L58) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L58)

```diff
-       d: () => bs
+       c: () => Ps
```

#### 22. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L60-L61` → after: `L60-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L60-L61) · [Before (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L60-L61)

```diff
-     var Ps = qs(43379);
-     const as = "fogFragment",
+     var ks = ts(43442);
+     const os = "fogFragment",
```

#### 23. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L63` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L63) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L63)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 24. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L65` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L65) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L65)

```diff
-       name: as,
+       name: os,
```

#### 25. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L69) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L69)

```diff
-   57372: (ss, Ms, qs) => {
+   57349: (ss, Cs, ts) => {
```

#### 26. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L71) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L71)

```diff
-       b: () => bs
+       e: () => Ps
```

#### 27. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L73-L74` → after: `L73-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L73-L74) · [Before (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L73-L74)

```diff
-     var Ps = qs(43379);
-     const as = "fogFragmentDeclaration",
+     var ks = ts(43442);
+     const os = "fogFragmentDeclaration",
```

#### 28. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L76` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L76) · [Before (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L76)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 29. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L78` → after: `L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L78) · [Before (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L78)

```diff
-       name: as,
+       name: os,
```

#### 30. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L82)

```diff
-   57328: (ss, Ms, qs) => {
+   57319: (ss, Cs, ts) => {
```

#### 31. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L84) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L84)

```diff
-       e: () => bs
+       c: () => Ps
```

#### 32. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L86-L87` → after: `L86-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L86-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L86-L87) · [Before (L86-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L86-L87)

```diff
-     var Ps = qs(43379);
-     const as = "imageProcessingDeclaration",
+     var ks = ts(43442);
+     const os = "imageProcessingDeclaration",
```

#### 33. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L89` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L89) · [Before (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L89)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 34. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L91` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L91) · [Before (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L91)

```diff
-       name: as,
+       name: os,
```

#### 35. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L95` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L95) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L95)

```diff
-   57337: (ss, Ms, qs) => {
+   57324: (ss, Cs, ts) => {
```

#### 36. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L97` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L97) · [Before (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L97)

```diff
-       d: () => bs
+       b: () => Ps
```

#### 37. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L99-L100` → after: `L99-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L99-L100) · [Before (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L99-L100)

```diff
-     var Ps = qs(43379);
-     const as = "imageProcessingFunctions",
+     var ks = ts(43442);
+     const os = "imageProcessingFunctions",
```

#### 38. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L102` → after: `L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L102) · [Before (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L102)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 39. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L104` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L104) · [Before (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L104)

```diff
-       name: as,
+       name: os,
```

#### 40. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L108` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L108) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L108)

```diff
-   57298: (ss, Ms, qs) => {
+   57277: (ss, Cs, ts) => {
```

#### 41. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L110` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L110) · [Before (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L110)

```diff
-       c: () => bs
+       e: () => Ps
```

#### 42. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L112-L113` → after: `L112-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L112-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L112-L113) · [Before (L112-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L112-L113)

```diff
-     var Ps = qs(43379);
-     const as = "lightUboDeclaration",
+     var ks = ts(43442);
+     const os = "lightUboDeclaration",
```

#### 43. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L115` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L115) · [Before (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L115)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 44. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L117` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L117) · [Before (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L117)

```diff
-       name: as,
+       name: os,
```

#### 45. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L121` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L121) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L121)

```diff
-   57206: (ss, Ms, qs) => {
+   57166: (ss, Cs, ts) => {
```

#### 46. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L123` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L123) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L123)

```diff
-       b: () => bs
+       e: () => Ps
```

#### 47. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L125-L126` → after: `L125-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L125-L126) · [Before (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L125-L126)

```diff
-     var Ps = qs(43379);
-     const as = "logDepthDeclaration",
+     var ks = ts(43442);
+     const os = "logDepthDeclaration",
```

#### 48. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L128` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L128) · [Before (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L128)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 49. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L130` → after: `L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L130) · [Before (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L130)

```diff
-       name: as,
+       name: os,
```

#### 50. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L134` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L134) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L134)

```diff
-   57404: (ss, Ms, qs) => {
+   57388: (ss, Cs, ts) => {
```

#### 51. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L136` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L136) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L136)

```diff
-       b: () => bs
+       c: () => Ps
```

#### 52. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L138-L139` → after: `L138-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L138-L139) · [Before (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L138-L139)

```diff
-     var Ps = qs(43379);
-     const as = "logDepthFragment",
+     var ks = ts(43442);
+     const os = "logDepthFragment",
```

#### 53. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L141` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L141) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L141)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 54. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L143` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L143) · [Before (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L143)

```diff
-       name: as,
+       name: os,
```

#### 55. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L147` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L147) · [Before (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L147)

```diff
-   57305: (ss, Ms, qs) => {
+   57284: (ss, Cs, ts) => {
```

#### 56. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L149` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L149) · [Before (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L149)

```diff
-       c: () => bs
+       b: () => Ps
```

#### 57. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L151-L152` → after: `L151-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L151-L152) · [Before (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L151-L152)

```diff
-     var Ps = qs(43379);
-     const as = "ltcHelperFunctions",
+     var ks = ts(43442);
+     const os = "ltcHelperFunctions",
```

#### 58. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L154` → after: `L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L154) · [Before (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L154)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 59. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L156` → after: `L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L156) · [Before (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L156)

```diff
-       name: as,
+       name: os,
```

#### 60. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L160` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L160) · [Before (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L160)

```diff
-   57170: (ss, Ms, qs) => {
+   57137: (ss, Cs, ts) => {
```

#### 61. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L162` → after: `L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L162) · [Before (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L162)

```diff
-       e: () => bs
+       c: () => Ps
```

#### 62. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L164-L165` → after: `L164-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L164-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L164-L165) · [Before (L164-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L164-L165)

```diff
-     var Ps = qs(43379);
-     const as = "mainUVVaryingDeclaration",
+     var ks = ts(43442);
+     const os = "mainUVVaryingDeclaration",
```

#### 63. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L167` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L167) · [Before (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L167)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 64. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L169` → after: `L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L169) · [Before (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L169)

```diff
-       name: as,
+       name: os,
```

#### 65. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L173` → after: `L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L173) · [Before (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L173)

```diff
-   57415: (ss, Ms, qs) => {
+   57401: (ss, Cs, ts) => {
```

#### 66. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L177-L178` → after: `L177-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L177-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L177-L178) · [Before (L177-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L177-L178)

```diff
-     var Ps = qs(43379);
-     const as = "meshBlendTagFragmentOutput",
+     var ks = ts(43442);
+     const os = "meshBlendTagFragmentOutput",
```

#### 67. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L180` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L180) · [Before (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L180)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 68. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L182` → after: `L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L182) · [Before (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L182)

```diff
-       name: as,
+       name: os,
```

#### 69. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L186` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L186) · [Before (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L186)

```diff
-   57131: (ss, Ms, qs) => {
+   57097: (ss, Cs, ts) => {
```

#### 70. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L188` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L188) · [Before (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L188)

```diff
-       c: () => bs
+       d: () => Ps
```

#### 71. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L190-L191` → after: `L190-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L190-L191) · [Before (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L190-L191)

```diff
-     var Ps = qs(43379);
-     const as = "meshUboDeclaration",
+     var ks = ts(43442);
+     const os = "meshUboDeclaration",
```

#### 72. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L193` → after: `L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L193) · [Before (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L193)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 73. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L195` → after: `L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L195) · [Before (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L195)

```diff
-       name: as,
+       name: os,
```

#### 74. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L199` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L199) · [Before (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L199)

```diff
-   57285: (ss, Ms, qs) => {
+   57254: (ss, Cs, ts) => {
```

#### 75. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L203-L204` → after: `L203-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L203-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L203-L204) · [Before (L203-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L203-L204)

```diff
-     var Ps = qs(43379);
-     const as = "objectIdFunctions",
+     var ks = ts(43442);
+     const os = "objectIdFunctions",
```

#### 76. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L206` → after: `L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L206) · [Before (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L206)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 77. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L208` → after: `L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L208) · [Before (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L208)

```diff
-       name: as,
+       name: os,
```

#### 78. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L212` → after: `L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L212) · [Before (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L212)

```diff
-   57293: (ss, Ms, qs) => {
+   57271: (ss, Cs, ts) => {
```

#### 79. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L214` → after: `L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L214) · [Before (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L214)

```diff
-       b: () => bs
+       d: () => Ps
```

#### 80. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L216-L217` → after: `L216-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L216-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L216-L217) · [Before (L216-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L216-L217)

```diff
-     var Ps = qs(43379);
-     const as = "oitDeclaration",
+     var ks = ts(43442);
+     const os = "oitDeclaration",
```

#### 81. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L219` → after: `L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L219) · [Before (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L219)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 82. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L221` → after: `L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L221) · [Before (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L221)

```diff
-       name: as,
+       name: os,
```

#### 83. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L225` → after: `L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L225) · [Before (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L225)

```diff
-   57421: (ss, Ms, qs) => {
+   57409: (ss, Cs, ts) => {
```

#### 84. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L229-L230` → after: `L229-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L229-L230) · [Before (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L229-L230)

```diff
-     var Ps = qs(43379);
-     const as = "oitFragment",
+     var ks = ts(43442);
+     const os = "oitFragment",
```

#### 85. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L232` → after: `L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L232) · [Before (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L232)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 86. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L234` → after: `L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L234) · [Before (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L234)

```diff
-       name: as,
+       name: os,
```

#### 87. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L238` → after: `L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L238) · [Before (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L238)

```diff
-   57291: (ss, Ms, qs) => {
+   57262: (ss, Cs, ts) => {
```

#### 88. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L240` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L240) · [Before (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L240)

```diff
-       e: () => bs
+       b: () => Ps
```

#### 89. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L242-L244` → after: `L242-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L242-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L242-L244) · [Before (L242-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L242-L244)

```diff
-     var Ps = qs(43379);
-     qs(57285);
-     const as = "prePassDeclaration",
+     var ks = ts(43442);
+     ts(57254);
+     const os = "prePassDeclaration",
```

#### 90. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L246` → after: `L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L246) · [Before (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L246)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 91. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L248` → after: `L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L248) · [Before (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L248)

```diff
-       name: as,
+       name: os,
```

#### 92. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L252` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L252) · [Before (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L252)

```diff
-   57325: (ss, Ms, qs) => {
+   57310: (ss, Cs, ts) => {
```

#### 93. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L254` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L254) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L254)

```diff
-       e: () => bs
+       c: () => Ps
```

#### 94. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L256-L257` → after: `L256-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L256-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L256-L257) · [Before (L256-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L256-L257)

```diff
-     var Ps = qs(43379);
-     const as = "reflectionFunction",
+     var ks = ts(43442);
+     const os = "reflectionFunction",
```

#### 95. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L259` → after: `L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L259) · [Before (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L259)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 96. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L261` → after: `L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L261) · [Before (L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L261)

```diff
-       name: as,
+       name: os,
```

#### 97. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L265` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L265) · [Before (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L265)

```diff
-   57316: (ss, Ms, qs) => {
+   57301: (ss, Cs, ts) => {
```

#### 98. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L267` → after: `L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L267) · [Before (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L267)

```diff
-       b: () => bs
+       d: () => Ps
```

#### 99. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L269-L270` → after: `L269-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L269-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L269-L270) · [Before (L269-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L269-L270)

```diff
-     var Ps = qs(43379);
-     const as = "samplerFragmentDeclaration",
+     var ks = ts(43442);
+     const os = "samplerFragmentDeclaration",
```

#### 100. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L272` → after: `L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L272) · [Before (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L272)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 101. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L274` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L274) · [Before (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L274)

```diff
-       name: as,
+       name: os,
```

#### 102. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L278` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L278) · [Before (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L278)

```diff
-   57314: (ss, Ms, qs) => {
+   57295: (ss, Cs, ts) => {
```

#### 103. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L280` → after: `L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L280) · [Before (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L280)

```diff
-       c: () => bs
+       b: () => Ps
```

#### 104. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L282-L283` → after: `L282-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L282-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L282-L283) · [Before (L282-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L282-L283)

```diff
-     var Ps = qs(43379);
-     const as = "shadowsFragmentFunctions",
+     var ks = ts(43442);
+     const os = "shadowsFragmentFunctions",
```

#### 105. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L285` → after: `L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L285) · [Before (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L285)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 106. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L287` → after: `L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L287) · [Before (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L287)

```diff
-       name: as,
+       name: os,
```

#### 107. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L291` → after: `L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L291) · [Before (L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L291)

```diff
-   57342: (ss, Ms, qs) => {
+   57327: (ss, Cs, ts) => {
```

#### 108. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L293` → after: `L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L293) · [Before (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L293)

```diff
-       c: () => bs
+       e: () => Ps
```

#### 109. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L295-L296` → after: `L295-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L295-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L295-L296) · [Before (L295-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L295-L296)

```diff
-     var Ps = qs(43379);
-     const as = "textureRepetitionFunctions",
+     var ks = ts(43442);
+     const os = "textureRepetitionFunctions",
```

#### 110. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L298` → after: `L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L298) · [Before (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L298)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 111. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L300` → after: `L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/691.js#L300) · [Before (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/691.js#L300)

```diff
-       name: as,
+       name: os,
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/692.js` (03psyh.04fd175c → g2svyd.62c6887b)

- **File**: `bundles/bloxd.io/chunks/js/692.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ff)

#### 1. `bundles/bloxd.io/chunks/js/692.js` (Changed code · before: `L4` → after: `L4-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ffR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ff) · [After (L4-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/692.js#L4-L56) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/692.js#L4)

```diff
-   57379: (ss, Ms, qs) => {
+   57353: (ss, Cs, ts) => {
+     ts.d(Cs, {
+       b: () => Ps
+     });
+     var ks = ts(43442);
+     const os = "clipPlaneFragment",
+       Es = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
+     const Ps = {
+       name: os,
+       shader: Es
+     }
+   },
+   57340: (ss, Cs, ts) => {
+     ts.d(Cs, {
+       b: () => Ps
+ ... (37 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/692.js` (Changed code · before: `L8-L11` → after: `L60-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ffR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ff) · [After (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/692.js#L60-L63) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/692.js#L8-L11)

```diff
-     var Ps = qs(43379);
-     const as = "clipPlaneFragment",
-       Ys = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     var ks = ts(43442);
+     const os = "helperFunctions",
+       Es = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 3. `bundles/bloxd.io/chunks/js/692.js` (Changed code · before: `L13` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ffR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ff) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/692.js#L65) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/692.js#L13)

```diff
-       name: as,
+       name: os,
```

#### 4. `bundles/bloxd.io/chunks/js/692.js` (Changed code · before: `L17` → after: `L69-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ffR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ff) · [After (L69-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/692.js#L69-L95) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/692.js#L17)

```diff
-   57367: (ss, Ms, qs) => {
+   57319: (ss, Cs, ts) => {
+     ts.d(Cs, {
+       c: () => Ps
+     });
+     var ks = ts(43442);
+     const os = "imageProcessingDeclaration",
+       Es = "#ifdef EXPOSURE\nuniform exposureLinear: f32;\n#endif\n#ifdef CONTRAST\nuniform contrast: f32;\n#endif\n#ifdef WHITEBALANCE\nuniform whiteBalanceMatrix: mat3x3f;\n#endif\n#if defined(VIGNETTE) || defined(DITHER)\nuniform vInverseScreenSize: vec2f;\n#endif\n#ifdef VIGN … [truncated]
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
+     const Ps = {
+       name: os,
+       shader: Es
+     }
+   },
+   57324: (ss, Cs, ts) => {
+     ts.d(Cs, {
+       b: () => Ps
+ ... (11 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/692.js` (Changed code · before: `L21-L24` → after: `L99-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ffR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ff) · [After (L99-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/692.js#L99-L102) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/692.js#L21-L24)

```diff
-     var Ps = qs(43379);
-     const as = "clipPlaneFragmentDeclaration",
-       Ys = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: … [truncated]
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     var ks = ts(43442);
+     const os = "logDepthDeclaration",
+       Es = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 6. `bundles/bloxd.io/chunks/js/692.js` (Changed code · before: `L26` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ffR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ff) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/692.js#L104) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/692.js#L26)

```diff
-       name: as,
+       name: os,
```

#### 7. `bundles/bloxd.io/chunks/js/692.js` (Changed code · before: `L30` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ffR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ff) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/692.js#L108) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/692.js#L30)

```diff
-   57408: (ss, Ms, qs) => {
+   57388: (ss, Cs, ts) => {
```

#### 8. `bundles/bloxd.io/chunks/js/692.js` (Changed code · before: `L32` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ffR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ff) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/692.js#L110) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/692.js#L32)

```diff
-       d: () => bs
+       c: () => Ps
```

#### 9. `bundles/bloxd.io/chunks/js/692.js` (Changed code · before: `L34-L37` → after: `L112-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ffR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ff) · [After (L112-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/692.js#L112-L115) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/692.js#L34-L37)

```diff
-     var Ps = qs(43379);
-     const as = "fogFragment",
-       Ys = "#ifdef FOG\nvar fog: f32=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor= vec4f(mix(uniforms.vFogColor,color.rgb,fog),color.a);\n#endif\n";
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     var ks = ts(43442);
+     const os = "logDepthFragment",
+       Es = "#ifdef LOGARITHMICDEPTH\nfragmentOutputs.fragDepth=log2(fragmentInputs.vFragmentDepth)*uniforms.logarithmicDepthConstant*0.5;\n#endif\n";
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 10. `bundles/bloxd.io/chunks/js/692.js` (Changed code · before: `L39` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ffR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ff) · [After (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/692.js#L117) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/692.js#L39)

```diff
-       name: as,
+       name: os,
```

#### 11. `bundles/bloxd.io/chunks/js/692.js` (Changed code · before: `L43` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ffR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ff) · [After (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/692.js#L121) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/692.js#L43)

```diff
-   57372: (ss, Ms, qs) => {
+   57401: (ss, Cs, ts) => {
```

#### 12. `bundles/bloxd.io/chunks/js/692.js` (Changed code · before: `L47-L50` → after: `L125-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ffR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ff) · [After (L125-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/692.js#L125-L128) · [Before (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/692.js#L47-L50)

```diff
-     var Ps = qs(43379);
-     const as = "fogFragmentDeclaration",
-       Ys = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\nconst E=2.71828;uniform vFogInfos: vec4f;uniform vFogColor: vec3f;varying vFogDistance: vec3f;fn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;var fogStart: … [truncated]
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     var ks = ts(43442);
+     const os = "meshBlendTagFragmentOutput",
+       Es = "#if SCENE_MRT_COUNT>{X}\n#if defined(PREPASS_MESH_BLEND_TAG) && PREPASS_MESH_BLEND_TAG_INDEX=={X}\nfragmentOutputs.fragData{X}=meshBlendTagOutput;\n#else\nfragmentOutputs.fragData{X}=fragData[{X}];\n#endif\n#endif\n";
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 13. `bundles/bloxd.io/chunks/js/692.js` (Changed code · before: `L52` → after: `L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ffR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ff) · [After (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/692.js#L130) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/692.js#L52)

```diff
-       name: as,
+       name: os,
```

#### 14. `bundles/bloxd.io/chunks/js/692.js` (Changed code · before: `L56` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ffR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ff) · [After (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/692.js#L134) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/692.js#L56)

```diff
-   57138: (ss, Ms, qs) => {
+   57254: (ss, Cs, ts) => {
```

#### 15. `bundles/bloxd.io/chunks/js/692.js` (Changed code · before: `L60-L63` → after: `L138-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ffR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ff) · [After (L138-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/692.js#L138-L141) · [Before (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/692.js#L60-L63)

```diff
-     var Ps = qs(43379);
-     const as = "helperFunctions",
-       Ys = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     var ks = ts(43442);
+     const os = "objectIdFunctions",
+       Es = "fn encodeObjectId(objectId: f32)->vec4f {\n#ifdef PREPASS_OBJECT_ID_R8\nreturn vec4f(objectId/255.0,0.0,0.0,1.0);\n#else\nlet id=i32(objectId);let encodedId=vec3f(\nf32((id>>16) & 0xFF),\nf32((id>>8) & 0xFF),\nf32(id & 0xFF)\n)/255.0;return vec4f(encodedId,select(0.0, … [truncated]
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 16. `bundles/bloxd.io/chunks/js/692.js` (Changed code · before: `L65` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ffR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ff) · [After (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/692.js#L143) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/692.js#L65)

```diff
-       name: as,
+       name: os,
```

#### 17. `bundles/bloxd.io/chunks/js/692.js` (Changed code · before: `L69` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ffR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ff) · [After (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/692.js#L147) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/692.js#L69)

```diff
-   57328: (ss, Ms, qs) => {
+   57262: (ss, Cs, ts) => {
```

#### 18. `bundles/bloxd.io/chunks/js/692.js` (Changed code · before: `L71` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ffR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ff) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/692.js#L149) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/692.js#L71)

```diff
-       e: () => bs
+       b: () => Ps
```

#### 19. `bundles/bloxd.io/chunks/js/692.js` (Changed code · before: `L73-L76` → after: `L151-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ffR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ff) · [After (L151-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/692.js#L151-L155) · [Before (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/692.js#L73-L76)

```diff
-     var Ps = qs(43379);
-     const as = "imageProcessingDeclaration",
-       Ys = "#ifdef EXPOSURE\nuniform exposureLinear: f32;\n#endif\n#ifdef CONTRAST\nuniform contrast: f32;\n#endif\n#ifdef WHITEBALANCE\nuniform whiteBalanceMatrix: mat3x3f;\n#endif\n#if defined(VIGNETTE) || defined(DITHER)\nuniform vInverseScreenSize: vec2f;\n#endif\n#ifdef VIGN … [truncated]
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     var ks = ts(43442);
+     ts(57254);
+     const os = "prePassDeclaration",
+       Es = "#ifdef PREPASS\n#ifndef PREPASS_CUSTOM_VARYINGS\n#ifdef PREPASS_LOCAL_POSITION\nvarying vPosition : vec3f;\n#endif\n#ifdef PREPASS_DEPTH\nvarying vViewPos: vec3f;\n#endif\n#ifdef PREPASS_NORMALIZED_VIEW_DEPTH\nvarying vNormViewDepth: f32;\n#endif\n#if (defined(PREPASS … [truncated]
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 20. `bundles/bloxd.io/chunks/js/692.js` (Changed code · before: `L78` → after: `L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ffR157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ff) · [After (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/692.js#L157) · [Before (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/692.js#L78)

```diff
-       name: as,
+       name: os,
```

#### 21. `bundles/bloxd.io/chunks/js/692.js` (Changed code · before: `L82-L161` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ffR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ff) · [After (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/692.js#L161) · [Before (L82-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/692.js#L82-L161)

```diff
-   57337: (ss, Ms, qs) => {
-     qs.d(Ms, {
-       d: () => bs
-     });
-     var Ps = qs(43379);
-     const as = "imageProcessingFunctions",
-       Ys = "#if TONEMAPPING==3\nconst PBRNeutralStartCompression: f32=0.8-0.04;const PBRNeutralDesaturation: f32=0.15;fn PBRNeutralToneMapping( color: vec3f )->vec3f {var x: f32=min(color.r,min(color.g,color.b));var offset: f32=select(0.04,x-6.25*x*x,x<0.08);var result=color;resu … [truncated]
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
-     const bs = {
-       name: as,
-       shader: Ys
-     }
-   },
-   57206: (ss, Ms, qs) => {
-     qs.d(Ms, {
-       b: () => bs
- ... (64 more removed lines; see GitHub link above)
+   67217: (ss, Cs, ts) => {
```

#### 22. `bundles/bloxd.io/chunks/js/692.js` (Changed code · before: `L165-L177` → after: `L165-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ffR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ff) · [After (L165-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/692.js#L165-L177) · [Before (L165-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/692.js#L165-L177)

```diff
-     var Ps = qs(43379),
-       as = qs(57285),
-       Ys = qs(57291),
-       bs = qs(57367),
-       gs = qs(57328),
-       vs = qs(57206),
-       Fs = qs(57138),
-       zs = qs(57337),
-       Xs = qs(57372),
-       ds = qs(57379),
-       os = qs(57404),
-       Bs = qs(57408),
-       Os = qs(57415);
+     var ks = ts(43442),
+       os = ts(57254),
+       Es = ts(57262),
+       Ps = ts(57340),
+       Os = ts(57319),
+       zs = ts(57166),
+       hs = ts(57115),
+       ps = ts(57324),
+       xs = ts(57349),
+       Ds = ts(57353),
+       qs = ts(57388),
+       fs = ts(57394),
+       Hs = ts(57401);
```

#### 23. `bundles/bloxd.io/chunks/js/692.js` (Changed code · before: `L188` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ffR188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ff) · [After (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/692.js#L188) · [Before (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/692.js#L188)

```diff
-     const Us = [as.c, Ys.e, bs.e, gs.e, vs.b, Fs.c, zs.d, Xs.b, ds.d, os.b, Bs.d, Os.b, ts];
+     const Ss = [os.c, Es.b, Ps.b, Os.c, zs.e, hs.d, ps.b, xs.e, Ds.b, qs.c, fs.c, Hs.b, ws];
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/693.js` (03psyh.04fd175c → g2svyd.62c6887b)

- **File**: `bundles/bloxd.io/chunks/js/693.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24c)

#### 1. `bundles/bloxd.io/chunks/js/693.js` (Changed code · before: `L4` → after: `L4-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24c) · [After (L4-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/693.js#L4-L56) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/693.js#L4)

```diff
-   57379: (ss, Ms, qs) => {
+   57353: (ss, Cs, ts) => {
+     ts.d(Cs, {
+       b: () => Ps
+     });
+     var ks = ts(43442);
+     const os = "clipPlaneFragment",
+       Es = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
+     const Ps = {
+       name: os,
+       shader: Es
+     }
+   },
+   57340: (ss, Cs, ts) => {
+     ts.d(Cs, {
+       b: () => Ps
+ ... (37 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/693.js` (Changed code · before: `L8-L11` → after: `L60-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24cR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24c) · [After (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/693.js#L60-L63) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/693.js#L8-L11)

```diff
-     var Ps = qs(43379);
-     const as = "clipPlaneFragment",
-       Ys = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     var ks = ts(43442);
+     const os = "helperFunctions",
+       Es = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 3. `bundles/bloxd.io/chunks/js/693.js` (Changed code · before: `L13` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24cR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24c) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/693.js#L65) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/693.js#L13)

```diff
-       name: as,
+       name: os,
```

#### 4. `bundles/bloxd.io/chunks/js/693.js` (Changed code · before: `L17` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24cR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24c) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/693.js#L69) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/693.js#L17)

```diff
-   57367: (ss, Ms, qs) => {
+   57166: (ss, Cs, ts) => {
```

#### 5. `bundles/bloxd.io/chunks/js/693.js` (Changed code · before: `L21-L24` → after: `L73-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24cR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24c) · [After (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/693.js#L73-L76) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/693.js#L21-L24)

```diff
-     var Ps = qs(43379);
-     const as = "clipPlaneFragmentDeclaration",
-       Ys = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: … [truncated]
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     var ks = ts(43442);
+     const os = "logDepthDeclaration",
+       Es = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 6. `bundles/bloxd.io/chunks/js/693.js` (Changed code · before: `L26` → after: `L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24cR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24c) · [After (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/693.js#L78) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/693.js#L26)

```diff
-       name: as,
+       name: os,
```

#### 7. `bundles/bloxd.io/chunks/js/693.js` (Changed code · before: `L30` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24cR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24c) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/693.js#L82) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/693.js#L30)

```diff
-   57408: (ss, Ms, qs) => {
+   57388: (ss, Cs, ts) => {
```

#### 8. `bundles/bloxd.io/chunks/js/693.js` (Changed code · before: `L32` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24cR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24c) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/693.js#L84) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/693.js#L32)

```diff
-       d: () => bs
+       c: () => Ps
```

#### 9. `bundles/bloxd.io/chunks/js/693.js` (Changed code · before: `L34-L37` → after: `L86-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24cR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24c) · [After (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/693.js#L86-L89) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/693.js#L34-L37)

```diff
-     var Ps = qs(43379);
-     const as = "fogFragment",
-       Ys = "#ifdef FOG\nvar fog: f32=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor= vec4f(mix(uniforms.vFogColor,color.rgb,fog),color.a);\n#endif\n";
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     var ks = ts(43442);
+     const os = "logDepthFragment",
+       Es = "#ifdef LOGARITHMICDEPTH\nfragmentOutputs.fragDepth=log2(fragmentInputs.vFragmentDepth)*uniforms.logarithmicDepthConstant*0.5;\n#endif\n";
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 10. `bundles/bloxd.io/chunks/js/693.js` (Changed code · before: `L39` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24cR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24c) · [After (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/693.js#L91) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/693.js#L39)

```diff
-       name: as,
+       name: os,
```

#### 11. `bundles/bloxd.io/chunks/js/693.js` (Changed code · before: `L43-L95` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24cR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24c) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/693.js#L95) · [Before (L43-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/693.js#L43-L95)

```diff
-   57372: (ss, Ms, qs) => {
-     qs.d(Ms, {
-       b: () => bs
-     });
-     var Ps = qs(43379);
-     const as = "fogFragmentDeclaration",
-       Ys = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\nconst E=2.71828;uniform vFogInfos: vec4f;uniform vFogColor: vec3f;varying vFogDistance: vec3f;fn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;var fogStart: … [truncated]
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
-     const bs = {
-       name: as,
-       shader: Ys
-     }
-   },
-   57138: (ss, Ms, qs) => {
-     qs.d(Ms, {
-       c: () => bs
- ... (37 more removed lines; see GitHub link above)
+   67247: (ss, Cs, ts) => {
```

#### 12. `bundles/bloxd.io/chunks/js/693.js` (Changed code · before: `L99-L106` → after: `L99-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24cR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24c) · [After (L99-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/693.js#L99-L106) · [Before (L99-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/693.js#L99-L106)

```diff
-     var Ps = qs(43379),
-       as = qs(57367),
-       Ys = qs(57206),
-       bs = qs(57372),
-       gs = qs(57138),
-       vs = qs(57379),
-       Fs = qs(57404),
-       zs = qs(57408);
+     var ks = ts(43442),
+       os = ts(57340),
+       Es = ts(57166),
+       Ps = ts(57349),
+       Os = ts(57115),
+       zs = ts(57353),
+       hs = ts(57388),
+       ps = ts(57394);
```

#### 13. `bundles/bloxd.io/chunks/js/693.js` (Changed code · before: `L117` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24cR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24c) · [After (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/693.js#L117) · [Before (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/693.js#L117)

```diff
-     const is = [as.e, Ys.b, bs.b, gs.c, vs.d, Fs.b, zs.d, os];
+     const Ts = [os.b, Es.e, Ps.e, Os.d, zs.b, hs.c, ps.c, qs];
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/694.js` (03psyh.04fd175c → g2svyd.62c6887b)

- **File**: `bundles/bloxd.io/chunks/js/694.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-95b25724e0207a6a788023efd4a71566cbe9ec33535d1d12449a94feba8e6d13)

#### 1. `bundles/bloxd.io/chunks/js/694.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-95b25724e0207a6a788023efd4a71566cbe9ec33535d1d12449a94feba8e6d13R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-95b25724e0207a6a788023efd4a71566cbe9ec33535d1d12449a94feba8e6d13) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/694.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/694.js#L4)

```diff
-   57138: (ss, Ms, qs) => {
+   57115: (ss, Cs, ts) => {
```

#### 2. `bundles/bloxd.io/chunks/js/694.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-95b25724e0207a6a788023efd4a71566cbe9ec33535d1d12449a94feba8e6d13R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-95b25724e0207a6a788023efd4a71566cbe9ec33535d1d12449a94feba8e6d13) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/694.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/694.js#L6)

```diff
-       c: () => bs
+       d: () => Ps
```

#### 3. `bundles/bloxd.io/chunks/js/694.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-95b25724e0207a6a788023efd4a71566cbe9ec33535d1d12449a94feba8e6d13R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-95b25724e0207a6a788023efd4a71566cbe9ec33535d1d12449a94feba8e6d13) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/694.js#L8-L9) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/694.js#L8-L9)

```diff
-     var Ps = qs(43379);
-     const as = "helperFunctions",
+     var ks = ts(43442);
+     const os = "helperFunctions",
```

#### 4. `bundles/bloxd.io/chunks/js/694.js` (Changed code · before: `L11` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-95b25724e0207a6a788023efd4a71566cbe9ec33535d1d12449a94feba8e6d13R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-95b25724e0207a6a788023efd4a71566cbe9ec33535d1d12449a94feba8e6d13) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/694.js#L11) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/694.js#L11)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 5. `bundles/bloxd.io/chunks/js/694.js` (Changed code · before: `L13` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-95b25724e0207a6a788023efd4a71566cbe9ec33535d1d12449a94feba8e6d13R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-95b25724e0207a6a788023efd4a71566cbe9ec33535d1d12449a94feba8e6d13) · [After (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/694.js#L13) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/694.js#L13)

```diff
-       name: as,
+       name: os,
```

#### 6. `bundles/bloxd.io/chunks/js/694.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-95b25724e0207a6a788023efd4a71566cbe9ec33535d1d12449a94feba8e6d13R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-95b25724e0207a6a788023efd4a71566cbe9ec33535d1d12449a94feba8e6d13) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/694.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/694.js#L17)

```diff
-   67423: (ss, Ms, qs) => {
+   67302: (ss, Cs, ts) => {
```

#### 7. `bundles/bloxd.io/chunks/js/694.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-95b25724e0207a6a788023efd4a71566cbe9ec33535d1d12449a94feba8e6d13R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-95b25724e0207a6a788023efd4a71566cbe9ec33535d1d12449a94feba8e6d13) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/694.js#L21-L22) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/694.js#L21-L22)

```diff
-     var Ps = qs(43379),
-       as = qs(57138);
+     var ks = ts(43442),
+       os = ts(57115);
```

#### 8. `bundles/bloxd.io/chunks/js/694.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-95b25724e0207a6a788023efd4a71566cbe9ec33535d1d12449a94feba8e6d13R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-95b25724e0207a6a788023efd4a71566cbe9ec33535d1d12449a94feba8e6d13) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/694.js#L26) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/694.js#L26)

```diff
-     const gs = [as.c];
+     const Os = [os.d];
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/695.js` (03psyh.04fd175c → g2svyd.62c6887b)

- **File**: `bundles/bloxd.io/chunks/js/695.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9f)

#### 1. `bundles/bloxd.io/chunks/js/695.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/695.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/695.js#L4)

```diff
-   57138: (ss, Ms, qs) => {
+   57115: (ss, Cs, ts) => {
```

#### 2. `bundles/bloxd.io/chunks/js/695.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9f) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/695.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/695.js#L6)

```diff
-       c: () => bs
+       d: () => Ps
```

#### 3. `bundles/bloxd.io/chunks/js/695.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9f) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/695.js#L8-L9) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/695.js#L8-L9)

```diff
-     var Ps = qs(43379);
-     const as = "helperFunctions",
+     var ks = ts(43442);
+     const os = "helperFunctions",
```

#### 4. `bundles/bloxd.io/chunks/js/695.js` (Changed code · before: `L11` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9fR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9f) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/695.js#L11) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/695.js#L11)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 5. `bundles/bloxd.io/chunks/js/695.js` (Changed code · before: `L13` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9fR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9f) · [After (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/695.js#L13) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/695.js#L13)

```diff
-       name: as,
+       name: os,
```

#### 6. `bundles/bloxd.io/chunks/js/695.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9fR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9f) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/695.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/695.js#L17)

```diff
-   67435: (ss, Ms, qs) => {
+   67319: (ss, Cs, ts) => {
```

#### 7. `bundles/bloxd.io/chunks/js/695.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9fR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9f) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/695.js#L21-L22) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/695.js#L21-L22)

```diff
-     var Ps = qs(43379),
-       as = qs(57138);
+     var ks = ts(43442),
+       os = ts(57115);
```

#### 8. `bundles/bloxd.io/chunks/js/695.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9fR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9f) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/695.js#L26) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/695.js#L26)

```diff
-     const gs = [as.c];
+     const Os = [os.d];
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/696.js` (03psyh.04fd175c → g2svyd.62c6887b)

- **File**: `bundles/bloxd.io/chunks/js/696.js` (43 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94e)

#### 1. `bundles/bloxd.io/chunks/js/696.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/696.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/696.js#L4)

```diff
-   57233: (ss, Ms, qs) => {
+   57202: (ss, Cs, ts) => {
```

#### 2. `bundles/bloxd.io/chunks/js/696.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94e) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/696.js#L8-L9) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/696.js#L8-L9)

```diff
-     var Ps = qs(43379);
-     const as = "bakedVertexAnimation",
+     var ks = ts(43442);
+     const os = "bakedVertexAnimation",
```

#### 3. `bundles/bloxd.io/chunks/js/696.js` (Changed code · before: `L11` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94eR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94e) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/696.js#L11) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/696.js#L11)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 4. `bundles/bloxd.io/chunks/js/696.js` (Changed code · before: `L13` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94eR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94e) · [After (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/696.js#L13) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/696.js#L13)

```diff
-       name: as,
+       name: os,
```

#### 5. `bundles/bloxd.io/chunks/js/696.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94eR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94e) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/696.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/696.js#L17)

```diff
-   57150: (ss, Ms, qs) => {
+   57126: (ss, Cs, ts) => {
```

#### 6. `bundles/bloxd.io/chunks/js/696.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94eR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94e) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/696.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/696.js#L19)

```diff
-       e: () => bs
+       b: () => Ps
```

#### 7. `bundles/bloxd.io/chunks/js/696.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94eR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94e) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/696.js#L21-L22) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/696.js#L21-L22)

```diff
-     var Ps = qs(43379);
-     const as = "bakedVertexAnimationDeclaration",
+     var ks = ts(43442);
+     const os = "bakedVertexAnimationDeclaration",
```

#### 8. `bundles/bloxd.io/chunks/js/696.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94eR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94e) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/696.js#L24) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/696.js#L24)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 9. `bundles/bloxd.io/chunks/js/696.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94eR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94e) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/696.js#L26) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/696.js#L26)

```diff
-       name: as,
+       name: os,
```

#### 10. `bundles/bloxd.io/chunks/js/696.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94eR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94e) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/696.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/696.js#L30)

```diff
-   57145: (ss, Ms, qs) => {
+   57121: (ss, Cs, ts) => {
```

#### 11. `bundles/bloxd.io/chunks/js/696.js` (Changed code · before: `L34-L35` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94eR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94e) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/696.js#L34-L35) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/696.js#L34-L35)

```diff
-     var Ps = qs(43379);
-     const as = "bonesDeclaration",
+     var ks = ts(43442);
+     const os = "bonesDeclaration",
```

#### 12. `bundles/bloxd.io/chunks/js/696.js` (Changed code · before: `L37` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94eR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94e) · [After (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/696.js#L37) · [Before (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/696.js#L37)

```diff
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 13. `bundles/bloxd.io/chunks/js/696.js` (Changed code · before: `L39` → after: `L39-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94eR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94e) · [After (L39-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/696.js#L39-L52) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/696.js#L39)

```diff
-       name: as,
+       name: os,
+       shader: Es
+     }
+   },
+   57199: (ss, Cs, ts) => {
+     ts.d(Cs, {
+       c: () => Ps
+     });
+     var ks = ts(43442);
+     const os = "bonesVertex",
+       Es = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nvar influence : mat4x4<f32>;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,vertexInputs.matricesIndices[0])*vertexInputs.matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluenc … [truncated]
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
+     const Ps = {
+       name: os,
```

#### 14. `bundles/bloxd.io/chunks/js/696.js` (Changed code · before: `L45` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94eR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94e) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/696.js#L58) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/696.js#L45)

```diff
-       c: () => bs
+       b: () => Ps
```

#### 15. `bundles/bloxd.io/chunks/js/696.js` (Changed code · before: `L47-L50` → after: `L60-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94eR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94e) · [After (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/696.js#L60-L63) · [Before (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/696.js#L47-L50)

```diff
-     var Ps = qs(43379);
-     const as = "bonesVertex",
-       Ys = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nvar influence : mat4x4<f32>;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,vertexInputs.matricesIndices[0])*vertexInputs.matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluenc … [truncated]
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     var ks = ts(43442);
+     const os = "clipPlaneVertex",
+       Es = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n … [truncated]
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 16. `bundles/bloxd.io/chunks/js/696.js` (Changed code · before: `L52` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94eR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94e) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/696.js#L65) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/696.js#L52)

```diff
-       name: as,
+       name: os,
```

#### 17. `bundles/bloxd.io/chunks/js/696.js` (Changed code · before: `L56` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94eR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94e) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/696.js#L69) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/696.js#L56)

```diff
-   57257: (ss, Ms, qs) => {
+   57146: (ss, Cs, ts) => {
```

#### 18. `bundles/bloxd.io/chunks/js/696.js` (Changed code · before: `L58` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94eR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94e) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/696.js#L71) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/696.js#L58)

```diff
-       c: () => bs
+       e: () => Ps
```

#### 19. `bundles/bloxd.io/chunks/js/696.js` (Changed code · before: `L60-L63` → after: `L73-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94eR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94e) · [After (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/696.js#L73-L76) · [Before (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/696.js#L60-L63)

```diff
-     var Ps = qs(43379);
-     const as = "clipPlaneVertex",
-       Ys = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n … [truncated]
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     var ks = ts(43442);
+     const os = "clipPlaneVertexDeclaration",
+       Es = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef  … [truncated]
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 20. `bundles/bloxd.io/chunks/js/696.js` (Changed code · before: `L65` → after: `L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94eR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94e) · [After (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/696.js#L78) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/696.js#L65)

```diff
-       name: as,
+       name: os,
```

#### 21. `bundles/bloxd.io/chunks/js/696.js` (Changed code · before: `L69` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94eR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94e) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/696.js#L82) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/696.js#L69)

```diff
-   57184: (ss, Ms, qs) => {
+   57235: (ss, Cs, ts) => {
```

#### 22. `bundles/bloxd.io/chunks/js/696.js` (Changed code · before: `L71` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94eR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94e) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/696.js#L84) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/696.js#L71)

```diff
-       c: () => bs
+       e: () => Ps
```

#### 23. `bundles/bloxd.io/chunks/js/696.js` (Changed code · before: `L73-L76` → after: `L86-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94eR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94e) · [After (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/696.js#L86-L89) · [Before (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/696.js#L73-L76)

```diff
-     var Ps = qs(43379);
-     const as = "clipPlaneVertexDeclaration",
-       Ys = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef  … [truncated]
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     var ks = ts(43442);
+     const os = "fogVertex",
+       Es = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 24. `bundles/bloxd.io/chunks/js/696.js` (Changed code · before: `L78` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94eR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94e) · [After (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/696.js#L91) · [Before (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/696.js#L78)

```diff
-       name: as,
+       name: os,
```

#### 25. `bundles/bloxd.io/chunks/js/696.js` (Changed code · before: `L82` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94eR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94e) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/696.js#L95) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/696.js#L82)

```diff
-   57263: (ss, Ms, qs) => {
+   57148: (ss, Cs, ts) => {
```

#### 26. `bundles/bloxd.io/chunks/js/696.js` (Changed code · before: `L84` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94eR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94e) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/696.js#L97) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/696.js#L84)

```diff
-       e: () => bs
+       d: () => Ps
```

#### 27. `bundles/bloxd.io/chunks/js/696.js` (Changed code · before: `L86-L89` → after: `L99-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94eR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94e) · [After (L99-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/696.js#L99-L102) · [Before (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/696.js#L86-L89)

```diff
-     var Ps = qs(43379);
-     const as = "fogVertex",
-       Ys = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     var ks = ts(43442);
+     const os = "fogVertexDeclaration",
+       Es = "#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n";
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 28. `bundles/bloxd.io/chunks/js/696.js` (Changed code · before: `L91` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94eR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94e) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/696.js#L104) · [Before (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/696.js#L91)

```diff
-       name: as,
+       name: os,
```

#### 29. `bundles/bloxd.io/chunks/js/696.js` (Changed code · before: `L95` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94eR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94e) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/696.js#L108) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/696.js#L95)

```diff
-   57189: (ss, Ms, qs) => {
+   57131: (ss, Cs, ts) => {
```

#### 30. `bundles/bloxd.io/chunks/js/696.js` (Changed code · before: `L97` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94eR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94e) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/696.js#L110) · [Before (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/696.js#L97)

```diff
-       e: () => bs
+       b: () => Ps
```

#### 31. `bundles/bloxd.io/chunks/js/696.js` (Changed code · before: `L99-L102` → after: `L112-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94eR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94e) · [After (L112-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/696.js#L112-L115) · [Before (L99-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/696.js#L99-L102)

```diff
-     var Ps = qs(43379);
-     const as = "fogVertexDeclaration",
-       Ys = "#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n";
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     var ks = ts(43442);
+     const os = "instancesDeclaration",
+       Es = "#ifdef INSTANCES\nattribute world0 : vec4<f32>;attribute world1 : vec4<f32>;attribute world2 : vec4<f32>;attribute world3 : vec4<f32>;\n#ifdef INSTANCESCOLOR\nattribute instanceColor : vec4<f32>;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform wor … [truncated]
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 32. `bundles/bloxd.io/chunks/js/696.js` (Changed code · before: `L104` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94eR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94e) · [After (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/696.js#L117) · [Before (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/696.js#L104)

```diff
-       name: as,
+       name: os,
```

#### 33. `bundles/bloxd.io/chunks/js/696.js` (Changed code · before: `L108` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94eR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94e) · [After (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/696.js#L121) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/696.js#L108)

```diff
-   57155: (ss, Ms, qs) => {
+   57197: (ss, Cs, ts) => {
```

#### 34. `bundles/bloxd.io/chunks/js/696.js` (Changed code · before: `L112-L115` → after: `L125-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94eR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94e) · [After (L125-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/696.js#L125-L128) · [Before (L112-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/696.js#L112-L115)

```diff
-     var Ps = qs(43379);
-     const as = "instancesDeclaration",
-       Ys = "#ifdef INSTANCES\nattribute world0 : vec4<f32>;attribute world1 : vec4<f32>;attribute world2 : vec4<f32>;attribute world3 : vec4<f32>;\n#ifdef INSTANCESCOLOR\nattribute instanceColor : vec4<f32>;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform wor … [truncated]
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     var ks = ts(43442);
+     const os = "instancesVertex",
+       Es = "#ifdef INSTANCES\nvar finalWorld=mat4x4<f32>(vertexInputs.world0,vertexInputs.world1,vertexInputs.world2,vertexInputs.world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nvar finalPreviousWorld=m … [truncated]
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 35. `bundles/bloxd.io/chunks/js/696.js` (Changed code · before: `L117` → after: `L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94eR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94e) · [After (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/696.js#L130) · [Before (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/696.js#L117)

```diff
-       name: as,
+       name: os,
```

#### 36. `bundles/bloxd.io/chunks/js/696.js` (Changed code · before: `L121` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94eR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94e) · [After (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/696.js#L134) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/696.js#L121)

```diff
-   57222: (ss, Ms, qs) => {
+   57244: (ss, Cs, ts) => {
```

#### 37. `bundles/bloxd.io/chunks/js/696.js` (Changed code · before: `L123` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94eR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94e) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/696.js#L136) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/696.js#L123)

```diff
-       c: () => bs
+       b: () => Ps
```

#### 38. `bundles/bloxd.io/chunks/js/696.js` (Changed code · before: `L125-L128` → after: `L138-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94eR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94e) · [After (L138-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/696.js#L138-L141) · [Before (L125-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/696.js#L125-L128)

```diff
-     var Ps = qs(43379);
-     const as = "instancesVertex",
-       Ys = "#ifdef INSTANCES\nvar finalWorld=mat4x4<f32>(vertexInputs.world0,vertexInputs.world1,vertexInputs.world2,vertexInputs.world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nvar finalPreviousWorld=m … [truncated]
-     Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
+     var ks = ts(43442);
+     const os = "vertexColorMixing",
+       Es = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvertexOutputs.vColor=vec4f(1.0);\n#ifdef VERTEXCOLOR\n#ifdef VERTEXALPHA\nvertexOutputs.vColor*=colorUpdated;\n#else\nvertexOutputs.vColor=vec4f(vertexOutputs.vColor.rgb*colorUpdated.rgb,vertex … [truncated]
+     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
```

#### 39. `bundles/bloxd.io/chunks/js/696.js` (Changed code · before: `L130` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94eR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94e) · [After (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/696.js#L143) · [Before (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/696.js#L130)

```diff
-       name: as,
+       name: os,
```
