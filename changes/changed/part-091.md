# Changed — Bundle Modifications Report (Part 091 / 134)

- **Updated at**: `2026-12-02T20:23 JST`
- **Part**: `91 / 134` (**400** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 090](part-090.md) · [Part 092 →](part-092.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/controller.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/controller.js` (950 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a)

#### 64. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L690` → after: `L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L690) · [Before (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L690)

```diff
-       iF = (FF, jF, pF) => Math.hypot(FF.x, FF.y) < gF ? pF : qF(FF.x, FF.y, jF),
+       kV = (VV, XV, PV) => Math.hypot(VV.x, VV.y) < bV ? PV : cV(VV.x, VV.y, XV),
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L696-L697` → after: `L696-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L696-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L696-L697) · [Before (L696-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L696-L697)

```diff
-           zF = (FF, jF) => `${pF+FF*Math.cos(jF)} ${pF+FF*Math.sin(jF)}`;
-         return [`M ${zF(HF,tF)}`, `L ${zF(oF,tF)}`, `A ${oF} ${oF} 0 0 1 ${zF(oF,KF)}`, `L ${zF(HF,KF)}`, `A ${HF} ${HF} 0 0 0 ${zF(HF,tF)}`, "Z"].join(" ")
+           jV = (VV, XV) => `${PV+VV*Math.cos(XV)} ${PV+VV*Math.sin(XV)}`;
+         return [`M ${jV(tV,SV)}`, `L ${jV(pV,SV)}`, `A ${pV} ${pV} 0 0 1 ${jV(pV,gV)}`, `L ${jV(tV,gV)}`, `A ${tV} ${tV} 0 0 0 ${jV(tV,SV)}`, "Z"].join(" ")
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L700` → after: `L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L700) · [Before (L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L700)

```diff
-   10372: (FF, jF, pF) => {
+   10591: (VV, XV, PV) => {
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L702` → after: `L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L702) · [Before (L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L702)

```diff
-       c: () => WF
+       b: () => IV
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L704-L706` → after: `L704-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L704-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L704-L706) · [Before (L704-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L704-L706)

```diff
-     var HF = pF(51),
-       oF = pF(10307),
-       vF = pF(3549);
+     var tV = PV(70),
+       pV = PV(10507),
+       fV = PV(3727);
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L709-L713` → after: `L709-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L709-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L709-L713) · [Before (L709-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L709-L713)

```diff
-       const FF = (0, vF.h)("shopInfo"),
-         [, jF] = (0, HF.useState)((() => (0, oF.c)(FF)));
-       return (0, vF.e)("shopInfo", (FF => {
-         jF((0, oF.c)(FF))
-       })), !(0, oF.c)(FF)
+       const VV = (0, fV.k)("shopInfo"),
+         [, XV] = (0, tV.useState)((() => (0, pV.d)(VV)));
+       return (0, fV.g)("shopInfo", (VV => {
+         XV((0, pV.d)(VV))
+       })), !(0, pV.d)(VV)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L716` → after: `L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L716) · [Before (L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L716)

```diff
-   9745: (FF, jF, pF) => {
+   9917: (VV, XV, PV) => {
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L720-L725` → after: `L723-L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L723-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L723-L724) · [Before (L720-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L720-L725)

```diff
-       j: () => vF,
-       l: () => gF,
-       m: () => qF,
-       o: () => zF,
-       p: () => tF,
-       q: () => HF,
+       k: () => fV,
+       n: () => bV,
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L727` → after: `L726-L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L726-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L726-L727) · [Before (L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L727)

```diff
-       v: () => lF
+       u: () => jV,
+       y: () => SV
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L795` → after: `L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L795) · [Before (L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L795)

```diff
-         return null !== (jF = WF.find((jF => jF.includes(FF)))) && void 0 !== jF ? jF : [FF]
+         return null !== (XV = IV.find((XV => XV.includes(VV)))) && void 0 !== XV ? XV : [VV]
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L814` → after: `L814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L814) · [Before (L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L814)

```diff
-         return [zF(FF), ...null !== (jF = CF[FF]) && void 0 !== jF ? jF : []]
+         return [jV(VV), ...null !== (XV = ZV[VV]) && void 0 !== XV ? XV : []]
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L838` → after: `L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L838) · [Before (L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L838)

```diff
-   9737: (FF, jF, pF) => {
+   9911: (VV, XV, PV) => {
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L840` → after: `L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L840) · [Before (L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L840)

```diff
-       D: () => RF,
+       C: () => EV,
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L843-L844` → after: `L843-L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L843-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L843-L845) · [Before (L843-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L843-L844)

```diff
-       J: () => XF,
-       N: () => MF,
+       K: () => ZV,
+       O: () => OV,
+       Q: () => WV,
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L846-L848` → after: `L847-L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L847-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L847-L848) · [Before (L846-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L846-L848)

```diff
-       f: () => hF,
-       j: () => gF,
-       l: () => iF,
+       g: () => UV,
+       k: () => bV,
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L851-L854` → after: `L852-L854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L852-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L852-L854) · [Before (L851-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L851-L854)

```diff
-       t: () => mF,
-       w: () => DF,
-       y: () => TF,
-       z: () => YF
+       r: () => KV,
+       v: () => YV,
+       y: () => dV
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L856-L859` → after: `L856-L859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L856-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L856-L859) · [Before (L856-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L856-L859)

```diff
-     var HF = pF(9745),
-       oF = pF(9748),
-       vF = pF(9725),
-       WF = pF(9759);
+     var tV = PV(9917),
+       pV = PV(9924),
+       fV = PV(9899),
+       IV = PV(9942);
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L865` → after: `L865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L865) · [Before (L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L865)

```diff
-         }))) || void 0 === pF ? void 0 : pF[1]) && void 0 !== jF ? jF : FF
+         }))) || void 0 === PV ? void 0 : PV[1]) && void 0 !== XV ? XV : VV
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L870` → after: `L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L870) · [Before (L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L870)

```diff
-         return null !== (pF = FF[oF]) && void 0 !== pF ? pF : HF.j[oF]
+         return null !== (PV = VV[pV]) && void 0 !== PV ? PV : tV.k[pV]
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L883-L888` → after: `L883-L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L883-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L883-L888) · [Before (L883-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L883-L888)

```diff
-       CF = (FF, jF) => null !== FF && void 0 !== FF ? FF : "nintendo" === jF,
-       qF = FF => CF((0, oF.h)().swapConfirmBack, (0, oF.j)()) && zF.get(FF) || FF,
-       gF = FF => KF((0, oF.h)().bindings, qF(FF)),
-       iF = FF => HF.j[tF(qF(FF))],
-       lF = Object.keys(HF.j),
-       sF = FF => "gameplay" === (0, HF.o)(FF) ? ["gameplay"] : (0, HF.m)(FF),
+       ZV = (VV, XV) => null !== VV && void 0 !== VV ? VV : "nintendo" === XV,
+       cV = VV => ZV((0, pV.j)().swapConfirmBack, (0, pV.k)()) && jV.get(VV) || VV,
+       bV = VV => gV((0, pV.j)().bindings, cV(VV)),
+       kV = VV => tV.k[SV(cV(VV))],
+       LV = Object.keys(tV.k),
+       TV = VV => "gameplay" === (0, tV.u)(VV) ? ["gameplay"] : (0, tV.r)(VV),
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L895` → after: `L895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L895) · [Before (L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L895)

```diff
-           WF = new Set((0, HF.p)(jF)),
+           IV = new Set((0, tV.y)(XV)),
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L906-L908` → after: `L906-L908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L906-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L906-L908) · [Before (L906-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L906-L908)

```diff
-           const jF = KF(FF, qF) === oF ? pF : oF,
-             WF = (0, HF.m)(qF).some((FF => HF.l.has(FF)));
-           if ((0, vF.H)(jF) && WF) return null;
+           const XV = gV(VV, cV) === pV ? PV : pV,
+             IV = (0, tV.r)(cV).some((VV => tV.n.has(VV)));
+           if ((0, fV.K)(XV) && IV) return null;
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L911` → after: `L911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L911) · [Before (L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L911)

```diff
-         for (const vF of Object.keys(CF)) CF[vF] === HF.j[vF] && delete CF[vF];
+         for (const fV of Object.keys(ZV)) ZV[fV] === tV.k[fV] && delete ZV[fV];
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L914` → after: `L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L914) · [Before (L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L914)

```diff
-       JF = (FF, jF) => null !== yF((0, oF.h)().bindings, qF(FF), jF),
+       eV = (VV, XV) => null !== nV((0, pV.j)().bindings, cV(VV), XV),
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L917` → after: `L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L917) · [Before (L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L917)

```diff
-         const pF = yF((0, oF.h)().bindings, qF(FF), jF);
+         const PV = nV((0, pV.j)().bindings, cV(VV), XV);
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L923` → after: `L923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L923) · [Before (L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L923)

```diff
-         const pF = (0, HF.p)(jF);
+         const PV = (0, tV.y)(XV);
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L940` → after: `L940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L940) · [Before (L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L940)

```diff
-         const pF = (0, oF.h)();
+         const PV = (0, pV.j)();
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L943` → after: `L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L943) · [Before (L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L943)

```diff
-           const pF = jF ? bF[FF][oF] : HF.j[oF];
+           const PV = XV ? CV[VV][pV] : tV.k[pV];
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L947` → after: `L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L947) · [Before (L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L947)

```diff
-           swapSticks: "southpaw" === FF ? jF : pF.swapSticks,
+           swapSticks: "southpaw" === VV ? XV : PV.swapSticks,
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L957-L959` → after: `L957-L959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L957-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L957-L959) · [Before (L957-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L957-L959)

```diff
-       mF = () => (0, oF.h)().swapSticks ? "RightStick" : "LeftStick",
-       IF = () => (0, oF.h)().swapSticks ? "LeftStick" : "RightStick",
-       MF = FF => (0, oF.h)().swapSticks && (0, vF.H)(FF),
+       KV = () => (0, pV.j)().swapSticks ? "RightStick" : "LeftStick",
+       rV = () => (0, pV.j)().swapSticks ? "LeftStick" : "RightStick",
+       WV = VV => (0, pV.j)().swapSticks && (0, fV.K)(VV),
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L962-L964` → after: `L962-L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L962-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L962-L964) · [Before (L962-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L962-L964)

```diff
-         if (HF.v.has(FF)) return mF();
-         const jF = HF.r[FF];
-         return jF && ("leaderboard" !== jF || (0, WF.f)(FF, (0, WF.d)())) ? gF(jF) : null
+         if (tV.D.has(VV)) return KV();
+         const XV = tV.B[VV];
+         return XV && ("leaderboard" !== XV || (0, IV.f)(VV, (0, IV.c)())) ? bV(XV) : null
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L967` → after: `L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L967) · [Before (L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L967)

```diff
-   9713: (FF, jF, pF) => {
+   9888: (VV, XV, PV) => {
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L976-L978` → after: `L976-L978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L976-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L976-L978) · [Before (L976-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L976-L978)

```diff
-       getBoundButton: () => CF.j,
-       getControllerSettings: () => gF.h,
-       getGlyphForNoaAction: () => CF.m,
+       getBoundButton: () => ZV.k,
+       getControllerSettings: () => bV.j,
+       getGlyphForNoaAction: () => ZV.o,
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L983` → after: `L983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L983) · [Before (L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L983)

```diff
-       getPadRepeatTiming: () => sF.f,
+       getPadRepeatTiming: () => TV.g,
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L989-L1002` → after: `L989-L1002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L989-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L989-L1002) · [Before (L989-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L989-L1002)

```diff
-     var oF = pF(1314),
-       vF = pF(1625),
-       WF = pF(9722),
-       tF = pF(68),
-       KF = pF(20),
-       zF = pF(23),
-       CF = pF(9737),
-       qF = pF(9767),
-       gF = pF(9748),
-       iF = pF(9773),
-       lF = pF(9725),
-       sF = pF(10194),
-       ZF = pF(10197),
-       yF = pF(1912);
+     var pV = PV(1338),
+       fV = PV(1682),
+       IV = PV(9896),
+       SV = PV(87),
+       gV = PV(24),
+       jV = PV(32),
+       ZV = PV(9911),
+       cV = PV(9945),
+       bV = PV(9924),
+       kV = PV(9950),
+       LV = PV(9899),
+       TV = PV(10380),
+       wV = PV(10385),
+       nV = PV(1975);
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1022` → after: `L1022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L1022) · [Before (L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L1022)

```diff
-           vF = (0, lF.i)(jF.stick, DF(jF.moveDeadzone)),
+           fV = (0, LV.m)(XV.stick, YV(XV.moveDeadzone)),
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1081` → after: `L1081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L1081) · [Before (L1081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L1081)

```diff
-         const jF = (0, lF.i)(FF, .2);
+         const XV = (0, LV.m)(VV, .2);
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1085` → after: `L1085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L1085) · [Before (L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L1085)

```diff
-         const pF = (0, lF.i)(FF, .2),
+         const PV = (0, LV.m)(VV, .2),
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1106` → after: `L1106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L1106) · [Before (L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L1106)

```diff
-         for (let vF = FF instanceof HTMLElement ? FF : null !== (HF = null === FF || void 0 === FF ? void 0 : FF.parentElement) && void 0 !== HF ? HF : null; vF; vF = vF.parentElement) {
+         for (let fV = VV instanceof HTMLElement ? VV : null !== (tV = null === VV || void 0 === VV ? void 0 : VV.parentElement) && void 0 !== tV ? tV : null; fV; fV = fV.parentElement) {
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1113` → after: `L1113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L1113) · [Before (L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L1113)

```diff
-         return oF instanceof HTMLElement && XF(oF, jF) ? oF : null
+         return pV instanceof HTMLElement && OV(pV, XV) ? pV : null
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1128` → after: `L1128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L1128) · [Before (L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L1128)

```diff
-         let pF = QF(FF, jF) ? FF : null,
+         let PV = FV(VV, XV) ? VV : null,
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1154-L1155` → after: `L1154-L1155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1154-L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L1154-L1155) · [Before (L1154-L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L1154-L1155)

```diff
-     var VF = pF(51),
-       EF = pF(1233),
+     var vV = PV(70),
+       DV = PV(1250),
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1157` → after: `L1157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L1157) · [Before (L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L1157)

```diff
-       nF = pF(1429);
+       QV = PV(1452);
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1171` → after: `L1171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L1171) · [Before (L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L1171)

```diff
-           HF = pF ? `${pF.left},${pF.top},${pF.width},${pF.height}` : "";
+           tV = PV ? `${PV.left},${PV.top},${PV.width},${PV.height}` : "";
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1174` → after: `L1174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L1174) · [Before (L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L1174)

```diff
-         this.shownKey = HF, jF.classList.toggle("Visible", null !== pF), pF && (jF.classList.toggle("Snap", oF), jF.style.width = `${pF.width}px`, jF.style.height = `${pF.height}px`, jF.style.transform = `translate(${pF.left}px, ${pF.top}px)`, oF && (jF.offsetWidth, jF.classList. … [truncated]
+         this.shownKey = tV, XV.classList.toggle("Visible", null !== PV), PV && (XV.classList.toggle("Snap", pV), XV.style.width = `${PV.width}px`, XV.style.height = `${PV.height}px`, XV.style.transform = `translate(${PV.left}px, ${PV.top}px)`, pV && (XV.offsetWidth, XV.classList. … [truncated]
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1181` → after: `L1181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L1181) · [Before (L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L1181)

```diff
-         const HF = `${window.innerWidth}x${window.innerHeight}@${(()=>{if("undefined"===typeof ResizeObserver)return getComputedStyle(document.documentElement).fontSize;if(!AF){AF=!0;const FF=document.createElement("div");FF.setAttribute("aria-hidden","true"),FF.style.cssText="po … [truncated]
+         const tV = `${window.innerWidth}x${window.innerHeight}@${(()=>{if("undefined"===typeof ResizeObserver)return getComputedStyle(document.documentElement).fontSize;if(!hV){hV=!0;const VV=document.createElement("div");VV.setAttribute("aria-hidden","true"),VV.style.cssText="po … [truncated]
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1191` → after: `L1191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L1191) · [Before (L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L1191)

```diff
-         return tF <= vF || KF <= WF ? jF : {
+         return SV <= fV || gV <= IV ? XV : {
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1213` → after: `L1213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L1213) · [Before (L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L1213)

```diff
-     var GF = pF(10200);
+     var JV = PV(10388);
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1243` → after: `L1243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L1243) · [Before (L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L1243)

```diff
-     var cF = pF(10208);
+     var MV = PV(10400);
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1347-L1348` → after: `L1347-L1348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1347-L1348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L1347-L1348) · [Before (L1347-L1348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L1347-L1348)

```diff
-     var kF = pF(10217),
-       PF = pF(3463);
+     var xV = PV(10404),
+       HV = PV(3652);
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1445` → after: `L1445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L1445) · [Before (L1445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L1445)

```diff
-         return null !== oF && void 0 !== oF ? oF : HF
+         return null !== pV && void 0 !== pV ? pV : tV
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1520` → after: `L1520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L1520) · [Before (L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L1520)

```diff
-       Qj = FF => FF.hasAttribute("data-inven-idx") ? "slot" : FF.hasAttribute("data-recipe-key") ? "recipe" : FF.hasAttribute("data-craft-ingredient") || (0, PF.u)(FF) ? "info" : (0, GF.L)(FF) ? "textField" : "button",
+       FX = VV => VV.hasAttribute("data-inven-idx") ? "slot" : VV.hasAttribute("data-recipe-key") ? "recipe" : VV.hasAttribute("data-craft-ingredient") || (0, HV.x)(VV) ? "info" : (0, JV.H)(VV) ? "textField" : "button",
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1527` → after: `L1527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L1527) · [Before (L1527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L1527)

```diff
-           recipe: null !== (jF = FF && (null === (pF = Ij(FF)) || void 0 === pF ? void 0 : pF.getAttribute("data-recipe-key"))) && void 0 !== jF ? jF : null
+           recipe: null !== (XV = VV && (null === (PV = rX(VV)) || void 0 === PV ? void 0 : PV.getAttribute("data-recipe-key"))) && void 0 !== XV ? XV : null
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1583` → after: `L1583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L1583) · [Before (L1583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L1583)

```diff
-           yF = null !== (JF = tF.get(FF)) && void 0 !== JF ? JF : null, yF || (yF = {
+           nV = null !== (eV = SV.get(VV)) && void 0 !== eV ? eV : null, nV || (nV = {
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1604` → after: `L1604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L1604) · [Before (L1604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L1604)

```diff
-             scrollGroup: null !== (DF = null === ZF || void 0 === ZF ? void 0 : ZF.group) && void 0 !== DF ? DF : null,
+             scrollGroup: null !== (YV = null === wV || void 0 === wV ? void 0 : wV.group) && void 0 !== YV ? YV : null,
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1606` → after: `L1606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L1606) · [Before (L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L1606)

```diff
-             clip: null !== (hF = null === ZF || void 0 === ZF ? void 0 : ZF.box) && void 0 !== hF ? hF : null,
+             clip: null !== (UV = null === wV || void 0 === wV ? void 0 : wV.box) && void 0 !== UV ? UV : null,
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1610` → after: `L1610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L1610) · [Before (L1610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L1610)

```diff
-             scrollContainer: null !== (bF = null === ZF || void 0 === ZF ? void 0 : ZF.container) && void 0 !== bF ? bF : null
+             scrollContainer: null !== (CV = null === wV || void 0 === wV ? void 0 : wV.container) && void 0 !== CV ? CV : null
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1638` → after: `L1638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L1638) · [Before (L1638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L1638)

```diff
-         return null !== (FF = null === (jF = this.latched) || void 0 === jF ? void 0 : jF.hold) && void 0 !== FF ? FF : null
+         return null !== (VV = null === (XV = this.latched) || void 0 === XV ? void 0 : XV.hold) && void 0 !== VV ? VV : null
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1644` → after: `L1644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L1644) · [Before (L1644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L1644)

```diff
-     var dj = pF(10221);
+     var BX = PV(10410);
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1668` → after: `L1668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L1668) · [Before (L1668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L1668)

```diff
-           WF = `${oF}|${Math.round(HF.clientX)},${Math.round(HF.clientY)}`,
+           IV = `${pV}|${Math.round(tV.clientX)},${Math.round(tV.clientY)}`,
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1676` → after: `L1676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L1676) · [Before (L1676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L1676)

```diff
-         if (tF) return void("element" === vF.kind ? (0, GF.j)(vF.element, vF.element, Bj(HF)) : FF.hover(null, HF));
+         if (SV) return void("element" === fV.kind ? (0, JV.n)(fV.element, fV.element, oX(tV)) : VV.hover(null, tV));
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1679` → after: `L1679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L1679) · [Before (L1679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L1679)

```diff
-         "element" === qF.kind ? (0, GF.j)(qF.element, gF, Bj(HF)) : gF && (0, GF.j)(null, gF, Bj(HF))
+         "element" === cV.kind ? (0, JV.n)(cV.element, bV, oX(tV)) : bV && (0, JV.n)(null, bV, oX(tV))
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1689` → after: `L1689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L1689) · [Before (L1689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L1689)

```diff
-         "element" === FF.kind && (0, GF.j)(FF.element, jF, Bj(pF))
+         "element" === VV.kind && (0, JV.n)(VV.element, XV, oX(PV))
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1708` → after: `L1708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L1708) · [Before (L1708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L1708)

```diff
-         return 0 !== (0, lF.i)(FF, .2).y
+         return 0 !== (0, LV.m)(VV, .2).y
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1728` → after: `L1728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L1728) · [Before (L1728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L1728)

```diff
-     var Sj = pF(10228);
+     var NX = PV(10418);
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1761` → after: `L1761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L1761) · [Before (L1761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L1761)

```diff
-         return FF = (0, CF.j)("inventory"), !Nj.map(CF.j).includes(FF) && !(0, lF.H)(FF);
+         return VV = (0, ZV.k)("inventory"), !mX.map(ZV.k).includes(VV) && !(0, LV.K)(VV);
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1808` → after: `L1808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L1808) · [Before (L1808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L1808)

```diff
-               for (const pF of qF.querySelectorAll(`${bj}:first-child`)) {
+               for (const PV of cV.querySelectorAll(`${CX}:first-child`)) {
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1826` → after: `L1826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L1826) · [Before (L1826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L1826)

```diff
-                   yF = ZF && !oF.has(ZF.container) ? ZF : null;
+                   nV = wV && !pV.has(wV.container) ? wV : null;
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1831` → after: `L1831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L1831) · [Before (L1831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L1831)

```diff
-                   scrollGroup: null !== (tF = null === yF || void 0 === yF ? void 0 : yF.group) && void 0 !== tF ? tF : null,
+                   scrollGroup: null !== (SV = null === nV || void 0 === nV ? void 0 : nV.group) && void 0 !== SV ? SV : null,
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1833` → after: `L1833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L1833) · [Before (L1833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L1833)

```diff
-                   clip: null !== (KF = null === yF || void 0 === yF ? void 0 : yF.box) && void 0 !== KF ? KF : null,
+                   clip: null !== (gV = null === nV || void 0 === nV ? void 0 : nV.box) && void 0 !== gV ? gV : null,
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1837` → after: `L1837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L1837) · [Before (L1837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L1837)

```diff
-                   scrollContainer: null !== (zF = null === yF || void 0 === yF ? void 0 : yF.container) && void 0 !== zF ? zF : null
+                   scrollContainer: null !== (jV = null === nV || void 0 === nV ? void 0 : nV.container) && void 0 !== jV ? jV : null
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1885-L1886` → after: `L1885-L1886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1885-L1886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L1885-L1886) · [Before (L1885-L1886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L1885-L1886)

```diff
-           this.focused = null, this.focusTarget = null, this.lastRect = null, this.panelMemory = new Map, this.reopenSlotIdx = null, this.dpadTimers = new Map(lF.D.map((FF => [FF, (0, sF.d)(lF.F)]))), this.stickRepeat = new lF.c((0, sF.d)(lF.fb)), this.pageUpTimer = (0, sF.d)(lF. … [truncated]
-             this.endInteraction((0, kF.e)()), (0, kF.f)() || this.forgetSurface()
+           this.focused = null, this.focusTarget = null, this.lastRect = null, this.panelMemory = new Map, this.reopenSlotIdx = null, this.dpadTimers = new Map(LV.E.map((VV => [VV, (0, TV.e)(LV.H)]))), this.stickRepeat = new LV.e((0, TV.e)(LV.ob)), this.pageUpTimer = (0, TV.e)(LV. … [truncated]
+             this.endInteraction((0, xV.f)()), (0, xV.h)() || this.forgetSurface()
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1889` → after: `L1889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L1889) · [Before (L1889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L1889)

```diff
-             this.reopenSlotIdx = null !== (FF = this.focused ? Tj(this.focused).idx : null) && void 0 !== FF ? FF : this.reopenSlotIdx, this.focused = null, this.focusTarget = null, this.lastRect = null, this.placeAfterCategory = null, (0, kF.p)(), this.panelMemory.clear(), this. … [truncated]
+             this.reopenSlotIdx = null !== (VV = this.focused ? dX(this.focused).idx : null) && void 0 !== VV ? VV : this.reopenSlotIdx, this.focused = null, this.focusTarget = null, this.lastRect = null, this.placeAfterCategory = null, (0, xV.r)(), this.panelMemory.clear(), this. … [truncated]
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1901` → after: `L1901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L1901) · [Before (L1901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L1901)

```diff
-             return FF === (0, CF.j)("inventoryClose") ? !(null !== (jF = (0, kF.e)()) && void 0 !== jF && jF.isHolding()) : !(FF !== (0, CF.j)("inventory") || !Fp()) || ((0, lF.H)(FF) ? this.isNavButton(FF) : Pj.some((jF => (0, CF.j)(jF) === FF)))
+             return VV === (0, ZV.k)("inventoryClose") ? !(null !== (XV = (0, xV.f)()) && void 0 !== XV && XV.isHolding()) : !(VV !== (0, ZV.k)("inventory") || !VP()) || ((0, LV.K)(VV) ? this.isNavButton(VV) : HX.some((XV => (0, ZV.k)(XV) === VV)))
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1906-L1908` → after: `L1906-L1908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1906-L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L1906-L1908) · [Before (L1906-L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L1906-L1908)

```diff
-           const WF = (0, kF.e)();
-           if (!(0, iF.i)()) return void(this.wasShowing && (this.endInteraction(WF), this.rehoverRealPointer()));
-           this.wasShowing = !0, this.applyFocusRequest(), FF.wokeDevice && this.focusWakePointer(!(null === WF || void 0 === WF || !WF.isHolding())), this.applyCategoryPlace(), this.ensureFocus(), "cursor" !== (0, gF.h)().inventoryNavigation || this.pointer || this.engagePointer( … [truncated]
+           const IV = (0, xV.f)();
+           if (!(0, kV.l)()) return void(this.wasShowing && (this.endInteraction(IV), this.rehoverRealPointer()));
+           this.wasShowing = !0, this.applyFocusRequest(), VV.wokeDevice && this.focusWakePointer(!(null === IV || void 0 === IV || !IV.isHolding())), this.applyCategoryPlace(), this.ensureFocus(), "cursor" !== (0, bV.j)().inventoryNavigation || this.pointer || this.engagePointer( … [truncated]
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1915` → after: `L1915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L1915) · [Before (L1915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L1915)

```diff
-             lF = null !== (jF = null === (pF = zF.actionElement) || void 0 === pF ? void 0 : pF.querySelector(".DoCraftItem")) && void 0 !== jF ? jF : zF.actionElement;
+             LV = null !== (XV = null === (PV = jV.actionElement) || void 0 === PV ? void 0 : PV.querySelector(".DoCraftItem")) && void 0 !== XV ? XV : jV.actionElement;
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1926` → after: `L1926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L1926) · [Before (L1926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L1926)

```diff
-             pressed: FF.isHeld((0, CF.j)("inventoryPrimary"))
+             pressed: VV.isHeld((0, ZV.k)("inventoryPrimary"))
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1942` → after: `L1942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L1942) · [Before (L1942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L1942)

```diff
-             pressHints: null !== (HF = null === (oF = zF.press) || void 0 === oF ? void 0 : oF.hints) && void 0 !== HF ? HF : null,
+             pressHints: null !== (tV = null === (pV = jV.press) || void 0 === pV ? void 0 : pV.hints) && void 0 !== tV ? tV : null,
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1954` → after: `L1954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L1954) · [Before (L1954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L1954)

```diff
-           const pF = (0, iF.b)();
+           const PV = (0, kV.d)();
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1958` → after: `L1958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L1958) · [Before (L1958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L1958)

```diff
-           this.setFocus(null !== (jF = Jj(pF, HF)) && void 0 !== jF ? jF : FF ? sj(pF, HF, (FF => {
+           this.setFocus(null !== (XV = eX(PV, tV)) && void 0 !== XV ? XV : VV ? TX(PV, tV, (VV => {
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1965` → after: `L1965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L1965) · [Before (L1965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L1965)

```diff
-           })) : null, !1), "cursor" === (0, gF.h)().inventoryNavigation && (this.pointer = {
+           })) : null, !1), "cursor" === (0, bV.j)().inventoryNavigation && (this.pointer = {
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1973` → after: `L1973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L1973) · [Before (L1973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L1973)

```diff
-           if (!FF || "keyboardMouse" !== KF.e.get("activeInputDevice")) return;
+           if (!VV || "keyboardMouse" !== gV.b.get("activeInputDevice")) return;
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1975` → after: `L1975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L1975) · [Before (L1975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L1975)

```diff
-           jF && (0, GF.j)(null, jF, FF)
+           XV && (0, JV.n)(null, XV, VV)
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1988` → after: `L1988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L1988) · [Before (L1988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L1988)

```diff
-           return this.focused && null !== (FF = this.getTargets().byElement.get(this.focused)) && void 0 !== FF ? FF : null
+           return this.focused && null !== (VV = this.getTargets().byElement.get(this.focused)) && void 0 !== VV ? VV : null
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2016` → after: `L2016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2016) · [Before (L2016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2016)

```diff
-               })(jF, (0, kF.e)()),
+               })(XV, (0, xV.f)()),
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2019` → after: `L2019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2019) · [Before (L2019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2019)

```diff
-             oF = null !== FF || void 0 !== tF, HF = null !== (vF = null !== (WF = null !== FF && void 0 !== FF ? FF : tF) && void 0 !== WF ? WF : KF && pF.get(KF)) && void 0 !== vF ? vF : Rj(jF)
+             pV = null !== VV || void 0 !== SV, tV = null !== (fV = null !== (IV = null !== VV && void 0 !== VV ? VV : SV) && void 0 !== IV ? IV : gV && PV.get(gV)) && void 0 !== fV ? fV : sX(XV)
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2034` → after: `L2034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2034) · [Before (L2034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2034)

```diff
-             if ("cursor" === (0, gF.h)().inventoryNavigation) {
+             if ("cursor" === (0, bV.j)().inventoryNavigation) {
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2062` → after: `L2062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2062) · [Before (L2062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2062)

```diff
-           this.focusTarget = jF, (null === jF || void 0 === jF ? void 0 : jF.element) !== this.focused && (this.focused = null !== (FF = null === jF || void 0 === jF ? void 0 : jF.element) && void 0 !== FF ? FF : null, jF && (this.panelMemory.set(jF.panel, jF.element), this.lastR … [truncated]
+           this.focusTarget = XV, (null === XV || void 0 === XV ? void 0 : XV.element) !== this.focused && (this.focused = null !== (VV = null === XV || void 0 === XV ? void 0 : XV.element) && void 0 !== VV ? VV : null, XV && (this.panelMemory.set(XV.panel, XV.element), this.lastR … [truncated]
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2066` → after: `L2066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2066) · [Before (L2066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2066)

```diff
-             HF = pF && (0, gF.h)().cursorMagnetism ? tj(Zj(pF)) : null;
+             tV = PV && (0, bV.j)().cursorMagnetism ? SX(wX(PV)) : null;
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2069` → after: `L2069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2069) · [Before (L2069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2069)

```diff
-             moveDeadzone: (0, gF.h)().moveDeadzone,
+             moveDeadzone: (0, bV.j)().moveDeadzone,
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2072` → after: `L2072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2072) · [Before (L2072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2072)

```diff
-             cursorSpeedPercent: (0, gF.h)().cursorSpeed,
+             cursorSpeedPercent: (0, bV.j)().cursorSpeed,
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2105` → after: `L2105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2105) · [Before (L2105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2105)

```diff
-             return null !== (HF = lj(oF, jF, pF)) && void 0 !== HF ? HF : sj(FF, jF)
+             return null !== (tV = LX(pV, XV, PV)) && void 0 !== tV ? tV : TX(VV, XV)
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2110` → after: `L2110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2110) · [Before (L2110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2110)

```diff
-           return !kj.some((jF => (0, CF.j)(jF) === FF)) && !(FF === (0, CF.j)("inventory") && Fp())
+           return !xX.some((XV => (0, ZV.k)(XV) === VV)) && !(VV === (0, ZV.k)("inventory") && VP())
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2113` → after: `L2113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2113) · [Before (L2113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2113)

```diff
-           const pF = (0, gF.h)().inventoryNavigation,
+           const PV = (0, bV.j)().inventoryNavigation,
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2119` → after: `L2119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2119) · [Before (L2119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2119)

```diff
-           for (const KF of lF.D) {
+           for (const gV of LV.E) {
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2123` → after: `L2123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2123) · [Before (L2123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2123)

```diff
-           const vF = this.stickGate.update(FF.leftStick, (0, gF.h)().moveDeadzone);
+           const fV = this.stickGate.update(VV.leftStick, (0, bV.j)().moveDeadzone);
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2125-L2126` → after: `L2125-L2126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2125-L2126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2125-L2126) · [Before (L2125-L2126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2125-L2126)

```diff
-             const jF = ((FF, jF, pF, HF) => "hybrid" !== FF ? "cursor" === FF : !HF && (jF || pF))(pF, null !== this.pointer, vF, null !== oF);
-             return jF && !this.pointer && this.engagePointer(), void(this.pointer && this.moveCursor(FF, "cursor" === pF ? HF : {
+             const XV = ((VV, XV, PV, tV) => "hybrid" !== VV ? "cursor" === VV : !tV && (XV || PV))(PV, null !== this.pointer, fV, null !== pV);
+             return XV && !this.pointer && this.engagePointer(), void(this.pointer && this.moveCursor(VV, "cursor" === PV ? tV : {
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2131-L2132` → after: `L2131-L2132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2131-L2132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2131-L2132) · [Before (L2131-L2132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2131-L2132)

```diff
-           const WF = (0, lF.i)(FF.leftStick, (0, gF.h)().moveDeadzone),
-             tF = this.stickRepeat.update(vF ? (0, lF.ib)(WF) : null, jF);
+           const IV = (0, LV.m)(VV.leftStick, (0, bV.j)().moveDeadzone),
+             SV = this.stickRepeat.update(fV ? (0, LV.qb)(IV) : null, XV);
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2143-L2144` → after: `L2143-L2144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2143-L2144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2143-L2144) · [Before (L2143-L2144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2143-L2144)

```diff
-           const FF = (0, kF.p)();
-           FF && (this.targets.invalidate(), this.setFocus((0, kF.d)(this.getTargets().targets, FF)))
+           const VV = (0, xV.r)();
+           VV && (this.targets.invalidate(), this.setFocus((0, xV.b)(this.getTargets().targets, VV)))
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2148-L2149` → after: `L2148-L2149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2148-L2149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2148-L2149) · [Before (L2148-L2149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2148-L2149)

```diff
-           const oF = FF.wasPressed((0, CF.j)("inventoryPanelPrevious")),
-             vF = FF.wasPressed((0, CF.j)("inventoryPanelNext"));
+           const pV = VV.wasPressed((0, ZV.k)("inventoryPanelPrevious")),
+             fV = VV.wasPressed((0, ZV.k)("inventoryPanelNext"));
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2161` → after: `L2161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2161) · [Before (L2161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2161)

```diff
-           })(WF, Xj), zF = null !== (jF = null === (pF = this.focusTarget) || void 0 === pF ? void 0 : pF.panel) && void 0 !== jF ? jF : null, qF = vF ? 1 : -1, 0 === KF.length ? null : KF[Kj(null === zF ? -1 : KF.indexOf(zF), KF.length, qF)]);
+           })(IV, OX), jV = null !== (XV = null === (PV = this.focusTarget) || void 0 === PV ? void 0 : PV.panel) && void 0 !== XV ? XV : null, cV = fV ? 1 : -1, 0 === gV.length ? null : gV[gX(null === jV ? -1 : gV.indexOf(jV), gV.length, cV)]);
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2166` → after: `L2166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2166) · [Before (L2166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2166)

```diff
-             lF = null !== (HF = iF.find((FF => FF.element === gF && FF.visible))) && void 0 !== HF ? HF : pp(iF, (0, kF.e)());
+             LV = null !== (tV = kV.find((VV => VV.element === bV && VV.visible))) && void 0 !== tV ? tV : PP(kV, (0, xV.f)());
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2170-L2171` → after: `L2170-L2171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2170-L2171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2170-L2171) · [Before (L2170-L2171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2170-L2171)

```diff
-           const pF = (0, CF.j)("menuPageUp"),
-             HF = (0, CF.j)("menuPageDown"),
+           const PV = (0, ZV.k)("menuPageUp"),
+             tV = (0, ZV.k)("menuPageDown"),
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2176` → after: `L2176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2176) · [Before (L2176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2176)

```diff
-           if (!FF.wasPressed(vF ? HF : pF) && this.hasCategories) return;
+           if (!VV.wasPressed(fV ? tV : PV) && this.hasCategories) return;
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2182` → after: `L2182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2182) · [Before (L2182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2182)

```diff
-               return (0, GF.i)(HF, (0, GF.t)(HF)), !0
+               return (0, JV.l)(tV, (0, JV.w)(tV)), !0
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2186` → after: `L2186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2186) · [Before (L2186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2186)

```diff
-             const FF = null !== (tF = null === (KF = this.focusTarget) || void 0 === KF ? void 0 : KF.scrollGroup) && void 0 !== tF ? tF : null,
+             const VV = null !== (SV = null === (gV = this.focusTarget) || void 0 === gV ? void 0 : gV.scrollGroup) && void 0 !== SV ? SV : null,
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2195` → after: `L2195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2195) · [Before (L2195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2195)

```diff
-           } = this.getTargets(), qF = this.currentTarget(), gF = qF && Vj(qF) ? qF : zF.find((FF => Vj(FF) && FF.visible));
+           } = this.getTargets(), cV = this.currentTarget(), bV = cV && vX(cV) ? cV : jV.find((VV => vX(VV) && VV.visible));
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2201` → after: `L2201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2201) · [Before (L2201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2201)

```diff
-               WF = oF.y + ("Down" === pF ? HF : -HF);
+               IV = pV.y + ("Down" === PV ? tV : -tV);
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2213` → after: `L2213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2213) · [Before (L2213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2213)

```diff
-           this.setFocus(null !== iF && void 0 !== iF ? iF : gF)
+           this.setFocus(null !== kV && void 0 !== kV ? kV : bV)
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2220` → after: `L2220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2220) · [Before (L2220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2220)

```diff
-           } = this.getTargets(), KF = this.pointer, zF = !KF && this.focusTarget && Vj(this.focusTarget) ? this.focusTarget.scrollContainer : null, CF = KF && (null === (jF = tF.find((FF => FF.clip && yj(FF.clip, KF)))) || void 0 === jF ? void 0 : jF.scrollContainer), qF = null ! … [truncated]
+           } = this.getTargets(), gV = this.pointer, jV = !gV && this.focusTarget && vX(this.focusTarget) ? this.focusTarget.scrollContainer : null, ZV = gV && (null === (XV = SV.find((VV => VV.clip && nX(VV.clip, gV)))) || void 0 === XV ? void 0 : XV.scrollContainer), cV = null ! … [truncated]
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2240` → after: `L2240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2240) · [Before (L2240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2240)

```diff
-           }, HF = this.focused ? Ij(this.focused) : null, oF = HF ? (0, Sj.d)(HF) : null;
+           }, tV = this.focused ? rX(this.focused) : null, pV = tV ? (0, NX.e)(tV) : null;
```

#### 175. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2256` → after: `L2256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2256) · [Before (L2256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2256)

```diff
-               const vF = (0, CF.j)(oF);
+               const fV = (0, ZV.k)(pV);
```

#### 176. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2269-L2270` → after: `L2269-L2270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2269-L2270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2269-L2270) · [Before (L2269-L2270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2269-L2270)

```diff
-           const HF = FF.wasPressed((0, CF.j)("inventoryPrimary")) || FF.wasPressed((0, CF.j)("inventoryHotbarSwap"));
-           if (!HF && !FF.wasPressed((0, CF.j)("inventoryClose")) && !jF.isHolding()) return !(FF.wasPressed((0, CF.j)("inventory")) && Fp());
+           const tV = VV.wasPressed((0, ZV.k)("inventoryPrimary")) || VV.wasPressed((0, ZV.k)("inventoryHotbarSwap"));
+           if (!tV && !VV.wasPressed((0, ZV.k)("inventoryClose")) && !XV.isHolding()) return !(VV.wasPressed((0, ZV.k)("inventory")) && VP());
```

#### 177. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2281` → after: `L2281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2281) · [Before (L2281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2281)

```diff
-           } = this.getTargets(), oF = document.querySelector(cj), vF = null !== (jF = oF && HF.get(oF)) && void 0 !== jF ? jF : pF.find((FF => "hotbar" === FF.panel));
+           } = this.getTargets(), pV = document.querySelector(MX), fV = null !== (XV = pV && tV.get(pV)) && void 0 !== XV ? XV : PV.find((VV => "hotbar" === VV.panel));
```

#### 178. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2291` → after: `L2291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2291) · [Before (L2291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2291)

```diff
-           const HF = (0, CF.j)("inventoryDrop");
+           const tV = (0, ZV.k)("inventoryDrop");
```

#### 179. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2294` → after: `L2294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2294) · [Before (L2294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2294)

```diff
-               kind: "dz"
+               kind: "Zg"
```

#### 180. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2299` → after: `L2299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2299) · [Before (L2299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2299)

```diff
-             return void(FF && (this.dropFrom(FF, !1, pF), this.dropLatch.press(FF, this.focusKey(), jF, ZF.d[(0, gF.h)().tapHoldTime].dropStackMs), this.afterAction()))
+             return void(VV && (this.dropFrom(VV, !1, PV), this.dropLatch.press(VV, this.focusKey(), XV, wV.d[(0, bV.j)().tapHoldTime].dropStackMs), this.afterAction()))
```

#### 181. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2303` → after: `L2303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2303) · [Before (L2303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2303)

```diff
-           vF && ((FF, jF, pF) => "dz" === FF.kind ? jF : !jF && pF(FF.idx))(vF, pF.isHolding(), pF.hasItemAt) && (this.dropFrom(vF, !0, pF), this.afterAction())
+           fV && ((VV, XV, PV) => "Zg" === VV.kind ? XV : !XV && PV(VV.idx))(fV, PV.isHolding(), PV.hasItemAt) && (this.dropFrom(fV, !0, PV), this.afterAction())
```

#### 182. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2306` → after: `L2306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2306) · [Before (L2306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2306)

```diff
-           "dz" === FF.kind ? pF.dropHeld(jF, this.slotPoint()) : pF.dropSlot(FF.idx, jF)
+           "Zg" === VV.kind ? PV.dropHeld(XV, this.slotPoint()) : PV.dropSlot(VV.idx, XV)
```

#### 183. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2326` → after: `L2326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2326) · [Before (L2326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2326)

```diff
-           switch (vF && jp.has(FF) && (0, yF.w)(vF), FF) {
+           switch (fV && XP.has(VV) && (0, nV.u)(fV), VV) {
```

#### 184. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2344` → after: `L2344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2344) · [Before (L2344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2344)

```diff
-               (0, GF.i)(vF, (0, GF.t)(vF));
+               (0, JV.l)(fV, (0, JV.w)(fV));
```

#### 185. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2347` → after: `L2347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2347) · [Before (L2347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2347)

```diff
-               (0, GF.L)(vF) && (0, GF.I)(vF);
+               (0, JV.H)(fV) && (0, JV.G)(fV);
```

#### 186. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2378` → after: `L2378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2378) · [Before (L2378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2378)

```diff
-           })(FF, this.state) || (this.state = FF, zF.l.Hq(dj.e, FF))
+           })(VV, this.state) || (this.state = VV, jV.j.mZ(BX.c, VV))
```

#### 187. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2382-L2385` → after: `L2382-L2385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2382-L2385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2382-L2385) · [Before (L2382-L2385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2382-L2385)

```diff
-     var Wp = pF(10234),
-       tp = pF(344),
-       Kp = pF(1866),
-       zp = pF(9745);
+     var IP = PV(10425),
+       SP = PV(396),
+       gP = PV(1949),
+       jP = PV(9917);
```

#### 188. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2387` → after: `L2387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2387) · [Before (L2387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2387)

```diff
-       qp = FF => FF instanceof HTMLElement && (0, PF.o)(FF) && !(0, PF.u)(FF),
+       cP = VV => VV instanceof HTMLElement && (0, HV.q)(VV) && !(0, HV.x)(VV),
```

#### 189. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2391` → after: `L2391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2391) · [Before (L2391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2391)

```diff
-         for (const oF of null !== (pF = null === (HF = FF.parentElement) || void 0 === HF ? void 0 : HF.children) && void 0 !== pF ? pF : []) {
+         for (const pV of null !== (PV = null === (tV = VV.parentElement) || void 0 === tV ? void 0 : tV.children) && void 0 !== PV ? PV : []) {
```

#### 190. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2450` → after: `L2450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2450) · [Before (L2450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2450)

```diff
-           HF[pF] && !(oF ? vF : WF) || tF.add(pF)
+           tV[PV] && !(pV ? fV : IV) || SV.add(PV)
```

#### 191. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2519-L2521` → after: `L2519-L2521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2519-L2521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2519-L2521) · [Before (L2519-L2521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2519-L2521)

```diff
-     var mp = pF(1928),
-       Ip = pF(10237),
-       Mp = pF(10239);
+     var KP = PV(1991),
+       rP = PV(10432),
+       WP = PV(10436);
```

#### 192. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2523-L2530` → after: `L2523-L2530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2523-L2530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2523-L2530) · [Before (L2523-L2530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2523-L2530)

```diff
-         if ("death" !== FF || "inGame" !== KF.e.get("gameState") || "off" === (0, gF.h)().quickChat || null === (0, mp.c)()) return !1;
-         const jF = (0, CF.j)("chat");
-         return jF !== (0, CF.j)("menuConfirm") && jF !== (0, CF.j)("menuBack")
-       },
-       Lp = new Ip.d;
-     var xp = pF(5315),
-       fp = pF(10248),
-       ap = pF(10256);
+         if ("death" !== VV || "inGame" !== gV.b.get("gameState") || "off" === (0, bV.j)().quickChat || null === (0, KP.e)()) return !1;
+         const XV = (0, ZV.k)("chat");
+         return XV !== (0, ZV.k)("menuConfirm") && XV !== (0, ZV.k)("menuBack")
+       },
+       aP = new rP.e;
+     var iP = PV(5498),
+       zP = PV(10445),
+       uP = PV(10451);
```

#### 193. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2533` → after: `L2533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2533) · [Before (L2533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2533)

```diff
-         for (const pF of FF.querySelectorAll("[data-pad-tabs]"))(0, PF.o)(pF) && (!jF || Number(pF.dataset.padTabs) < Number(jF.dataset.padTabs)) && (jF = pF);
+         for (const PV of VV.querySelectorAll("[data-pad-tabs]"))(0, HV.q)(PV) && (!XV || Number(PV.dataset.padTabs) < Number(XV.dataset.padTabs)) && (XV = PV);
```

#### 194. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2542` → after: `L2542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2542) · [Before (L2542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2542)

```diff
-               for (const HF of (0, PF.g)(jF)) {
+               for (const tV of (0, HV.i)(XV)) {
```

#### 195. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2558` → after: `L2558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2558) · [Before (L2558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2558)

```diff
-         })([...pF.querySelectorAll("[data-pad-tab]")].filter((FF => (0, PF.o)(FF) && !(0, PF.u)(FF))), HF);
+         })([...PV.querySelectorAll("[data-pad-tab]")].filter((VV => (0, HV.q)(VV) && !(0, HV.x)(VV))), tV);
```

#### 196. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2560` → after: `L2560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2560) · [Before (L2560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2560)

```diff
-         const WF = null !== (oF = null === FF || void 0 === FF ? void 0 : FF.getFocused()) && void 0 !== oF ? oF : null,
+         const IV = null !== (pV = null === VV || void 0 === VV ? void 0 : VV.getFocused()) && void 0 !== pV ? pV : null,
```

#### 197. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2569-L2570` → after: `L2569-L2570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2569-L2570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2569-L2570) · [Before (L2569-L2570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2569-L2570)

```diff
-         const pF = fF(null !== (jF = mF(FF, "x")) && void 0 !== jF ? jF : FF),
-           HF = (0, PF.d)(FF).filter((FF => !(0, PF.u)(FF))),
+         const PV = zV(null !== (XV = KV(VV, "x")) && void 0 !== XV ? XV : VV),
+           tV = (0, HV.e)(VV).filter((VV => !(0, HV.x)(VV))),
```

#### 198. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2572` → after: `L2572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2572) · [Before (L2572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2572)

```diff
-         return (oF.length > 0 ? oF : HF).sort(((FF, jF) => Xp(FF.getBoundingClientRect(), jF.getBoundingClientRect())))
+         return (pV.length > 0 ? pV : tV).sort(((VV, XV) => OP(VV.getBoundingClientRect(), XV.getBoundingClientRect())))
```

#### 199. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2575` → after: `L2575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2575) · [Before (L2575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2575)

```diff
-         const HF = [...jF.querySelectorAll("[data-pad-row]")].filter(PF.o),
+         const tV = [...XV.querySelectorAll("[data-pad-row]")].filter(HV.q),
```

#### 200. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2598` → after: `L2598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2598) · [Before (L2598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2598)

```diff
-         const vF = null !== (HF = null === FF || void 0 === FF ? void 0 : FF.getFocused()) && void 0 !== HF ? HF : null,
+         const fV = null !== (tV = null === VV || void 0 === VV ? void 0 : VV.getFocused()) && void 0 !== tV ? tV : null,
```

#### 201. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2600` → after: `L2600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2600) · [Before (L2600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2600)

```diff
-           tF = null !== (oF = vF ? mF(vF, WF, jF) : null) && void 0 !== oF ? oF : MF(jF, WF);
+           SV = null !== (pV = fV ? KV(fV, IV, XV) : null) && void 0 !== pV ? pV : WV(XV, IV);
```

#### 202. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2602` → after: `L2602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2602) · [Before (L2602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2602)

```diff
-         const KF = vF ? (0, GF.t)(vF) : null;
+         const gV = fV ? (0, JV.w)(fV) : null;
```

#### 203. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2619` → after: `L2619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2619) · [Before (L2619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2619)

```diff
-           tF = Yp((0, GF.t)(vF), WF.map((FF => FF.getBoundingClientRect()))),
+           SV = EP((0, JV.w)(fV), IV.map((VV => VV.getBoundingClientRect()))),
```

#### 204. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2621` → after: `L2621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2621) · [Before (L2621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2621)

```diff
-         return FF.setFocus(null !== KF && void 0 !== KF && KF.isConnected ? KF : null !== (HF = WF[tF]) && void 0 !== HF ? HF : null, {
+         return VV.setFocus(null !== gV && void 0 !== gV && gV.isConnected ? gV : null !== (tV = IV[SV]) && void 0 !== tV ? tV : null, {
```

#### 205. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2626-L2627` → after: `L2626-L2627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2626-L2627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2626-L2627) · [Before (L2626-L2627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2626-L2627)

```diff
-         const jF = (0, CF.j)(FF);
-         return (0, lF.H)(jF) || zp.q.some((FF => (0, CF.j)(FF) === jF)) ? null : jF
+         const XV = (0, ZV.k)(VV);
+         return (0, LV.K)(XV) || jP.A.some((VV => (0, ZV.k)(VV) === XV)) ? null : XV
```

#### 206. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2637` → after: `L2637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2637) · [Before (L2637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2637)

```diff
-             return null !== (jF = null === (pF = Vp(FF)) || void 0 === pF ? void 0 : pF.querySelector("[data-pad-tab][data-pad-selected='true']")) && void 0 !== jF ? jF : null
+             return null !== (XV = null === (PV = vP(VV)) || void 0 === PV ? void 0 : PV.querySelector("[data-pad-tab][data-pad-selected='true']")) && void 0 !== XV ? XV : null
```

#### 207. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2640` → after: `L2640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2640) · [Before (L2640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2640)

```diff
-         (0, Wp.e)(), pF === tp.q.SETTINGS && (0, Kp.g)(KF.e.get("openEverythingMenuName")) ? KF.e.set({
+         (0, IP.d)(), PV === SP.m.SETTINGS && (0, gP.g)(gV.b.get("openEverythingMenuName")) ? gV.b.set({
```

#### 208. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2642` → after: `L2642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2642) · [Before (L2642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2642)

```diff
-         }) : (0, Kp.B)((0, ap.e)("padMenuShortcut"), pF, HF), FF && vF && oF && Ep(FF, jF, vF, oF.closest("[data-pad-tabs]"))
+         }) : (0, gP.D)((0, uP.b)("padMenuShortcut"), PV, tV), VV && fV && pV && DP(VV, XV, fV, pV.closest("[data-pad-tabs]"))
```

#### 209. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2645-L2647` → after: `L2645-L2647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2645-L2647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2645-L2647) · [Before (L2645-L2647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2645-L2647)

```diff
-       rp = FF => null !== (0, fp.d)() && "popup" !== FF.layer.kind && !Vp(FF.root) && !cp(FF.root),
-       kp = (0, sF.d)(lF.$),
-       Pp = (0, sF.d)(lF.$),
+       AP = VV => null !== (0, zP.b)() && "popup" !== VV.layer.kind && !vP(VV.root) && !MP(VV.root),
+       yP = (0, TV.e)(LV.ib),
+       xP = (0, TV.e)(LV.ib),
```

#### 210. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2650-L2651` → after: `L2650-L2651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2650-L2651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2650-L2651) · [Before (L2650-L2651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2650-L2651)

```diff
-             const pF = (0, CF.j)("chat");
-             return Tp(jF) && FF.isHeld(pF) ? "hold" === Lp.update(FF.wasPressed(pF), FF.isHeld(pF), performance.now(), ZF.d[(0, gF.h)().tapHoldTime].wheelMs) && (qF.d.consumeButton(pF), zF.l.Hq(Mp.l), !0) : (Lp.release(), !1)
+             const PV = (0, ZV.k)("chat");
+             return dP(XV) && VV.isHeld(PV) ? "hold" === aP.update(VV.wasPressed(PV), VV.isHeld(PV), performance.now(), wV.d[(0, bV.j)().tapHoldTime].wheelMs) && (cV.d.consumeButton(PV), jV.j.mZ(WP.m), !0) : (aP.release(), !1)
```

#### 211. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2658` → after: `L2658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2658) · [Before (L2658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2658)

```diff
-           if (jF.wasPressed((0, CF.j)(WF))) {
+           if (XV.wasPressed((0, ZV.k)(IV))) {
```

#### 212. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2664` → after: `L2664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2664) · [Before (L2664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2664)

```diff
-               null !== (oF = (0, fp.d)()) && void 0 !== oF && oF(tF) && FF && jF && Ep(FF, HF, jF, null)
+               null !== (pV = (0, zP.b)()) && void 0 !== pV && pV(SV) && VV && XV && DP(VV, tV, XV, null)
```

#### 213. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2671` → after: `L2671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2671) · [Before (L2671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2671)

```diff
-           const pF = (0, CF.j)(WF);
+           const PV = (0, ZV.k)(IV);
```

#### 214. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2675-L2676` → after: `L2675-L2676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2675-L2676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2675-L2676) · [Before (L2675-L2676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2675-L2676)

```diff
-         return Sp(jF, "pause") ? (vF || (0, Kp.m)() && "menu" !== pF.layer.kind || wp(FF, HF, (0, Kp.m)() ? tp.q.SETTINGS : (0, xp.d)()), !0) : !!Sp(jF, "leaderboard") && ("home" === pF.layer.kind ? (FF => {
-           const jF = [...FF.querySelectorAll("[data-pad-notifications]")].find(PF.o);
+         return NP(XV, "pause") ? (fV || (0, gP.n)() && "menu" !== PV.layer.kind || RP(VV, tV, (0, gP.n)() ? SP.m.SETTINGS : (0, iP.d)()), !0) : !!NP(XV, "leaderboard") && ("home" === PV.layer.kind ? (VV => {
+           const XV = [...VV.querySelectorAll("[data-pad-notifications]")].find(HV.q);
```

#### 215. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2678` → after: `L2678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2678) · [Before (L2678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2678)

```diff
-         })(HF) : vF || wp(FF, HF, tp.q.LOBBY_LEADERBOARD, "inGame" === KF.e.get("gameState")), !0)
+         })(tV) : fV || RP(VV, tV, SP.m.LOBBY_LEADERBOARD, "inGame" === gV.b.get("gameState")), !0)
```

#### 216. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2683` → after: `L2683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2683) · [Before (L2683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2683)

```diff
-         if (jF.wasPressed((0, CF.j)("menuSecondary"))) {
+         if (XV.wasPressed((0, ZV.k)("menuSecondary"))) {
```

#### 217. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2689` → after: `L2689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2689) · [Before (L2689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2689)

```diff
-             return jF && (0, PF.s)(jF, pF.root) ? (FF.setFocus(jF, {
+             return XV && (0, HV.u)(XV, PV.root) ? (VV.setFocus(XV, {
```

#### 218. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2691` → after: `L2691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2691) · [Before (L2691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2691)

```diff
-             }), (0, GF.b)(jF)) : KF.e.set({
+             }), (0, JV.b)(XV)) : gV.b.set({
```

#### 219. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2699` → after: `L2699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2699) · [Before (L2699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2699)

```diff
-           if (!oF || !(0, PF.o)(oF)) return void(0, Kp.B)((0, ap.e)("padMenuShortcut"), tp.q.SOCIAL);
+           if (!pV || !(0, HV.q)(pV)) return void(0, gP.D)((0, uP.b)("padMenuShortcut"), SP.m.SOCIAL);
```

#### 220. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2701` → after: `L2701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2701) · [Before (L2701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2701)

```diff
-           const vF = null !== (pF = null === (HF = oF.querySelector("[data-pad-friends-start]")) || void 0 === HF ? void 0 : HF.getBoundingClientRect().top) && void 0 !== pF ? pF : -1 / 0,
+           const fV = null !== (PV = null === (tV = pV.querySelector("[data-pad-friends-start]")) || void 0 === tV ? void 0 : tV.getBoundingClientRect().top) && void 0 !== PV ? PV : -1 / 0,
```

#### 221. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2704` → after: `L2704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2704) · [Before (L2704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2704)

```diff
-             KF = tF.length > 0 ? tF : WF,
+             gV = SV.length > 0 ? SV : IV,
```

#### 222. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2713` → after: `L2713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2713) · [Before (L2713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2713)

```diff
-         const oF = (0, GF.x)(FF);
+         const pV = (0, JV.A)(VV);
```

#### 223. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2715-L2716` → after: `L2715-L2716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2715-L2716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2715-L2716) · [Before (L2715-L2716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2715-L2716)

```diff
-         const vF = (null !== (jF = null !== (pF = null !== (HF = FF.getAttribute("aria-label")) && void 0 !== HF ? HF : FF.getAttribute("title")) && void 0 !== pF ? pF : FF.textContent) && void 0 !== jF ? jF : "").replace(/\s+/g, " ").trim();
-         return vF ? `${FF.tagName}:${vF.slice(0,100)}` : null
+         const fV = (null !== (XV = null !== (PV = null !== (tV = VV.getAttribute("aria-label")) && void 0 !== tV ? tV : VV.getAttribute("title")) && void 0 !== PV ? PV : VV.textContent) && void 0 !== XV ? XV : "").replace(/\s+/g, " ").trim();
+         return fV ? `${VV.tagName}:${fV.slice(0,100)}` : null
```

#### 224. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2737` → after: `L2737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2737) · [Before (L2737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2737)

```diff
-           vF = (0, GF.x)(jF),
+           fV = (0, JV.A)(XV),
```

#### 225. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2761` → after: `L2761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2761) · [Before (L2761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2761)

```diff
-         return null !== (pF = null !== (HF = WF[oF.ordinal]) && void 0 !== HF ? HF : WF[0]) && void 0 !== pF ? pF : null
+         return null !== (PV = null !== (tV = IV[pV.ordinal]) && void 0 !== tV ? tV : IV[0]) && void 0 !== PV ? PV : null
```

#### 226. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2767` → after: `L2767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2767) · [Before (L2767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2767)

```diff
-     var HH = pF(1416);
+     var Pt = PV(1439);
```

#### 227. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2782` → after: `L2782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2782) · [Before (L2782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2782)

```diff
-             const pF = (null !== (HF = FF[vF]) && void 0 !== HF ? HF : 0) - (null !== (oF = jF[vF]) && void 0 !== oF ? oF : 0);
+             const PV = (null !== (tV = VV[fV]) && void 0 !== tV ? tV : 0) - (null !== (pV = XV[fV]) && void 0 !== pV ? pV : 0);
```

#### 228. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2795` → after: `L2795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2795) · [Before (L2795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2795)

```diff
-         return null !== (pF = vH(FF.root, jF.root)) && void 0 !== pF ? pF : FF.order > jF.order
+         return null !== (PV = pt(VV.root, XV.root)) && void 0 !== PV ? PV : VV.order > XV.order
```

#### 229. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2804-L2805` → after: `L2804-L2805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2804-L2805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2804-L2805) · [Before (L2804-L2805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2804-L2805)

```diff
-           pF = "number" === typeof jF ? jF : null;
-         if (null !== pF && pF === zH && CH === (0, HH.e)()) return KH;
+           PV = "number" === typeof XV ? XV : null;
+         if (null !== PV && PV === gt && jt === (0, Pt.c)()) return St;
```

#### 230. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2808-L2809` → after: `L2808-L2809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2808-L2809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2808-L2809) · [Before (L2808-L2809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2808-L2809)

```diff
-           vF = [...document.querySelectorAll("[data-pad-covers]")].filter(PF.o);
-         for (const WF of (0, HH.h)()) {
+           fV = [...document.querySelectorAll("[data-pad-covers]")].filter(HV.q);
+         for (const IV of (0, Pt.e)()) {
```

#### 231. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2811` → after: `L2811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2811) · [Before (L2811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2811)

```diff
-             jF = !!FF && (0, PF.o)(FF) && !tH(FF, vF);
+             XV = !!VV && (0, HV.q)(VV) && !It(VV, fV);
```

#### 232. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2820-L2821` → after: `L2820-L2821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2820-L2821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2820-L2821) · [Before (L2820-L2821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2820-L2821)

```diff
-         KH = HF, zH = pF, CH = (0, HH.e)();
-         for (const WF of oF)(0, HH.i)(WF);
+         St = tV, gt = PV, jt = (0, Pt.c)();
+         for (const IV of pV)(0, Pt.g)(IV);
```

#### 233. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2830` → after: `L2830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2830) · [Before (L2830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2830)

```diff
-         return null !== (FF = null === (jF = qH()) || void 0 === jF ? void 0 : jF.root) && void 0 !== FF ? FF : null
+         return null !== (VV = null === (XV = Zt()) || void 0 === XV ? void 0 : XV.root) && void 0 !== VV ? VV : null
```

#### 234. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2838` → after: `L2838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2838) · [Before (L2838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2838)

```diff
-       yH = (0, gF.h)().menuNavigation,
+       wt = (0, bV.j)().menuNavigation,
```

#### 235. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2842-L2843` → after: `L2842-L2843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2842-L2843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2842-L2843) · [Before (L2842-L2843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2842-L2843)

```diff
-     zF.l.subscribe(gF.f, (() => {
-       const FF = (0, gF.h)().menuNavigation;
+     jV.j.subscribe(bV.h, (() => {
+       const VV = (0, bV.j)().menuNavigation;
```

#### 236. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2848` → after: `L2848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2848) · [Before (L2848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2848)

```diff
-         return null !== (FF = sH) && void 0 !== FF ? FF : (0, gF.h)().menuNavigation
+         return null !== (VV = Lt) && void 0 !== VV ? VV : (0, bV.j)().menuNavigation
```

#### 237. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2875` → after: `L2875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2875) · [Before (L2875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2875)

```diff
-           has: (0, PF.j)(FF)
+           has: (0, HV.k)(VV)
```

#### 238. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2901-L2902` → after: `L2901-L2902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2901-L2902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2901-L2902) · [Before (L2901-L2902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2901-L2902)

```diff
-     var TH = pF(5705),
-       LH = pF(6299);
+     var Wt = PV(5865),
+       dt = PV(6470);
```

#### 239. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2904` → after: `L2904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2904) · [Before (L2904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2904)

```diff
-       fH = `${xH}, [data-pad-back]`,
+       zt = `${it}, [data-pad-back]`,
```

#### 240. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2935-L2936` → after: `L2935-L2936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2935-L2936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2935-L2936) · [Before (L2935-L2936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2935-L2936)

```diff
-         const pF = FF.querySelector(`${nH}[data-pad-selected='true']`);
-         return pF && jF.includes(pF) ? pF : null
+         const PV = VV.querySelector(`${Qt}[data-pad-selected='true']`);
+         return PV && XV.includes(PV) ? PV : null
```

#### 241. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2952` → after: `L2952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2952) · [Before (L2952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2952)

```diff
-         if (tF && tF !== WF) return WF || (this.contentReturn = new WeakRef(FF)), null !== (KF = BH(tF, pF)) && void 0 !== KF ? KF : jF;
+         if (SV && SV !== IV) return IV || (this.contentReturn = new WeakRef(VV)), null !== (gV = ot(SV, PV)) && void 0 !== gV ? gV : XV;
```

#### 242. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2956` → after: `L2956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2956) · [Before (L2956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2956)

```diff
-         return CF && zF.contains(CF) && pF.includes(CF) ? CF : null !== (vF = this.pickRegionStart(zF, mF(jF, "y", HF), pF)) && void 0 !== vF ? vF : jF
+         return ZV && jV.contains(ZV) && PV.includes(ZV) ? ZV : null !== (fV = this.pickRegionStart(jV, KV(XV, "y", tV), PV)) && void 0 !== fV ? fV : XV
```

#### 243. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2964` → after: `L2964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2964) · [Before (L2964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2964)

```diff
-         return pF.some((FF => vF.contains(FF) && !FF.closest(fH))) || !jF.closest(fH) ? vF : null
+         return PV.some((VV => fV.contains(VV) && !VV.closest(zt))) || !XV.closest(zt) ? fV : null
```

#### 244. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2993` → after: `L2993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L2993) · [Before (L2993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L2993)

```diff
-         for (const vF of (0, PF.g)(FF)) {
+         for (const fV of (0, HV.i)(VV)) {
```

#### 245. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3013-L3014` → after: `L3013-L3014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3013-L3014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3013-L3014) · [Before (L3013-L3014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3013-L3014)

```diff
-           if (pF) return jF === FF || jF.querySelectorAll(PF.c).length <= 1 ? pF : null;
-           if (jF !== FF && jF.querySelectorAll(PF.c).length > 1) return null
+           if (PV) return XV === VV || XV.querySelectorAll(HV.d).length <= 1 ? PV : null;
+           if (XV !== VV && XV.querySelectorAll(HV.d).length > 1) return null
```

#### 246. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3019` → after: `L3019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3019) · [Before (L3019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3019)

```diff
-         (0, GF.j)(FF, jF, pF);
+         (0, JV.n)(VV, XV, PV);
```

#### 247. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3022` → after: `L3022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3022) · [Before (L3022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3022)

```diff
-         HF !== oF && (0, GF.j)(HF, oF, oF ? (0, GF.t)(oF) : pF, {
+         tV !== pV && (0, JV.n)(tV, pV, pV ? (0, JV.w)(pV) : PV, {
```

#### 248. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3037` → after: `L3037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3037) · [Before (L3037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3037)

```diff
-         this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new pH, this.tabStripNav = new UH, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepe … [truncated]
+         this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new Xt, this.tabStripNav = new qt, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepe … [truncated]
```

#### 249. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3045` → after: `L3045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3045) · [Before (L3045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3045)

```diff
-             isActive: () => (0, iF.i)() && "focus" === mH(),
+             isActive: () => (0, kV.l)() && "focus" === Ft(),
```

#### 250. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3052` → after: `L3052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3052) · [Before (L3052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3052)

```diff
-             wakePressActs: FF => (0, qF.g)(FF) || FF === (0, CF.j)("menuConfirm") && (0, GF.F)((0, iF.b)())
+             wakePressActs: VV => (0, cV.g)(VV) || VV === (0, ZV.k)("menuConfirm") && (0, JV.F)((0, kV.d)())
```

#### 251. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3054-L3055` → after: `L3054-L3055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3054-L3055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3054-L3055) · [Before (L3054-L3055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3054-L3055)

```diff
-           jF = (0, HH.l)((FF => {
-             const jF = (0, HH.p)(FF);
+           XV = (0, Pt.h)((VV => {
+             const XV = (0, Pt.k)(VV);
```

#### 252. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3059-L3060` → after: `L3059-L3060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3059-L3060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3059-L3060) · [Before (L3059-L3060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3059-L3060)

```diff
-         const HF = WF.c.onFrame((FF => {
-             (0, iF.i)() || FF.timestampMs - pF < 100 || (pF = FF.timestampMs, qH())
+         const tV = IV.g.onFrame((VV => {
+             (0, kV.l)() || VV.timestampMs - PV < 100 || (PV = VV.timestampMs, Zt())
```

#### 253. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3063` → after: `L3063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3063) · [Before (L3063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3063)

```diff
-             FF.isTrusted && FF.target instanceof Element && WF.c.getActivePad() && this.noteChosenStop(FF.target)
+             VV.isTrusted && VV.target instanceof Element && IV.g.getActivePad() && this.noteChosenStop(VV.target)
```

#### 254. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3073` → after: `L3073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3073) · [Before (L3073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3073)

```diff
-         const oF = null !== (jF = null === (pF = FF.closest(".Dropdown-root")) || void 0 === pF ? void 0 : pF.querySelector(".Dropdown-control")) && void 0 !== jF ? jF : FF,
+         const pV = null !== (XV = null === (PV = VV.closest(".Dropdown-root")) || void 0 === PV ? void 0 : PV.querySelector(".Dropdown-control")) && void 0 !== XV ? XV : VV,
```

#### 255. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3076` → after: `L3076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3076) · [Before (L3076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3076)

```diff
-         const WF = (0, HH.p)(HF.layer);
+         const IV = (0, Pt.k)(tV.layer);
```

#### 256. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3080` → after: `L3080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3080) · [Before (L3080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3080)

```diff
-         }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = vF, this.lastFocusedCentre = (0, GF.t)(vF), this.rememberFocus(vF), this.notify())
+         }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = fV, this.lastFocusedCentre = (0, JV.w)(fV), this.rememberFocus(fV), this.notify())
```

#### 257. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3101` → after: `L3101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3101) · [Before (L3101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3101)

```diff
-           this.stickRepeat.reset(), null !== (FF = this.focused) && void 0 !== FF && FF.isConnected && rH(this.focused, null, (0, GF.t)(this.focused)), this.notify()
+           this.stickRepeat.reset(), null !== (VV = this.focused) && void 0 !== VV && VV.isConnected && yt(this.focused, null, (0, JV.w)(this.focused)), this.notify()
```

#### 258. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3121` → after: `L3121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3121) · [Before (L3121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3121)

```diff
-           const jF = (0, GF.t)(FF);
+           const XV = (0, JV.w)(VV);
```

#### 259. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3123` → after: `L3123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3123) · [Before (L3123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3123)

```diff
-         } else oF && rH(oF, null, (0, GF.t)(oF));
+         } else pV && yt(pV, null, (0, JV.w)(pV));
```

#### 260. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3138` → after: `L3138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3138) · [Before (L3138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3138)

```diff
-         const vF = (0, HH.p)(jF.layer);
+         const fV = (0, Pt.k)(XV.layer);
```

#### 261. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3157` → after: `L3157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3157) · [Before (L3157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3157)

```diff
-         return (0, PF.d)(FF).filter((FF => !(0, PF.u)(FF)))
+         return (0, HV.e)(VV).filter((VV => !(0, HV.x)(VV)))
```

#### 262. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3163` → after: `L3163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3163) · [Before (L3163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3163)

```diff
-         const HF = null !== (jF = this.findOpenDropdown(pF)) && void 0 !== jF ? jF : pF,
+         const tV = null !== (XV = this.findOpenDropdown(PV)) && void 0 !== XV ? XV : PV,
```

#### 263. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3165` → after: `L3165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3165) · [Before (L3165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3165)

```diff
-           vF = (0, HH.p)(HF.layer);
+           fV = (0, Pt.k)(tV.layer);
```

#### 264. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3168` → after: `L3168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3168) · [Before (L3168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3168)

```diff
-           if (null !== this.layerKey && HF.root === this.layerRoot && jF && (0, PF.s)(jF, HF.root)) this.continueLayer(vF, jF), this.wasActive || this.resume(HF.root, oF);
+           if (null !== this.layerKey && tV.root === this.layerRoot && XV && (0, HV.u)(XV, tV.root)) this.continueLayer(fV, XV), this.wasActive || this.resume(tV.root, pV);
```

#### 265. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3173` → after: `L3173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3173) · [Before (L3173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3173)

```diff
-             "popup" !== HF.layer.kind || HF !== pF || tF ? "menu" === HF.layer.kind && WF && "inGame" === KF.e.get("gameState") && !(0, Wp.h)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = oF + TH.b) : (this.pressGuardExtends = jF, this.pressGuardUntilMs = oF + (j … [truncated]
+             "popup" !== tV.layer.kind || tV !== PV || SV ? "menu" === tV.layer.kind && IV && "inGame" === gV.b.get("gameState") && !(0, IP.e)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = pV + Wt.b) : (this.pressGuardExtends = XV, this.pressGuardUntilMs = pV + (X … [truncated]
```

#### 266. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3176` → after: `L3176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3176) · [Before (L3176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3176)

```diff
-         if (this.layerKind = HF.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), FF.wokeDevice && this.focusPointedStop(HF.root), this.validateFocus(HF, oF), oF < this.pressGuardUntilMs && this.pressGuardExtends && (FF.wasPressed((0, CF.j)("menuConfirm")) || FF … [truncated]
+         if (this.layerKind = tV.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), VV.wokeDevice && this.focusPointedStop(tV.root), this.validateFocus(tV, pV), pV < this.pressGuardUntilMs && this.pressGuardExtends && (VV.wasPressed((0, ZV.k)("menuConfirm")) || VV … [truncated]
```

#### 267. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3180` → after: `L3180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3180) · [Before (L3180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3180)

```diff
-             return jF !== DH && (DH = jF, RH.lock()), RH.update(FF, (0, gF.h)().moveDeadzone)
+             return XV !== st && (st = XV, et.lock()), et.update(VV, (0, bV.j)().moveDeadzone)
```

#### 268. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3187` → after: `L3187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3187) · [Before (L3187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3187)

```diff
-         if (!jF || !(0, PF.o)(jF)) return null;
+         if (!XV || !(0, HV.q)(XV)) return null;
```

#### 269. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3194` → after: `L3194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3194) · [Before (L3194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3194)

```diff
-             (0, GF.f)(jF)
+             (0, JV.i)(XV)
```

#### 270. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3204` → after: `L3204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3204) · [Before (L3204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3204)

```diff
-         const jF = (0, iF.b)(),
+         const XV = (0, kV.d)(),
```

#### 271. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3223` → after: `L3223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3223) · [Before (L3223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3223)

```diff
-         this.restoredFromMemory = null !== pF, this.setFocus(null !== pF && void 0 !== pF ? pF : this.pickInitial(FF, {
+         this.restoredFromMemory = null !== PV, this.setFocus(null !== PV && void 0 !== PV ? PV : this.pickInitial(VV, {
```

#### 272. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3235` → after: `L3235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3235) · [Before (L3235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3235)

```diff
-         HF && NH(HF, FF) ? this.takeOver(FF, HF, jF) : null !== (pF = this.focused) && void 0 !== pF && pF.isConnected && rH(null, this.focused, (0, GF.t)(this.focused))
+         tV && mt(tV, VV) ? this.takeOver(VV, tV, XV) : null !== (PV = this.focused) && void 0 !== PV && PV.isConnected && yt(null, this.focused, (0, JV.w)(this.focused))
```

#### 273. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3239` → after: `L3239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3239) · [Before (L3239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3239)

```diff
-         return null !== (jF = this.layerKey ? this.findRemembered(FF, this.layerKey) : null) && void 0 !== jF ? jF : this.pickInitial(FF, {
+         return null !== (XV = this.layerKey ? this.findRemembered(VV, this.layerKey) : null) && void 0 !== XV ? XV : this.pickInitial(VV, {
```

#### 274. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3251` → after: `L3251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3251) · [Before (L3251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3251)

```diff
-           point: HF ? (0, GF.t)(HF) : null !== (pF = this.lastFocusedCentre) && void 0 !== pF ? pF : this.getLayerStartPoint(oF),
+           point: tV ? (0, JV.w)(tV) : null !== (PV = this.lastFocusedCentre) && void 0 !== PV ? PV : this.getLayerStartPoint(pV),
```

#### 275. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3264` → after: `L3264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3264) · [Before (L3264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3264)

```diff
-         return (0, GF.t)(null !== jF && void 0 !== jF ? jF : FF)
+         return (0, JV.w)(null !== XV && void 0 !== XV ? XV : VV)
```

#### 276. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3271` → after: `L3271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3271) · [Before (L3271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3271)

```diff
-         } = jF, WF = HF instanceof HTMLElement && (0, PF.s)(HF, FF) ? HF : null;
+         } = XV, IV = tV instanceof HTMLElement && (0, HV.u)(tV, VV) ? tV : null;
```

#### 277. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3277` → after: `L3277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3277) · [Before (L3277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3277)

```diff
-           }) : this.focusNearest(FF, vF), void(this.focused && this.focused === jF && this.focused.isConnected && rH(null, this.focused, (0, GF.t)(this.focused)))
+           }) : this.focusNearest(VV, fV), void(this.focused && this.focused === XV && this.focused.isConnected && yt(null, this.focused, (0, JV.w)(this.focused)))
```

#### 278. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3286` → after: `L3286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3286) · [Before (L3286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3286)

```diff
-           CF = zF >= 0 ? zF : Yp(vF, KF);
+           ZV = jV >= 0 ? jV : EP(fV, gV);
```

#### 279. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3303` → after: `L3303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3303) · [Before (L3303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3303)

```diff
-         const HF = [...FF.querySelectorAll(eH)].filter((HF => (null === pF || void 0 === pF || !pF.has(HF)) && (jF ? (0, PF.w)(HF, FF) : (0, PF.s)(HF, FF)))),
+         const tV = [...VV.querySelectorAll(Gt)].filter((tV => (null === PV || void 0 === PV || !PV.has(tV)) && (XV ? (0, HV.z)(tV, VV) : (0, HV.u)(tV, VV)))),
```

#### 280. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3308-L3309` → after: `L3308-L3309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3308-L3309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3308-L3309) · [Before (L3308-L3309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3308-L3309)

```diff
-         const pF = [...FF.querySelectorAll(cH)].filter(PF.o);
-         for (const HF of [...(0, PF.g)(FF), ...pF]) {
+         const PV = [...VV.querySelectorAll(Mt)].filter(HV.q);
+         for (const tV of [...(0, HV.i)(VV), ...PV]) {
```

#### 281. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3327` → after: `L3327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3327) · [Before (L3327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3327)

```diff
-         const vF = FF => jF ? (0, PF.d)(FF) : this.getEnabledCandidates(FF);
+         const fV = VV => XV ? (0, HV.e)(VV) : this.getEnabledCandidates(VV);
```

#### 282. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3329` → after: `L3329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3329) · [Before (L3329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3329)

```diff
-         for (const gF of (0, PF.g)(FF))
+         for (const bV of (0, HV.i)(VV))
```

#### 283. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3332` → after: `L3332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3332) · [Before (L3332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3332)

```diff
-           if (pF && performance.now() - HF < 1e4 && (0, PF.m)(FF)) return null;
+           if (PV && performance.now() - tV < 1e4 && (0, HV.n)(VV)) return null;
```

#### 284. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3338` → after: `L3338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3338) · [Before (L3338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3338)

```diff
-           CF = zF.length > 0 ? zF : WF,
+           ZV = jV.length > 0 ? jV : IV,
```

#### 285. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3346` → after: `L3346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3346) · [Before (L3346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3346)

```diff
-           if (oF && (0, PF.s)(oF, FF.root)) return this.pendingFocus = null, void this.setFocus(oF, {
+           if (pV && (0, HV.u)(pV, VV.root)) return this.pendingFocus = null, void this.setFocus(pV, {
```

#### 286. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3352-L3353` → after: `L3352-L3353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3352-L3353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3352-L3353) · [Before (L3352-L3353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3352-L3353)

```diff
-           vF = !!oF && (0, PF.s)(oF, FF.root);
-         if (!(!vF && oF && oF === this.lastActivated && jF - this.lastActivatedAtMs < 5e3 && FF.root.contains(oF) && (0, PF.o)(oF) && (0, PF.u)(oF))) {
+           fV = !!pV && (0, HV.u)(pV, VV.root);
+         if (!(!fV && pV && pV === this.lastActivated && XV - this.lastActivatedAtMs < 5e3 && VV.root.contains(pV) && (0, HV.q)(pV) && (0, HV.x)(pV))) {
```

#### 287. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3358` → after: `L3358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3358) · [Before (L3358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3358)

```diff
-                 HF = null !== pF && void 0 !== pF ? pF : this.restoredFromMemory ? null : this.pickDefault(FF.root);
+                 tV = null !== PV && void 0 !== PV ? PV : this.restoredFromMemory ? null : this.pickDefault(VV.root);
```

#### 288. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3370-L3372` → after: `L3370-L3372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3370-L3372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3370-L3372) · [Before (L3370-L3372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3370-L3372)

```diff
-         if (FF.wasPressed((0, CF.j)("menuToggleCursor"))) return bH(this.getHandoff()), !0;
-         if (FF.wasPressed((0, CF.j)("menuBack"))) {
-           const FF = (0, GF.f)(jF.root);
+         if (VV.wasPressed((0, ZV.k)("menuToggleCursor"))) return Ut(this.getHandoff()), !0;
+         if (VV.wasPressed((0, ZV.k)("menuBack"))) {
+           const VV = (0, JV.i)(XV.root);
```

#### 289. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3375` → after: `L3375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3375) · [Before (L3375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3375)

```diff
-           }) : ep(this, jF.root) || ((0, GF.c)(jF.root) ? this.returnToOpener(jF.root) : this.backToStrip(jF.root) || gH()), !0
+           }) : GP(this, XV.root) || ((0, JV.f)(XV.root) ? this.returnToOpener(XV.root) : this.backToStrip(XV.root) || ct()), !0
```

#### 290. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3377` → after: `L3377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3377) · [Before (L3377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3377)

```diff
-         const pF = (0, CF.j)("menuConfirm");
+         const PV = (0, ZV.k)("menuConfirm");
```

#### 291. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3379` → after: `L3379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3379) · [Before (L3379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3379)

```diff
-         FF.wasPressed(pF) && (this.confirmPressedOn = this.focused, this.confirmRepeatKey = null !== (HF = null === (oF = this.focused) || void 0 === oF ? void 0 : oF.getAttribute("data-pad-repeat")) && void 0 !== HF ? HF : null, this.confirmRepeated = FF.wokeDevice, this.confirm … [truncated]
+         VV.wasPressed(PV) && (this.confirmPressedOn = this.focused, this.confirmRepeatKey = null !== (tV = null === (pV = this.focused) || void 0 === pV ? void 0 : pV.getAttribute("data-pad-repeat")) && void 0 !== tV ? tV : null, this.confirmRepeated = VV.wokeDevice, this.confirm … [truncated]
```

#### 292. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3382` → after: `L3382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3382) · [Before (L3382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3382)

```diff
-           if (this.confirmPressedOn = null, FF && !this.confirmRepeated && FF === this.focused && FF.isConnected && !(0, PF.u)(FF)) {
+           if (this.confirmPressedOn = null, VV && !this.confirmRepeated && VV === this.focused && VV.isConnected && !(0, HV.x)(VV)) {
```

#### 293. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3392` → after: `L3392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3392) · [Before (L3392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3392)

```diff
-         pF && null !== this.confirmRepeatKey && FF.isHeld(jF) && (pF === this.focused && pF.isConnected && !(0, PF.u)(pF) && pF.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? pF.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now())  … [truncated]
+         PV && null !== this.confirmRepeatKey && VV.isHeld(XV) && (PV === this.focused && PV.isConnected && !(0, HV.x)(PV) && PV.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? PV.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now())  … [truncated]
```

#### 294. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3396` → after: `L3396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3396) · [Before (L3396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3396)

```diff
-         if (!(0, gF.h)().menuBackToCategories) return !1;
+         if (!(0, bV.j)().menuBackToCategories) return !1;
```

#### 295. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3406` → after: `L3406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3406) · [Before (L3406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3406)

```diff
-           return null !== (pF = this.getEnabledCandidates(FF).find((FF => (0, GF.x)(FF) === jF))) && void 0 !== pF ? pF : null
+           return null !== (PV = this.getEnabledCandidates(VV).find((VV => (0, JV.A)(VV) === XV))) && void 0 !== PV ? PV : null
```

#### 296. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3411-L3412` → after: `L3411-L3412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3411-L3412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3411-L3412) · [Before (L3411-L3412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3411-L3412)

```diff
-         if ((0, LH.e)(FF) || (0, GF.B)(FF)) return;
-         this.lastActivatedKey = null !== (jF = (0, GF.x)(FF)) && void 0 !== jF ? jF : this.lastActivatedKey, this.lastActivated = FF, this.lastActivatedAtMs = performance.now(), this.rememberFocus(FF);
+         if ((0, dt.c)(VV) || (0, JV.D)(VV)) return;
+         this.lastActivatedKey = null !== (XV = (0, JV.A)(VV)) && void 0 !== XV ? XV : this.lastActivatedKey, this.lastActivated = VV, this.lastActivatedAtMs = performance.now(), this.rememberFocus(VV);
```

#### 297. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3416` → after: `L3416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3416) · [Before (L3416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3416)

```diff
-             HF = new Set(pF.querySelectorAll(`[data-pad-initial-area], ${cH}`)),
+             tV = new Set(PV.querySelectorAll(`[data-pad-initial-area], ${Mt}`)),
```

#### 298. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3420` → after: `L3420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3420) · [Before (L3420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3420)

```diff
-             return (0, PF.s)(FF, pF) ? null : null !== (oF = this.pickDefault(pF, {
+             return (0, HV.u)(VV, PV) ? null : null !== (pV = this.pickDefault(PV, {
```

#### 299. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3422-L3424` → after: `L3422-L3424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3422-L3424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3422-L3424) · [Before (L3422-L3424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3422-L3424)

```diff
-             })) && void 0 !== oF ? oF : this.pickNewAreaStart(pF, HF)
-           }), 5e3, (() => FF.isConnected && (0, PF.u)(FF) && performance.now() - oF < 6e4))
-         }(0, GF.b)(FF), (0, GF.d)(FF)
+             })) && void 0 !== pV ? pV : this.pickNewAreaStart(PV, tV)
+           }), 5e3, (() => VV.isConnected && (0, HV.x)(VV) && performance.now() - pV < 6e4))
+         }(0, JV.b)(VV), (0, JV.h)(VV)
```

#### 300. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3427-L3428` → after: `L3427-L3428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3427-L3428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3427-L3428) · [Before (L3427-L3428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3427-L3428)

```diff
-         const oF = Tp(jF.layer.kind) ? (0, CF.j)("chat") : null;
-         for (const tF of lF.D) {
+         const pV = dP(XV.layer.kind) ? (0, ZV.k)("chat") : null;
+         for (const SV of LV.E) {
```

#### 301. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3431` → after: `L3431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3431) · [Before (L3431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3431)

```diff
-         const vF = HF ? (0, lF.i)(FF.leftStick, (0, gF.h)().moveDeadzone) : {
+         const fV = tV ? (0, LV.m)(VV.leftStick, (0, bV.j)().moveDeadzone) : {
```

#### 302. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3435` → after: `L3435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3435) · [Before (L3435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3435)

```diff
-           WF = this.stickRepeat.update((0, lF.ib)(vF), pF);
+           IV = this.stickRepeat.update((0, LV.qb)(fV), PV);
```

#### 303. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3456` → after: `L3456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3456) · [Before (L3456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3456)

```diff
-           KF = tF ? (0, LH.e)(WF) : null;
+           gV = SV ? (0, dt.c)(IV) : null;
```

#### 304. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3568` → after: `L3568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3568) · [Before (L3568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3568)

```diff
-         const pF = (0, lF.i)(FF.rightStick, .2);
+         const PV = (0, LV.m)(VV.rightStick, .2);
```

#### 305. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3578` → after: `L3578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3578) · [Before (L3578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3578)

```diff
-           const WF = null !== (oF = mF(this.focused, vF, jF.root)) && void 0 !== oF ? oF : MF(jF.root, vF);
+           const IV = null !== (pV = KV(this.focused, fV, XV.root)) && void 0 !== pV ? pV : WV(XV.root, fV);
```

#### 306. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3586-L3587` → after: `L3586-L3587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3586-L3587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3586-L3587) · [Before (L3586-L3587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3586-L3587)

```diff
-     var jo = pF(9780);
-     var po = pF(10263);
+     var Xp = PV(9957);
+     var Pp = PV(10459);
```

#### 307. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3658-L3661` → after: `L3658-L3661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3658-L3661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3658-L3661) · [Before (L3658-L3661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3658-L3661)

```diff
-           return "function" === typeof(null === jF || void 0 === jF ? void 0 : jF.playEffect) ? jF : null
-         })(WF.c.getActiveGamepad()),
-         isVibrationOn: () => (0, gF.h)().vibration,
-         isPadInUse: iF.i
+           return "function" === typeof(null === XV || void 0 === XV ? void 0 : XV.playEffect) ? XV : null
+         })(IV.g.getActiveGamepad()),
+         isVibrationOn: () => (0, bV.j)().vibration,
+         isPadInUse: kV.l
```

#### 308. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3666-L3670` → after: `L3666-L3670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3666-L3670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3666-L3670) · [Before (L3666-L3670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3666-L3670)

```diff
-     var to = pF(9789),
-       Ko = pF(4240),
-       zo = pF(101),
-       Co = pF(29),
-       qo = pF(708);
+     var Sp = PV(9966),
+       gp = PV(4548),
+       jp = PV(124),
+       Zp = PV(42),
+       cp = PV(717);
```

#### 309. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3680` → after: `L3680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3680) · [Before (L3680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3680)

```diff
-         return null === pF || this.deps.readReportedVisitId() === pF ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(pF), this.deps.qq(jF, this.deps.getInputType()), "reported") : "notReady"
+         return null === PV || this.deps.readReportedVisitId() === PV ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(PV), this.deps.gc(XV, this.deps.getInputType()), "reported") : "notReady"
```

#### 310. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3684-L3688` → after: `L3684-L3688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3684-L3688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3684-L3688) · [Before (L3684-L3688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3684-L3688)

```diff
-     var so = pF(1571),
-       Zo = pF(2007),
-       yo = pF(691),
-       Jo = pF(1659),
-       Ro = pF(1389);
+     var Lp = PV(1634),
+       Tp = PV(2068),
+       wp = PV(701),
+       np = PV(1728),
+       ep = PV(1406);
```

#### 311. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3690` → after: `L3690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3690) · [Before (L3690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3690)

```diff
-         translationKey: `controller:${FF}`
+         translationKey: `controller:${VV}`
```

#### 312. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3752-L3753` → after: `L3752-L3753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3752-L3753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3752-L3753) · [Before (L3752-L3753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3752-L3753)

```diff
-         const HF = null !== (pF = bo[FF][jF]) && void 0 !== pF ? pF : ho[jF];
-         return "string" === typeof HF ? HF : (0, oF.v)(Ro.h.get().getCurrentLanguageCode(), HF.translationKey)
+         const tV = null !== (PV = Up[VV][XV]) && void 0 !== PV ? PV : Yp[XV];
+         return "string" === typeof tV ? tV : (0, pV.B)(ep.h.get().getCurrentLanguageCode(), tV.translationKey)
```

#### 313. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3761-L3763` → after: `L3761-L3763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3761-L3763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3761-L3763) · [Before (L3761-L3763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3761-L3763)

```diff
-         const oF = (0, iF.y)(),
-           vF = null !== pF && void 0 !== pF ? pF : oF,
-           WF = (0, to.g)(vF, jF);
+         const pV = (0, kV.G)(),
+           fV = null !== PV && void 0 !== PV ? PV : pV,
+           IV = (0, Sp.f)(fV, XV);
```

#### 314. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3769-L3770` → after: `L3769-L3770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3769-L3770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3769-L3770) · [Before (L3769-L3770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3769-L3770)

```diff
-             "--pad-glyph-mask": `url(${WF})`,
-             "--pad-glyph-aspect": (0, to.c)(vF, jF)
+             "--pad-glyph-mask": `url(${IV})`,
+             "--pad-glyph-aspect": (0, Sp.b)(fV, XV)
```

#### 315. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3774` → after: `L3774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3774) · [Before (L3774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3774)

```diff
-     var Xo = pF(2200);
+     var Ep = PV(2271);
```

#### 316. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3781` → after: `L3781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3781) · [Before (L3781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3781)

```diff
-       } = (0, oF.C)();
+       } = (0, pV.F)();
```

#### 317. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3790` → after: `L3790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3790) · [Before (L3790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3790)

```diff
-           return (0, nF.jsx)(Xo.d, {
+           return (0, QV.jsx)(Ep.b, {
```

#### 318. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3793` → after: `L3793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3793) · [Before (L3793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3793)

```diff
-             }, ` ${jF.description}`] : [{
+             }, ` ${XV.description}`] : [{
```

#### 319. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3798` → after: `L3798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3798) · [Before (L3798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3798)

```diff
-           return (0, nF.jsx)(Xo.d, {
+           return (0, QV.jsx)(Ep.b, {
```

#### 320. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3803` → after: `L3803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3803) · [Before (L3803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3803)

```diff
-     var mo = pF(10272);
+     var Fp = PV(10466);
```

#### 321. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3811` → after: `L3811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3811) · [Before (L3811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3811)

```diff
-           "--pad-drop-stack-hold": `${jF.holdMs}ms`
+           "--pad-drop-stack-hold": `${XV.holdMs}ms`
```

#### 322. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3818-L3821` → after: `L3818-L3821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3818-L3821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3818-L3821) · [Before (L3818-L3821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3818-L3821)

```diff
-     var Mo = pF(10291),
-       To = pF(10297),
-       Lo = pF(10299),
-       xo = pF(10289);
+     var rp = PV(10488),
+       Wp = PV(10497),
+       dp = PV(10503),
+       ap = PV(10485);
```

#### 323. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3825` → after: `L3825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3825) · [Before (L3825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3825)

```diff
-         } = (0, KF.p)(["gameState"]), jF = (0, iF.x)(), [HF, oF] = (0, VF.useState)(!1), [vF, WF] = (0, VF.useState)(!1);
+         } = (0, gV.k)(["gameState"]), XV = (0, kV.C)(), [tV, pV] = (0, vV.useState)(!1), [fV, IV] = (0, vV.useState)(!1);
```

#### 324. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3832` → after: `L3832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3832) · [Before (L3832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3832)

```diff
-           return (yo.G ? Promise.all([pF.e(89), pF.e(112), pF.e(319), pF.e(222), pF.e(270), pF.e(259), pF.e(111)]).then((() => pF(43313))).then((FF => FF.startWasmPadGameplay)) : Promise.all([pF.e(89), pF.e(278), pF.e(277), pF.e(119), pF.e(93), pF.e(90), pF.e(91), pF.e(92), pF.e( … [truncated]
+           return (wp.F ? Promise.all([PV.e(89), PV.e(112), PV.e(322), PV.e(222), PV.e(271), PV.e(260), PV.e(111)]).then((() => PV(43853))).then((VV => VV.startWasmPadGameplay)) : Promise.all([PV.e(89), PV.e(279), PV.e(278), PV.e(119), PV.e(93), PV.e(90), PV.e(91), PV.e(92), PV.e( … [truncated]
```

#### 325. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3858` → after: `L3858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3858) · [Before (L3858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3858)

```diff
-         } = (0, oF.C)(), jF = (0, iF.x)(), {
+         } = (0, pV.F)(), XV = (0, kV.C)(), {
```

#### 326. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3861` → after: `L3861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3861) · [Before (L3861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3861)

```diff
-         } = (0, KF.p)(["gameState", "isUiHidden"]), {
+         } = (0, gV.k)(["gameState", "isUiHidden"]), {
```

#### 327. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3863-L3864` → after: `L3863-L3864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3863-L3864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3863-L3864) · [Before (L3863-L3864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3863-L3864)

```diff
-         } = (0, gF.q)(), WF = (0, mo.f)(), tF = (0, mo.h)(), [zF, qF] = (0, VF.useState)(Lo.b);
-         return (0, Jo.h)(xo.m, qF), !jF || vF || HF || "inGame" !== pF || !WF && !zF ? null : (0, nF.jsxs)("div", {
+         } = (0, bV.q)(), IV = (0, Fp.h)(), SV = (0, Fp.k)(), [jV, cV] = (0, vV.useState)(dp.e);
+         return (0, np.f)(ap.m, cV), !XV || fV || tV || "inGame" !== PV || !IV && !jV ? null : (0, QV.jsxs)("div", {
```

#### 328. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3869` → after: `L3869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3869) · [Before (L3869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3869)

```diff
-               glyph: (0, CF.j)("actionButton")
+               glyph: (0, ZV.k)("actionButton")
```

#### 329. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3879` → after: `L3879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3879) · [Before (L3879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3879)

```diff
-               glyph: (0, CF.j)("pickBlock")
+               glyph: (0, ZV.k)("pickBlock")
```

#### 330. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3889` → after: `L3889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3889) · [Before (L3889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3889)

```diff
-         } = (0, oF.C)(), jF = (0, iF.x)(), {
+         } = (0, pV.F)(), XV = (0, kV.C)(), {
```

#### 331. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3892-L3893` → after: `L3892-L3893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3892-L3893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3892-L3893) · [Before (L3892-L3893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3892-L3893)

```diff
-         } = (0, KF.p)(["gameState", "isUiHidden"]), [vF, WF] = (0, VF.useState)(Mo.d);
-         return (0, Jo.h)(xo.l, WF), jF && !HF && "inGame" === pF && vF ? (0, nF.jsxs)("div", {
+         } = (0, gV.k)(["gameState", "isUiHidden"]), [fV, IV] = (0, vV.useState)(rp.b);
+         return (0, np.f)(ap.k, IV), XV && !tV && "inGame" === PV && fV ? (0, QV.jsxs)("div", {
```

#### 332. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3905` → after: `L3905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3905) · [Before (L3905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3905)

```diff
-         } = (0, oF.C)(), jF = (0, iF.x)(), {
+         } = (0, pV.F)(), XV = (0, kV.C)(), {
```

#### 333. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3908` → after: `L3908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3908) · [Before (L3908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3908)

```diff
-         } = (0, KF.p)(["gameState", "isUiHidden"]), {
+         } = (0, gV.k)(["gameState", "isUiHidden"]), {
```

#### 334. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3911` → after: `L3911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3911) · [Before (L3911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3911)

```diff
-         return (0, Jo.h)(xo.h, tF), jF && !HF && "inGame" === pF && WF ? (0, nF.jsxs)("div", {
+         return (0, np.f)(ap.i, SV), XV && !tV && "inGame" === PV && IV ? (0, QV.jsxs)("div", {
```

#### 335. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3914` → after: `L3914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3914) · [Before (L3914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3914)

```diff
-             glyph: (0, CF.j)("attack")
+             glyph: (0, ZV.k)("attack")
```

#### 336. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3920-L3924` → after: `L3920-L3924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3920-L3924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3920-L3924) · [Before (L3920-L3924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3920-L3924)

```diff
-     var no = pF(10307),
-       Bo = pF(2247),
-       Ao = pF(3549),
-       Uo = pF(9759);
-     const eo = FF => FF && !(0, no.c)(Bo.c.get("shopInfo")),
+     var Bp = PV(10507),
+       Qp = PV(2323),
+       op = PV(3727),
+       hp = PV(9942);
+     const qp = VV => VV && !(0, Bp.d)(Qp.c.get("shopInfo")),
```

#### 337. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3926-L3928` → after: `L3926-L3928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3926-L3928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3926-L3928) · [Before (L3926-L3928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3926-L3928)

```diff
-         const FF = "inGame" === (0, KF.p)(["gameState"]).gameState;
-         return (0, Ao.e)("shopInfo", (() => {
-           (0, Uo.g)(eo(FF))
+         const VV = "inGame" === (0, gV.k)(["gameState"]).gameState;
+         return (0, op.g)("shopInfo", (() => {
+           (0, hp.i)(qp(VV))
```

#### 338. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3930` → after: `L3930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3930) · [Before (L3930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3930)

```diff
-           (0, Uo.g)(eo(FF))
+           (0, hp.i)(qp(VV))
```

#### 339. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3936` → after: `L3936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3936) · [Before (L3936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3936)

```diff
-         } = (0, oF.C)(), {
+         } = (0, pV.F)(), {
```

#### 340. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3939-L3940` → after: `L3939-L3940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3939-L3940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3939-L3940) · [Before (L3939-L3940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3939-L3940)

```diff
-         (0, iF.y)();
-         const pF = (0, dj.i)();
+         (0, kV.G)();
+         const PV = (0, BX.g)();
```

#### 341. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3953` → after: `L3953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3953) · [Before (L3953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3953)

```diff
-           const pF = (0, kF.h)((() => {
+           const PV = (0, xV.i)((() => {
```

#### 342. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3958` → after: `L3958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3958) · [Before (L3958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3958)

```diff
-               (0, iF.i)() && (0, cF.f)(jF) && jF.closest(hj) && (0, kF.f)() && (0, kF.l)(jF)
+               (0, kV.l)() && (0, MV.k)(XV) && XV.closest(UX) && (0, xV.h)() && (0, xV.n)(XV)
```

#### 343. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3984` → after: `L3984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3984) · [Before (L3984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3984)

```diff
-                   glyph: (0, CF.j)(FF)
+                   glyph: (0, ZV.k)(VV)
```

#### 344. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3986` → after: `L3986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L3986) · [Before (L3986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L3986)

```diff
-                   children: FF(`controller:${oF}`)
+                   children: VV(`controller:${pV}`)
```

#### 345. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4071` → after: `L4071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4071) · [Before (L4071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4071)

```diff
-         const pF = ((FF, jF) => [...Fv[FF], jF ? ko : ro])(FF, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
+         const PV = ((VV, XV) => [...mp[VV], XV ? yp : Ap])(VV, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
```

#### 346. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4114` → after: `L4114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4114) · [Before (L4114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4114)

```diff
-         return 1 === HF.length ? HF : FF
+         return 1 === tV.length ? tV : VV
```

#### 347. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4116-L4117` → after: `L4116-L4117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4116-L4117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4116-L4117) · [Before (L4116-L4117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4116-L4117)

```diff
-     var gv = pF(10189),
-       iv = pF(10320);
+     var bf = PV(10371),
+       kf = PV(10522);
```

#### 348. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4133` → after: `L4133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4133) · [Before (L4133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4133)

```diff
-       sv = ["LW", "nameTag"],
+       Tf = ["HI", "nameTag"],
```

#### 349. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4136` → after: `L4136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4136) · [Before (L4136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4136)

```diff
-         return Hv(FF.page, "chat" === FF.kind ? iv.c.length : 0, jF)
+         return Pf(VV.page, "chat" === VV.kind ? kf.f.length : 0, XV)
```

#### 350. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4149` → after: `L4149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4149) · [Before (L4149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4149)

```diff
-         (0, mp.g)(FF) ? (0, mp.c)().close(): (Fo.noteChosenStop(FF), FF.blur())
+         (0, KP.h)(VV) ? (0, KP.e)().close(): (Vp.noteChosenStop(VV), VV.blur())
```

#### 351. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4172` → after: `L4172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4172) · [Before (L4172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4172)

```diff
-             (0, cF.c)(jF.target);
+             (0, MV.d)(XV.target);
```

#### 352. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4175` → after: `L4175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4175) · [Before (L4175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4175)

```diff
-             (0, cF.e)(jF.target, " ");
+             (0, MV.h)(XV.target, " ");
```

#### 353. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4178` → after: `L4178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4178) · [Before (L4178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4178)

```diff
-             (0, cF.e)(jF.target, "\n");
+             (0, MV.h)(XV.target, "\n");
```

#### 354. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4181` → after: `L4181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4181) · [Before (L4181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4181)

```diff
-             (0, cF.i)(jF.target, -1);
+             (0, MV.o)(XV.target, -1);
```

#### 355. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4184` → after: `L4184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4184) · [Before (L4184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4184)

```diff
-             (0, cF.i)(jF.target, 1);
+             (0, MV.o)(XV.target, 1);
```

#### 356. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4214` → after: `L4214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4214) · [Before (L4214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4214)

```diff
-             (0, mp.g)(jF.target) && (0, mp.c)().selectNextChannel()
+             (0, KP.h)(XV.target) && (0, KP.e)().selectNextChannel()
```

#### 357. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4222` → after: `L4222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4222) · [Before (L4222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4222)

```diff
-         this.host.hide(), (0, mp.g)(pF) ? (0, mp.c)().submit() : (Fo.noteChosenStop(pF), null === (FF = (jF = (0, mp.d)(pF)).submit) || void 0 === FF || FF.call(jF), document.activeElement === pF && pF.blur())
+         this.host.hide(), (0, KP.h)(PV) ? (0, KP.e)().submit() : (Vp.noteChosenStop(PV), null === (VV = (XV = (0, KP.f)(PV)).submit) || void 0 === VV || VV.call(XV), document.activeElement === PV && PV.blur())
```

#### 358. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4236` → after: `L4236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4236) · [Before (L4236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4236)

```diff
-         (0, cF.e)(jF, qv(FF, pF, HF)), this.host.setState({
+         (0, MV.h)(XV, Zf(VV, PV, tV)), this.host.setState({
```

#### 359. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4246-L4247` → after: `L4246-L4247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4246-L4247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4246-L4247) · [Before (L4246-L4247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4246-L4247)

```diff
-           pF && (jF.setSelectionRange(0, jF.value.length), (0, cF.e)(jF, pF))
-         } else iv.g.claim(performance.now()) && (this.host.hide(), (0, mp.c)().sendLine(this.phraseTexts[FF]))
+           PV && (XV.setSelectionRange(0, XV.value.length), (0, MV.h)(XV, PV))
+         } else kf.j.claim(performance.now()) && (this.host.hide(), (0, KP.e)().sendLine(this.phraseTexts[VV]))
```

#### 360. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4250` → after: `L4250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4250) · [Before (L4250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4250)

```diff
-     var Dv = pF(10204);
+     var Yf = PV(10397);
```

#### 361. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4261` → after: `L4261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4261) · [Before (L4261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4261)

```diff
-         this.host = FF, this.editor = jF, this.lastDirection = null, this.navRepeat = new lF.c((0, sF.d)(hv)), this.commandRepeats = new Map(wo.filter((FF => {
+         this.host = VV, this.editor = XV, this.lastDirection = null, this.navRepeat = new LV.e((0, TV.e)(Uf)), this.commandRepeats = new Map(Np.filter((VV => {
```

#### 362. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4270` → after: `L4270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4270) · [Before (L4270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4270)

```diff
-           return [jF, (0, sF.d)(bv)]
+           return [XV, (0, TV.e)(Cf)]
```

#### 363. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4284` → after: `L4284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4284) · [Before (L4284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4284)

```diff
-           const pF = (0, CF.j)(vF),
+           const PV = (0, ZV.k)(fV),
```

#### 364. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4288` → after: `L4288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4288) · [Before (L4288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4288)

```diff
-         if (FF.wasPressed((0, CF.j)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
+         if (VV.wasPressed((0, ZV.k)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
```

#### 365. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4296-L4297` → after: `L4296-L4297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4296-L4297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4296-L4297) · [Before (L4296-L4297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4296-L4297)

```diff
-         if (FF.wasPressed((0, CF.j)("keyboardClose"))) return void Jv(jF);
-         const HF = (0, CF.j)("keyboardType");
+         if (VV.wasPressed((0, ZV.k)("keyboardClose"))) return void ef(XV);
+         const tV = (0, ZV.k)("keyboardType");
```

#### 366. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4301` → after: `L4301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4301) · [Before (L4301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4301)

```diff
-         if (this.lastDirection = oF, !vF || (0, mp.g)(jF)) return;
+         if (this.lastDirection = pV, !fV || (0, KP.h)(XV)) return;
```

#### 367. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4307` → after: `L4307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4307) · [Before (L4307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4307)

```diff
-         if ("Up" === FF && 0 === jF.focus.row && "chat" === jF.kind) return (0, mp.c)().stepHistory(), void this.host.setState({
+         if ("Up" === VV && 0 === XV.focus.row && "chat" === XV.kind) return (0, KP.e)().stepHistory(), void this.host.setState({
```

#### 368. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4339` → after: `L4339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4339) · [Before (L4339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4339)

```diff
-         for (const jF of lF.D)
+         for (const XV of LV.E)
```

#### 369. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4341` → after: `L4341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4341) · [Before (L4341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4341)

```diff
-         return (0, lF.ib)((0, lF.i)(FF.leftStick, (0, gF.h)().moveDeadzone))
+         return (0, LV.qb)((0, LV.m)(VV.leftStick, (0, bV.j)().moveDeadzone))
```

#### 370. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4357` → after: `L4357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4357) · [Before (L4357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4357)

```diff
-         jF && zF.l.Hq(Dv.d, FF.visible)
+         XV && jV.j.mZ(Yf.c, VV.visible)
```

#### 371. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4367` → after: `L4367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4367) · [Before (L4367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4367)

```diff
-             isActive: () => this.state.visible || (0, cF.f)(document.activeElement),
+             isActive: () => this.state.visible || (0, MV.k)(document.activeElement),
```

#### 372. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4374` → after: `L4374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4374) · [Before (L4374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4374)

```diff
-             wakePressActs: FF => Yv.includes(FF) || !this.state.visible && FF === (0, CF.j)("keyboardType")
+             wakePressActs: VV => Ef.includes(VV) || !this.state.visible && VV === (0, ZV.k)("keyboardType")
```

#### 373. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4378` → after: `L4378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4378) · [Before (L4378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4378)

```diff
-             (0, cF.f)(jF) && (jF === this.pendingChatInput || (0, iF.i)() ? this.open(jF) : this.state.visible && jF !== this.state.target && (this.ownedField = null, this.hide()))
+             (0, MV.k)(XV) && (XV === this.pendingChatInput || (0, kV.l)() ? this.open(XV) : this.state.visible && XV !== this.state.target && (this.ownedField = null, this.hide()))
```

#### 374. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4395` → after: `L4395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4395) · [Before (L4395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4395)

```diff
-         const vF = zF.l.subscribe(xo.c, (() => {
+         const fV = jV.j.subscribe(ap.b, (() => {
```

#### 375. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4398` → after: `L4398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4398) · [Before (L4398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4398)

```diff
-           WF = zF.l.subscribe(Dv.h, (FF => {
+           IV = jV.j.subscribe(Yf.d, (VV => {
```

#### 376. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4402` → after: `L4402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4402) · [Before (L4402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4402)

```diff
-           FF(), document.removeEventListener("focusin", jF, !0), document.removeEventListener("focusout", pF, !0), window.removeEventListener("keydown", HF, !0), window.removeEventListener("resize", oF), zF.l.unsubscribe(vF), zF.l.unsubscribe(WF), this.clearPendingChat(), this.hi … [truncated]
+           VV(), document.removeEventListener("focusin", XV, !0), document.removeEventListener("focusout", PV, !0), window.removeEventListener("keydown", tV, !0), window.removeEventListener("resize", pV), jV.j.unsubscribe(fV), jV.j.unsubscribe(IV), this.clearPendingChat(), this.hi … [truncated]
```

#### 377. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4406` → after: `L4406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4406) · [Before (L4406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4406)

```diff
-         const FF = (0, mp.c)();
+         const VV = (0, KP.e)();
```

#### 378. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4412` → after: `L4412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4412) · [Before (L4412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4412)

```diff
-         (0, cF.f)(FF) ? (document.activeElement !== FF && FF.focus(), document.activeElement === FF && this.open(FF)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", FF)
+         (0, MV.k)(VV) ? (document.activeElement !== VV && VV.focus(), document.activeElement === VV && this.open(VV)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", VV)
```

#### 379. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4417` → after: `L4417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4417) · [Before (L4417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4417)

```diff
-         this.restoreInputMode(), (0, cF.l)(FF), this.savedInputMode = FF.getAttribute("inputmode"), FF.setAttribute("inputmode", "none");
+         this.restoreInputMode(), (0, MV.s)(VV), this.savedInputMode = VV.getAttribute("inputmode"), VV.setAttribute("inputmode", "none");
```

#### 380. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4422` → after: `L4422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4422) · [Before (L4422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4422)

```diff
-           kind: (0, mp.g)(FF) ? "chat" : null !== (jF = (0, mp.d)(FF).kind) && void 0 !== jF ? jF : null,
+           kind: (0, KP.h)(VV) ? "chat" : null !== (XV = (0, KP.f)(VV).kind) && void 0 !== XV ? XV : null,
```

#### 381. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4450` → after: `L4450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4450) · [Before (L4450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4450)

```diff
-         this.state.visible ? this.padInput.onVisibleFrame(FF) : (0, cF.f)(jF) && this.padInput.onHiddenFrame(FF, jF)
+         this.state.visible ? this.padInput.onVisibleFrame(VV) : (0, MV.k)(XV) && this.padInput.onHiddenFrame(VV, XV)
```

#### 382. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4466-L4467` → after: `L4466-L4467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4466-L4467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4466-L4467) · [Before (L4466-L4467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4466-L4467)

```diff
-     var mv = pF(10325),
-       Iv = pF(4012);
+     var Kf = PV(10531),
+       rf = PV(4198);
```

#### 383. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4485` → after: `L4485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4485) · [Before (L4485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4485)

```diff
-         LW: "controller:keyboardTargetBookTitle"
+         HI: "controller:keyboardTargetBookTitle"
```

#### 384. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4517` → after: `L4517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4517) · [Before (L4517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4517)

```diff
-         } = (0, oF.C)(), pF = (() => {
+         } = (0, pV.F)(), PV = (() => {
```

#### 385. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4522-L4523` → after: `L4522-L4523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4522-L4523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4522-L4523) · [Before (L4522-L4523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4522-L4523)

```diff
-         })(), HF = (0, iF.x)(), vF = (0, VF.useRef)(null);
-         (0, gF.q)(), (0, iF.y)(), (0, VF.useEffect)((() => {
+         })(), tV = (0, kV.C)(), fV = (0, vV.useRef)(null);
+         (0, bV.q)(), (0, kV.G)(), (0, vV.useEffect)((() => {
```

#### 386. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4533-L4534` → after: `L4533-L4534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4533-L4534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4533-L4534) · [Before (L4533-L4534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4533-L4534)

```diff
-         const KF = null !== (FF = null === tF || void 0 === tF ? void 0 : tF.value) && void 0 !== FF ? FF : "",
-           zF = (0, iv.b)(KF, KF.startsWith("/") ? (0, Iv.f)() : [], iv.c.length),
+         const gV = null !== (VV = null === SV || void 0 === SV ? void 0 : SV.value) && void 0 !== VV ? VV : "",
+           jV = (0, kf.e)(gV, gV.startsWith("/") ? (0, rf.f)() : [], kf.f.length),
```

#### 387. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4536` → after: `L4536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4536) · [Before (L4536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4536)

```diff
-           lF = qF ? iv.c.map(((FF, jF) => {
+           LV = cV ? kf.f.map(((VV, XV) => {
```

#### 388. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4538` → after: `L4538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4538) · [Before (L4538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4538)

```diff
-             return null !== (pF = zF[jF]) && void 0 !== pF ? pF : ""
+             return null !== (PV = jV[XV]) && void 0 !== PV ? PV : ""
```

#### 389. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4582` → after: `L4582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4582) · [Before (L4582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4582)

```diff
-           className: dF()(mp.m, "top" === pF.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
+           className: BV()(KP.p, "top" === PV.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
```

#### 390. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4587` → after: `L4587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4587) · [Before (L4587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4587)

```diff
-             "--pad-keyboard-height": `${pF.maxHeightPx}px`
+             "--pad-keyboard-height": `${PV.maxHeightPx}px`
```

#### 391. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4635` → after: `L4635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4635) · [Before (L4635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4635)

```diff
-                       glyph: (0, CF.j)(WF)
+                       glyph: (0, ZV.k)(IV)
```

#### 392. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4662` → after: `L4662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4662) · [Before (L4662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4662)

```diff
-         } = (0, cF.p)(jF), zF = "password" === jF.type ? "\u2022".repeat(WF.length) : WF;
+         } = (0, MV.u)(XV), jV = "password" === XV.type ? "\u2022".repeat(IV.length) : IV;
```

#### 393. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4690-L4691` → after: `L4690-L4691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4690-L4691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4690-L4691) · [Before (L4690-L4691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4690-L4691)

```diff
-     var dv = pF(1603),
-       nv = pF(5002);
+     var Qf = PV(1669),
+       of = PV(5231);
```

#### 394. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4694` → after: `L4694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4694) · [Before (L4694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4694)

```diff
-         return jF.map(CF.j)
+         return XV.map(ZV.k)
```

#### 395. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4708` → after: `L4708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4708) · [Before (L4708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4708)

```diff
-         for (const pF of FF)(0, PF.o)(pF) && jF.push(pF.getBoundingClientRect());
+         for (const PV of VV)(0, HV.q)(PV) && XV.push(PV.getBoundingClientRect());
```

#### 396. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4719` → after: `L4719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4719) · [Before (L4719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4719)

```diff
-         if (((0, nv.l)(null === jF || void 0 === jF ? void 0 : jF.layer.kind, (0, nv.m)()) || HF) && pF.push(...Sv(document.querySelectorAll(Uv.join(",")))), 0 === pF.length) return null;
+         if (((0, of.k)(null === XV || void 0 === XV ? void 0 : XV.layer.kind, (0, of.l)()) || tV) && PV.push(...Rf(document.querySelectorAll(Gf.join(",")))), 0 === PV.length) return null;
```

#### 397. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4723` → after: `L4723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4723) · [Before (L4723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4723)

```diff
-         } = FF.getBoundingClientRect(), WF = window.innerHeight - 8, tF = (0, nv.r)(WF, {
+         } = VV.getBoundingClientRect(), IV = window.innerHeight - 8, SV = (0, of.q)(IV, {
```

#### 398. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4731` → after: `L4731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4731) · [Before (L4731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4731)

```diff
-           pF = FF ? `${Math.round(window.innerHeight-FF.getBoundingClientRect().top)}px` : "";
+           PV = VV ? `${Math.round(window.innerHeight-VV.getBoundingClientRect().top)}px` : "";
```

#### 399. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4737` → after: `L4737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4737) · [Before (L4737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4737)

```diff
-         } = (0, oF.C)(), {
+         } = (0, pV.F)(), {
```

#### 400. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4739-L4740` → after: `L4739-L4740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4739-L4740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4739-L4740) · [Before (L4739-L4740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4739-L4740)

```diff
-         } = (0, gF.q)(), pF = (0, iF.x)(), [HF, vF] = (0, VF.useState)(!1), [WF, zF] = (0, VF.useState)([]), [sF, ZF] = (0, VF.useState)(null), yF = (0, VF.useRef)(null), JF = (0, VF.useRef)(null);
-         (0, Jo.h)(Dv.d, (FF => {
+         } = (0, bV.q)(), PV = (0, kV.C)(), [tV, fV] = (0, vV.useState)(!1), [IV, jV] = (0, vV.useState)([]), [TV, wV] = (0, vV.useState)(null), nV = (0, vV.useRef)(null), eV = (0, vV.useRef)(null);
+         (0, np.f)(Yf.c, (VV => {
```

#### 401. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4742` → after: `L4742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4742) · [Before (L4742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4742)

```diff
-         })), (0, Jo.h)(nv.q, (() => {
+         })), (0, np.f)(of.o, (() => {
```

#### 402. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4754` → after: `L4754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4754) · [Before (L4754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4754)

```diff
-                   pF = (0, nv.i)();
+                   PV = (0, of.g)();
```

#### 403. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4756-L4757` → after: `L4756-L4757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4756-L4757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4756-L4757) · [Before (L4756-L4757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4756-L4757)

```diff
-                   const FF = (0, CF.j)(pF),
-                     jF = "emoteWheel" === pF && "wheel" === (0, gF.h)().emoteButton || !(0, lF.K)(qF.d.getLastFrame().values, FF) ? {
+                   const VV = (0, ZV.k)(PV),
+                     XV = "emoteWheel" === PV && "wheel" === (0, bV.j)().emoteButton || !(0, LV.M)(cV.d.getLastFrame().values, VV) ? {
```

#### 404. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4773` → after: `L4773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4773) · [Before (L4773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4773)

```diff
-                 if (!HF || "focus" !== jF && "cursor" !== jF) return (0, nv.e)(CF.j);
+                 if (!tV || "focus" !== XV && "cursor" !== XV) return (0, of.d)(ZV.k);
```

#### 405. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4779-L4780` → after: `L4779-L4780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4779-L4780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4779-L4780) · [Before (L4779-L4780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4779-L4780)

```diff
-                   WF = (0, GF.p)(HF.root),
-                   tF = WF ? !(0, PF.u)(WF) : Boolean(HF.layer.close),
+                   IV = (0, JV.u)(tV.root),
+                   SV = IV ? !(0, HV.x)(IV) : Boolean(tV.layer.close),
```

#### 406. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4804` → after: `L4804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4804) · [Before (L4804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4804)

```diff
-                 ZF && (0, LH.e)(ZF) ? oF.push({
+                 wV && (0, dt.c)(wV) ? pV.push({
```

#### 407. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4807` → after: `L4807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4807) · [Before (L4807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4807)

```diff
-                 }) : ZF && (0, GF.B)(ZF) ? oF.push({
+                 }) : wV && (0, JV.D)(wV) ? pV.push({
```

#### 408. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4830-L4831` → after: `L4830-L4831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4830-L4831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4830-L4831) · [Before (L4830-L4831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4830-L4831)

```diff
-                 const RF = KF.e.get("openEverythingMenuName");
-                 return "inGame" === KF.e.get("gameState") && "popup" !== HF.layer.kind && null !== RF && ((0, Kp.g)(RF) ? oF.push(...Av("leaderboard", "controller:menusClose")) : RF !== tp.q.LOBBY_LEADERBOARD && oF.push(...Av("leaderboard", "controller:menusLobby"))), oF.push({
+                 const sV = gV.b.get("openEverythingMenuName");
+                 return "inGame" === gV.b.get("gameState") && "popup" !== tV.layer.kind && null !== sV && ((0, gP.g)(sV) ? pV.push(...qf("leaderboard", "controller:menusClose")) : sV !== SP.m.LOBBY_LEADERBOARD && pV.push(...qf("leaderboard", "controller:menusLobby"))), pV.push({
```

#### 409. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4837` → after: `L4837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4837) · [Before (L4837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4837)

```diff
-               HF = ((FF, jF) => `${FF.map((FF=>`${FF.glyphs.join("+")}:${FF.labelKey}`)).join("|")}@${jF}`)(jF, pF);
+               tV = ((VV, XV) => `${VV.map((VV=>`${VV.glyphs.join("+")}:${VV.labelKey}`)).join("|")}@${XV}`)(XV, PV);
```

#### 410. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4871-L4872` → after: `L4871-L4872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4871-L4872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4871-L4872) · [Before (L4871-L4872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4871-L4872)

```diff
-     var rv = pF(2015);
-     const kv = [PF.c, "label", "[data-pad-slider]"].join(","),
+     var xf = PV(2077);
+     const Hf = [HV.d, "label", "[data-pad-slider]"].join(","),
```

#### 411. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4879` → after: `L4879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4879) · [Before (L4879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4879)

```diff
-           const pF = document.documentElement.classList.contains(iF.r) ? jF[jF.length - 1] : void 0;
+           const PV = document.documentElement.classList.contains(kV.u) ? XV[XV.length - 1] : void 0;
```

#### 412. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4907` → after: `L4907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4907) · [Before (L4907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4907)

```diff
-           })) && LF(pF, FF, jF) ? pF : null
+           })) && aV(PV, VV, XV) ? PV : null
```

#### 413. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4916` → after: `L4916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4916) · [Before (L4916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4916)

```diff
-           }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this … [truncated]
+           }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this … [truncated]
```

#### 414. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4931` → after: `L4931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4931) · [Before (L4931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4931)

```diff
-               wakePressActs: FF => (0, qF.g)(FF) || FF === (0, CF.j)("menuConfirm") && (0, GF.F)((0, iF.b)())
+               wakePressActs: VV => (0, cV.g)(VV) || VV === (0, ZV.k)("menuConfirm") && (0, JV.F)((0, kV.d)())
```

#### 415. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4933` → after: `L4933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4933) · [Before (L4933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4933)

```diff
-             jF = (0, HH.l)((FF => {
+             XV = (0, Pt.h)((VV => {
```

#### 416. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4937` → after: `L4937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4937) · [Before (L4937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4937)

```diff
-             pF = zF.l.subscribe("appManagerUpdated|activeInputDevice", (FF => {
+             PV = jV.j.subscribe("appManagerUpdated|activeInputDevice", (VV => {
```

#### 417. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4941` → after: `L4941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4941) · [Before (L4941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4941)

```diff
-             FF(), jF(), zF.l.unsubscribe(pF), this.deactivate()
+             VV(), XV(), jV.j.unsubscribe(PV), this.deactivate()
```

#### 418. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4948` → after: `L4948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4948) · [Before (L4948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4948)

```diff
-           return this.active && !this.hidden && (0, iF.i)()
+           return this.active && !this.hidden && (0, kV.l)()
```

#### 419. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4957` → after: `L4957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4957) · [Before (L4957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4957)

```diff
-           this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.Hq()
+           this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.mZ()
```

#### 420. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4978` → after: `L4978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4978) · [Before (L4978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4978)

```diff
-           }, this.Hq())
+           }, this.mZ())
```

#### 421. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4985-L4987` → after: `L4985-L4987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4985-L4987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4985-L4987) · [Before (L4985-L4987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4985-L4987)

```diff
-           const pF = FF.wokeDevice ? (0, iF.b)() : null;
-           if (pF && this.jumpTo(pF), !(0, iF.i)()) return void this.hide();
-           const HF = (0, CF.j)("menuToggleCursor");
+           const PV = VV.wokeDevice ? (0, kV.d)() : null;
+           if (PV && this.jumpTo(PV), !(0, kV.l)()) return void this.hide();
+           const tV = (0, ZV.k)("menuToggleCursor");
```

#### 422. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4990-L4993` → after: `L4990-L4993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4990-L4993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L4990-L4993) · [Before (L4990-L4993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L4990-L4993)

```diff
-           const oF = (0, CF.j)("menuConfirm"),
-             vF = (0, CF.j)("menuSecondary");
-           if (FF.wasPressed((0, CF.j)("menuBack"))) return (0, GF.f)(jF.root) || (0, GF.c)(jF.root) || gH(), void this.Hq();
-           if (Np(null, FF, jF)) return FF.wasReleased(oF) && this.press && (this.updateHit(!1), this.updateConfirm(FF, oF)), void this.Hq();
+           const pV = (0, ZV.k)("menuConfirm"),
+             fV = (0, ZV.k)("menuSecondary");
+           if (VV.wasPressed((0, ZV.k)("menuBack"))) return (0, JV.i)(XV.root) || (0, JV.f)(XV.root) || ct(), void this.mZ();
+           if (HP(null, VV, XV)) return VV.wasReleased(pV) && this.press && (this.updateHit(!1), this.updateConfirm(VV, pV)), void this.mZ();
```

#### 423. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5005` → after: `L5005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L5005) · [Before (L5005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L5005)

```diff
-             tF = (0, gF.h)().moveDeadzone,
+             SV = (0, bV.j)().moveDeadzone,
```

#### 424. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5007` → after: `L5007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L5007) · [Before (L5007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L5007)

```diff
-               const pF = (0, lF.i)(FF, DF(jF));
+               const PV = (0, LV.m)(VV, YV(XV));
```

#### 425. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5013` → after: `L5013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L5013) · [Before (L5013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L5013)

```diff
-             if (!KF && !OF(FF.rightStick) && !jF && !pF && !FF.wokeDevice) return void this.Hq();
+             if (!gV && !lV(VV.rightStick) && !XV && !PV && !VV.wokeDevice) return void this.mZ();
```

#### 426. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5016` → after: `L5016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L5016) · [Before (L5016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L5016)

```diff
-             }, FF.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.Hq()
+             }, VV.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.mZ()
```

#### 427. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5025` → after: `L5025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L5025) · [Before (L5025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L5025)

```diff
-             cursorSpeedPercent: (0, gF.h)().cursorSpeed,
+             cursorSpeedPercent: (0, bV.j)().cursorSpeed,
```

#### 428. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5034` → after: `L5034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L5034) · [Before (L5034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L5034)

```diff
-           (sF || ZF || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(sF), this.updateConfirm(FF, oF), this.updateSecondary(FF, vF), this.updateScroll(FF, jF), this.Hq()
+           (TV || wV || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(TV), this.updateConfirm(VV, pV), this.updateSecondary(VV, fV), this.updateScroll(VV, XV), this.mZ()
```

#### 429. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5040` → after: `L5040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L5040) · [Before (L5040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L5040)

```diff
-               key: (0, HH.p)(FF.layer),
+               key: (0, Pt.k)(VV.layer),
```

#### 430. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5060` → after: `L5060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L5060) · [Before (L5060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L5060)

```diff
-           const HF = null !== pF && void 0 !== pF ? pF : Fo.pickInitial(jF.root, {
+           const tV = null !== PV && void 0 !== PV ? PV : Vp.pickInitial(XV.root, {
```

#### 431. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5065` → after: `L5065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L5065) · [Before (L5065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L5065)

```diff
-           HF && (this.pendingPageStart = null, this.jumpTo((0, GF.t)(HF)))
+           tV && (this.pendingPageStart = null, this.jumpTo((0, JV.w)(tV)))
```

#### 432. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5075` → after: `L5075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L5075) · [Before (L5075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L5075)

```diff
-             HF = pF && FF.order <= this.layerOrder ? pF : Fo.getLayerStartPoint(FF.root);
+             tV = PV && VV.order <= this.layerOrder ? PV : Vp.getLayerStartPoint(VV.root);
```

#### 433. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5082` → after: `L5082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L5082) · [Before (L5082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L5082)

```diff
-             element: null !== (jF = this.interactive) && void 0 !== jF ? jF : this.findDraggedSliderNearby(),
+             element: null !== (XV = this.interactive) && void 0 !== XV ? XV : this.findDraggedSliderNearby(),
```

#### 434. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5093` → after: `L5093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L5093) · [Before (L5093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L5093)

```diff
-           return pF >= jF.top - 40 && pF <= jF.bottom + 40 ? FF : null
+           return PV >= XV.top - 40 && PV <= XV.bottom + 40 ? VV : null
```

#### 435. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5097` → after: `L5097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L5097) · [Before (L5097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L5097)

```diff
-           const jF = lF.D.find((jF => FF.wasPressed(jF)));
+           const XV = LV.E.find((XV => VV.wasPressed(XV)));
```

#### 436. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5112` → after: `L5112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L5112) · [Before (L5112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L5112)

```diff
-           const pF = (0, gF.h)().cursorMagnetism && !(0, rv.d)(FF) && !FF.closest("[data-pad-slider]"),
+           const PV = (0, bV.j)().cursorMagnetism && !(0, xf.d)(VV) && !VV.closest("[data-pad-slider]"),
```

#### 437. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5126` → after: `L5126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L5126) · [Before (L5126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L5126)

```diff
-             HF = pF && !(0, yF.m)(pF) && (FF => {
+             tV = PV && !(0, nV.p)(PV) && (VV => {
```

#### 438. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5130-L5131` → after: `L5130-L5131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5130-L5131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L5130-L5131) · [Before (L5130-L5131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L5130-L5131)

```diff
-             })(pF) ? pF : null;
-           if (HF !== this.hit) return (0, GF.j)(this.hit, HF, jF), this.hit = HF, void this.setInteractive(HF ? (FF => {
+             })(PV) ? PV : null;
+           if (tV !== this.hit) return (0, JV.n)(this.hit, tV, XV), this.hit = tV, void this.setInteractive(tV ? (VV => {
```

#### 439. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5135-L5136` → after: `L5135-L5136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5135-L5136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L5135-L5136) · [Before (L5135-L5136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L5135-L5136)

```diff
-               const FF = null !== (pF = null === (HF = jF.parentElement) || void 0 === HF ? void 0 : HF.closest("[data-pad-focusable]")) && void 0 !== pF ? pF : jF;
-               return (0, PF.u)(FF) ? {
+               const VV = null !== (PV = null === (tV = XV.parentElement) || void 0 === tV ? void 0 : tV.closest("[data-pad-focusable]")) && void 0 !== PV ? PV : XV;
+               return (0, HV.x)(VV) ? {
```

#### 440. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5153` → after: `L5153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L5153) · [Before (L5153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L5153)

```diff
-           FF && HF && (0, GF.j)(HF, HF, jF)
+           VV && tV && (0, JV.n)(tV, tV, XV)
```

#### 441. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5163` → after: `L5163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L5163) · [Before (L5163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L5163)

```diff
-           this.hit && (0, GF.j)(this.hit, null, this.getPoint()), this.hit = null, this.setInteractive({
+           this.hit && (0, JV.n)(this.hit, null, this.getPoint()), this.hit = null, this.setInteractive({
```

#### 442. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5170` → after: `L5170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L5170) · [Before (L5170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L5170)

```diff
-           if (!FF || (0, GF.B)(FF)) return {
+           if (!VV || (0, JV.D)(VV)) return {
```

#### 443. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5173` → after: `L5173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L5173) · [Before (L5173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L5173)

```diff
-           const jF = (0, LH.e)(FF),
+           const XV = (0, dt.c)(VV),
```

#### 444. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5179` → after: `L5179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L5179) · [Before (L5179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L5179)

```diff
-           } : ((0, GF.k)(FF, this.getPoint()), {
+           } : ((0, JV.o)(VV, this.getPoint()), {
```

#### 445. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5208-L5209` → after: `L5208-L5209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5208-L5209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L5208-L5209) · [Before (L5208-L5209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L5208-L5209)

```diff
-             const FF = null !== vF && void 0 !== vF ? vF : pF.target.isConnected ? pF.target : null;
-             FF && (0, GF.n)(FF, oF);
+             const VV = null !== fV && void 0 !== fV ? fV : PV.target.isConnected ? PV.target : null;
+             VV && (0, JV.q)(VV, pV);
```

#### 446. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5215` → after: `L5215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L5215) · [Before (L5215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L5215)

```diff
-             jF && (Fo.noteCursorActivation(jF), (0, yF.f)(jF, new MouseEvent("click", (0, GF.P)(oF, 0, 0))), (0, GF.d)(jF), (0, GF.L)(jF) && (0, GF.I)(jF))
+             XV && (Vp.noteCursorActivation(XV), (0, nV.e)(XV, new MouseEvent("click", (0, JV.K)(pV, 0, 0))), (0, JV.h)(XV), (0, JV.H)(XV) && (0, JV.G)(XV))
```

#### 447. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5220-L5221` → after: `L5220-L5221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5220-L5221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L5220-L5221) · [Before (L5220-L5221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L5220-L5221)

```diff
-           const HF = null !== (FF = null === (jF = this.hit) || void 0 === jF ? void 0 : jF.closest("[data-pad-repeat]")) && void 0 !== FF ? FF : null;
-           this.repeatStop = HF, this.repeatKey = null !== (pF = null === HF || void 0 === HF ? void 0 : HF.getAttribute("data-pad-repeat")) && void 0 !== pF ? pF : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
+           const tV = null !== (VV = null === (XV = this.hit) || void 0 === XV ? void 0 : XV.closest("[data-pad-repeat]")) && void 0 !== VV ? VV : null;
+           this.repeatStop = tV, this.repeatKey = null !== (PV = null === tV || void 0 === tV ? void 0 : tV.getAttribute("data-pad-repeat")) && void 0 !== PV ? PV : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
```

#### 448. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5227` → after: `L5227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L5227) · [Before (L5227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L5227)

```diff
-           FF.isConnected && !(0, PF.u)(FF) && FF.getAttribute("data-pad-repeat") === this.repeatKey && jF && FF.contains(jF) ? FF.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, Fo.noteCursorActivation(FF), (0, yF.f … [truncated]
+           VV.isConnected && !(0, HV.x)(VV) && VV.getAttribute("data-pad-repeat") === this.repeatKey && XV && VV.contains(XV) ? VV.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, Vp.noteCursorActivation(VV), (0, nV.e … [truncated]
```

#### 449. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5233` → after: `L5233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L5233) · [Before (L5233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L5233)

```diff
-           "slider" === FF.kind && FF.adjuster.endDrag(), "pointer" === FF.kind && FF.target.isConnected && (0, GF.n)(FF.target, this.getPoint())
+           "slider" === VV.kind && VV.adjuster.endDrag(), "pointer" === VV.kind && VV.target.isConnected && (0, JV.q)(VV.target, this.getPoint())
```

#### 450. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5239` → after: `L5239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L5239) · [Before (L5239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L5239)

```diff
-           FF.wasPressed(jF) && (this.secondaryArmed = null !== this.hit), this.secondaryArmed && !FF.isHeld(jF) && (this.secondaryArmed = !1, FF.wasReleased(jF) && this.hit && (0, GF.i)(this.hit, this.getPoint(), 2))
+           VV.wasPressed(XV) && (this.secondaryArmed = null !== this.hit), this.secondaryArmed && !VV.isHeld(XV) && (this.secondaryArmed = !1, VV.wasReleased(XV) && this.hit && (0, JV.l)(this.hit, this.getPoint(), 2))
```

#### 451. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5287` → after: `L5287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L5287) · [Before (L5287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L5287)

```diff
-           jF = (0, iF.x)();
+           XV = (0, kV.C)();
```

#### 452. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5307` → after: `L5307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L5307) · [Before (L5307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L5307)

```diff
-                 return null !== jF && void 0 !== jF && jF.isConnected ? jF : null
+                 return null !== XV && void 0 !== XV && XV.isConnected ? XV : null
```

#### 453. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5310` → after: `L5310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L5310) · [Before (L5310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L5310)

```diff
-               const tF = null !== (jF = null === oF || void 0 === oF ? void 0 : oF.closest("[data-pad-reticle-box]")) && void 0 !== jF ? jF : oF;
+               const SV = null !== (XV = null === pV || void 0 === pV ? void 0 : pV.closest("[data-pad-reticle-box]")) && void 0 !== XV ? XV : pV;
```

#### 454. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5345` → after: `L5345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L5345) · [Before (L5345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L5345)

```diff
-         FF.style.transform = `translate3d(${jF.x}px, ${jF.y}px, 0)`, FF.classList.toggle("Visible", jF.visible), FF.classList.toggle("Pressed", jF.pressed)
+         VV.style.transform = `translate3d(${XV.x}px, ${XV.y}px, 0)`, VV.classList.toggle("Visible", XV.visible), VV.classList.toggle("Pressed", XV.pressed)
```

#### 455. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5378` → after: `L5378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L5378) · [Before (L5378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L5378)

```diff
-             return (0, HH.o)({
+             return (0, Pt.j)({
```

#### 456. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5389` → after: `L5389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L5389) · [Before (L5389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L5389)

```diff
-                     return null !== (pF = [...FF.querySelectorAll("button")].find((FF => !FF.matches(".fc-cta-consent")))) && void 0 !== pF ? pF : null
+                     return null !== (PV = [...VV.querySelectorAll("button")].find((VV => !VV.matches(".fc-cta-consent")))) && void 0 !== PV ? PV : null
```

#### 457. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5407-L5408` → after: `L5407-L5408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5407-L5408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L5407-L5408) · [Before (L5407-L5408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L5407-L5408)

```diff
-           pF = WF.c.onFrame((() => {
-             const FF = (0, iF.i)() ? qH() : null,
+           PV = IV.g.onFrame((() => {
+             const VV = (0, kV.l)() ? Zt() : null,
```

#### 458. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5421` → after: `L5421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L5421) · [Before (L5421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L5421)

```diff
-           const FF = (0, yF.j)(document.body),
+           const VV = (0, nV.k)(document.body),
```

#### 459. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5440-L5443` → after: `L5440-L5443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5440-L5443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L5440-L5443) · [Before (L5440-L5443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L5440-L5443)

```diff
-     var qW = pF(10334),
-       gW = pF(10354),
-       iW = pF(10346);
-     pF(10362);
+     var bI = PV(10536),
+       kI = PV(10568),
+       LI = PV(10552);
+     PV(10571);
```

#### 460. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5452` → after: `L5452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L5452) · [Before (L5452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L5452)

```diff
-           tF((0, iW.H)(FF, jF, WF.current))
+           SV((0, LI.D)(VV, XV, IV.current))
```

#### 461. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5454-L5456` → after: `L5454-L5456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5454-L5456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L5454-L5456) · [Before (L5454-L5456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L5454-L5456)

```diff
-         (0, VF.useLayoutEffect)((() => (jF(pF), (0, nv.x)(FF, pF), zF.l.Hq(nv.q), () => {
-           jF(!1), (0, nv.x)(FF, !1), zF.l.Hq(nv.q)
-         })), [pF, FF, jF]), (0, Jo.h)("appManagerUpdated|activeInputDevice", (FF => {
+         (0, vV.useLayoutEffect)((() => (XV(PV), (0, of.t)(VV, PV), jV.j.mZ(of.o), () => {
+           XV(!1), (0, of.t)(VV, !1), jV.j.mZ(of.o)
+         })), [PV, VV, XV]), (0, np.f)("appManagerUpdated|activeInputDevice", (VV => {
```

#### 462. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5458` → after: `L5458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L5458) · [Before (L5458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L5458)

```diff
-         })), (0, Jo.h)("appManagerUpdated|gameState", (FF => {
+         })), (0, np.f)("appManagerUpdated|gameState", (VV => {
```

#### 463. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5462` → after: `L5462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/controller.js#L5462) · [Before (L5462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/controller.js#L5462)

```diff
-           (0, Kp.i)() && KF()
+           (0, gP.l)() && gV()
```
