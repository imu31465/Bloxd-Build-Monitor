# Changed — Bundle Modifications Report (Part 067 / 129)

- **Updated at**: `2026-12-19T01:32 JST`
- **Part**: `67 / 129` (**367** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 066](part-066.md) · [Part 068 →](part-068.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/343.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50 · continued)

- **File**: `bundles/bloxd.io/chunks/js/343.js` (128 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2)

#### 42. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1029` → after: `L1029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L1029) · [Before (L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L1029)

```diff
-         OU = new URL(FU.startsWith("//") ? `https:${FU}` : FU)
+         ye = new URL(qe.startsWith("//") ? `https:${qe}` : qe)
```

#### 43. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1033` → after: `L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L1033) · [Before (L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L1033)

```diff
-       return "data:" === OU.protocol ? nU ? "text/css" !== FU.slice(5).split(/[,;]/)[0].trim().toLowerCase() : Lj.test(FU) : "blob:" === OU.protocol || ("http:" === OU.protocol || "https:" === OU.protocol) && eU.some((UU => OU.hostname === UU || OU.hostname.endsWith(`.${UU}`)))
+       return "data:" === ye.protocol ? Me ? "text/css" !== qe.slice(5).split(/[,;]/)[0].trim().toLowerCase() : ZP.test(qe) : "blob:" === ye.protocol || ("http:" === ye.protocol || "https:" === ye.protocol) && Ne.some((ee => ye.hostname === ee || ye.hostname.endsWith(`.${ee}`)))
```

#### 44. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1041` → after: `L1041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L1041) · [Before (L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L1041)

```diff
-         return "url(" === OU ? `url("${Sj}")` : "@imp" === OU ? `@import "${Sj}"` : `"${Sj}"`
+         return "url(" === ye ? `url("${jP}")` : "@imp" === ye ? `@import "${jP}"` : `"${jP}"`
```

#### 45. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1070` → after: `L1070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L1070) · [Before (L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L1070)

```diff
-         return UU.replace(Hj, ((UU, jU, eU) => void 0 !== jU ? String.fromCodePoint(Math.min(parseInt(jU, 16), 1114111)) : null !== eU && void 0 !== eU ? eU : ""))
+         return ee.replace(VP, ((ee, Pe, Ne) => void 0 !== Pe ? String.fromCodePoint(Math.min(parseInt(Pe, 16), 1114111)) : null !== Ne && void 0 !== Ne ? Ne : ""))
```

#### 46. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1077` → after: `L1077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L1077) · [Before (L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L1077)

```diff
-       return eU.split("/* rr_split */").every((UU => "between" === oj(UU))) ? eU : ""
+       return Ne.split("/* rr_split */").every((ee => "between" === kP(ee))) ? Ne : ""
```

#### 47. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1089` → after: `L1089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L1089) · [Before (L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L1089)

```diff
-         }(jU, eU) ? jU : null;
+         }(Pe, Ne) ? Pe : null;
```

#### 48. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1093` → after: `L1093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L1093) · [Before (L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L1093)

```diff
-         return Jj.has(nU) ? cj(jU, eU) ? jU : null : "_csstext" === nU ? Bj(jU, eU) : tj.test(jU) ? Ej(jU, eU) : jU
+         return mP.has(Me) ? KP(Pe, Ne) ? Pe : null : "_csstext" === Me ? JP(Pe, Ne) : dP.test(Pe) ? DP(Pe, Ne) : Pe
```

#### 49. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1180` → after: `L1180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L1180) · [Before (L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L1180)

```diff
-       return "link" === UU.tagName && "string" === typeof eU && eU.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof nU ? nU : null
+       return "link" === ee.tagName && "string" === typeof Ne && Ne.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof Me ? Me : null
```

#### 50. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1193` → after: `L1193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L1193) · [Before (L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L1193)

```diff
-           for (const FU of null !== (nU = UU.attributes) && void 0 !== nU ? nU : []) {
+           for (const qe of null !== (Me = ee.attributes) && void 0 !== Me ? Me : []) {
```

#### 51. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1210` → after: `L1210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L1210) · [Before (L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L1210)

```diff
-         return null === eU.pointer ? nU : function(UU, jU) {
+         return null === Ne.pointer ? Me : function(ee, Pe) {
```

#### 52. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1214` → after: `L1214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L1214) · [Before (L1214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L1214)

```diff
-             if (void 0 === nU) return "none" === OU ? Vj : hj;
+             if (void 0 === Me) return "none" === ye ? EP : wP;
```

#### 53. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1216` → after: `L1216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L1216) · [Before (L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L1216)

```diff
-             return Gj[FU].includes(pU) ? pU === OU ? hj : Vj : UU
+             return UP[qe].includes(Ye) ? Ye === ye ? wP : EP : ee
```

#### 54. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1226` → after: `L1226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L1226) · [Before (L1226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L1226)

```diff
-         return jU ? nU : UU
+         return Pe ? Me : ee
```

#### 55. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1233` → after: `L1233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L1233) · [Before (L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L1233)

```diff
-           return void 0 === FU ? UU : {
+           return void 0 === qe ? ee : {
```

#### 56. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1252` → after: `L1252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L1252) · [Before (L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L1252)

```diff
-       return null !== (nU = KU) && void 0 !== nU ? nU : FU
+       return null !== (Me = te) && void 0 !== Me ? Me : qe
```

#### 57. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1256` → after: `L1256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L1256) · [Before (L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L1256)

```diff
-       Mj = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv- … [truncated]
+       iP = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv- … [truncated]
```

#### 58. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1269` → after: `L1269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L1269) · [Before (L1269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L1269)

```diff
-             return jU === UU.data ? UU : {
+             return Pe === ee.data ? ee : {
```

#### 59. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1279` → after: `L1279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L1279) · [Before (L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L1279)

```diff
-           return UU.map((UU => UU.type === YU.e.Meta ? UU : {
+           return ee.map((ee => ee.type === Ae.e.Meta ? ee : {
```

#### 60. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1288` → after: `L1288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L1288) · [Before (L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L1288)

```diff
-         this.domClock = eU, this.canvasSelectors = nU, this.videoLayer = FU, this.replayer = void 0, this.pausedAnimations = new lj, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (pU = n … [truncated]
+         this.domClock = Ne, this.canvasSelectors = Me, this.videoLayer = qe, this.replayer = void 0, this.pausedAnimations = new LP, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (Ye = n … [truncated]
```

#### 61. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1346` → after: `L1346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L1346) · [Before (L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L1346)

```diff
-         null !== jU ? (eU.previousSibling !== jU && jU.after(eU), eU.style.display = "", eU.style.left = `${jU.offsetLeft}px`, eU.style.top = `${jU.offsetTop}px`, eU.style.width = `${jU.offsetWidth}px`, eU.style.height = `${jU.offsetHeight}px`) : eU.style.display = "none"
+         null !== Pe ? (Ne.previousSibling !== Pe && Pe.after(Ne), Ne.style.display = "", Ne.style.left = `${Pe.offsetLeft}px`, Ne.style.top = `${Pe.offsetTop}px`, Ne.style.width = `${Pe.offsetWidth}px`, Ne.style.height = `${Pe.offsetHeight}px`) : Ne.style.display = "none"
```

#### 62. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1361` → after: `L1361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L1361) · [Before (L1361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L1361)

```diff
-         null === UU || UU.width <= 0 || UU.height <= 0 || UU.width === (null === (jU = this.viewport) || void 0 === jU ? void 0 : jU.width) && UU.height === this.viewport.height || (this.viewport = UU, this.element.style.width = `${UU.width}px`, this.element.style.height = `${UU. … [truncated]
+         null === ee || ee.width <= 0 || ee.height <= 0 || ee.width === (null === (Pe = this.viewport) || void 0 === Pe ? void 0 : Pe.width) && ee.height === this.viewport.height || (this.viewport = ee, this.element.style.width = `${ee.width}px`, this.element.style.height = `${ee. … [truncated]
```

#### 63. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1368` → after: `L1368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L1368) · [Before (L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L1368)

```diff
-         const jU = null !== (UU = this.viewport) && void 0 !== UU ? UU : vj,
+         const Pe = null !== (ee = this.viewport) && void 0 !== ee ? ee : cP,
```

#### 64. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1373` → after: `L1373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L1373) · [Before (L1373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L1373)

```diff
-         this.element.style.transform = `translate(${FU}px, ${OU}px) scale(${nU})`
+         this.element.style.transform = `translate(${qe}px, ${ye}px) scale(${Me})`
```

#### 65. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1393` → after: `L1393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L1393) · [Before (L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L1393)

```diff
-           }(UU)) && void 0 !== jU ? jU : []
+           }(ee)) && void 0 !== Pe ? Pe : []
```

#### 66. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1421` → after: `L1421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L1421) · [Before (L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L1421)

```diff
-             console.warn(`Replay video part ${KU} failed to load; playing the parts before it.`, pU), FU = Math.min(FU, KU)
+             console.warn(`Replay video part ${te} failed to load; playing the parts before it.`, Ye), qe = Math.min(qe, te)
```

#### 67. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1452` → after: `L1452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L1452) · [Before (L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L1452)

```diff
-       return KU && wU > 0 ? wU : null
+       return te && se > 0 ? se : null
```

#### 68. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1458` → after: `L1458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L1458) · [Before (L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L1458)

```diff
-       if (!eU.ok) throw new Error(`HTTP ${eU.status}`);
+       if (!Ne.ok) throw new Error(`HTTP ${Ne.status}`);
```

#### 69. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1482` → after: `L1482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L1482) · [Before (L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L1482)

```diff
-                 eU.push(FU.byteLength <= nU ? FU : FU.subarray(0, nU)), nU -= FU.byteLength
+                 Ne.push(qe.byteLength <= Me ? qe : qe.subarray(0, Me)), Me -= qe.byteLength
```

#### 70. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1497` → after: `L1497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L1497) · [Before (L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L1497)

```diff
-       return `${UU}/${jU}`
+       return `${ee}/${Pe}`
```

#### 71. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1556` → after: `L1556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L1556) · [Before (L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L1556)

```diff
-         const nU = null !== (jU = null !== (eU = pe(this.segments, UU)) && void 0 !== eU ? eU : this.segments.find((jU => jU.startMs > UU))) && void 0 !== jU ? jU : this.segments.at(-1);
+         const Me = null !== (Pe = null !== (Ne = YN(this.segments, ee)) && void 0 !== Ne ? Ne : this.segments.find((Pe => Pe.startMs > ee))) && void 0 !== Pe ? Pe : this.segments.at(-1);
```

#### 72. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1576` → after: `L1576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L1576) · [Before (L1576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L1576)

```diff
-             return void 0 === eU ? null : eU.startMs - jU <= ("parts" in eU ? 15e3 : 8e3) ? eU : null
+             return void 0 === Ne ? null : Ne.startMs - Pe <= ("parts" in Ne ? 15e3 : 8e3) ? Ne : null
```

#### 73. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1578` → after: `L1578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L1578) · [Before (L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L1578)

```diff
-         this.evictExcept([nU, FU, null !== (jU = null === (eU = this.shown) || void 0 === eU ? void 0 : eU.segment) && void 0 !== jU ? jU : null]), null !== FU && this.getSlot(FU), this.showStill(null === nU ? function(UU, jU, eU) {
+         this.evictExcept([Me, qe, null !== (Pe = null === (Ne = this.shown) || void 0 === Ne ? void 0 : Ne.segment) && void 0 !== Pe ? Pe : null]), null !== qe && this.getSlot(qe), this.showStill(null === Me ? function(ee, Pe, Ne) {
```

#### 74. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1581` → after: `L1581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L1581) · [Before (L1581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L1581)

```diff
-           return void 0 === nU ? eU >= jU.atMs - 1e4 ? jU : null : eU >= nU.endMs && Math.abs(jU.atMs - nU.endMs) <= 1e4 ? jU : null
+           return void 0 === Me ? Ne >= Pe.atMs - 1e4 ? Pe : null : Ne >= Me.endMs && Math.abs(Pe.atMs - Me.endMs) <= 1e4 ? Pe : null
```

#### 75. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1669` → after: `L1669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L1669) · [Before (L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L1669)

```diff
-             KU = nU ? OU ? Math.min(jU, Te(FU) / 2) : jU : 0;
+             te = Me ? ye ? Math.min(Pe, lN(qe) / 2) : Pe : 0;
```

#### 76. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1682` → after: `L1682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L1682) · [Before (L1682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L1682)

```diff
-         if ("failed" === nU) return this.failed.has(UU.sequence) || (console.error(`Replay video segment ${UU.sequence} has no URLs to load.`), this.markFailed(UU)), null;
+         if ("failed" === Me) return this.failed.has(ee.sequence) || (console.error(`Replay video segment ${ee.sequence} has no URLs to load.`), this.markFailed(ee)), null;
```

#### 77. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1700` → after: `L1700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L1700) · [Before (L1700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L1700)

```diff
-           this.slots.get(UU.sequence) === OU && (console.error(`Replay video segment ${UU.sequence} failed to load.`, FU.error), this.markFailed(UU))
+           this.slots.get(ee.sequence) === ye && (console.error(`Replay video segment ${ee.sequence} failed to load.`, qe.error), this.markFailed(ee))
```

#### 78. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1705` → after: `L1705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L1705) · [Before (L1705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L1705)

```diff
-           if (this.slots.get(UU.segment.sequence) === UU) return null === jU ? (console.error(`Replay video segment ${UU.segment.sequence} has no playable parts.`), void this.markFailed(UU.segment)) : void this.playBlob(UU, jU)
+           if (this.slots.get(ee.segment.sequence) === ee) return null === Pe ? (console.error(`Replay video segment ${ee.segment.sequence} has no playable parts.`), void this.markFailed(ee.segment)) : void this.playBlob(ee, Pe)
```

#### 79. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1707` → after: `L1707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L1707) · [Before (L1707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L1707)

```diff
-           this.slots.get(UU.segment.sequence) === UU && (console.error(`Replay video segment ${UU.segment.sequence} failed to load.`, jU), this.markFailed(UU.segment))
+           this.slots.get(ee.segment.sequence) === ee && (console.error(`Replay video segment ${ee.segment.sequence} failed to load.`, Pe), this.markFailed(ee.segment))
```

#### 80. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1717` → after: `L1717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L1717) · [Before (L1717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L1717)

```diff
-         const jU = null !== UU && UU.url !== this.failedStillUrl ? UU : null;
+         const Pe = null !== ee && ee.url !== this.failedStillUrl ? ee : null;
```

#### 81. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1765-L1766` → after: `L1765-L1766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1765-L1766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L1765-L1766) · [Before (L1765-L1766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L1765-L1766)

```diff
-         this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0,  … [truncated]
-           this.frame = requestAnimationFrame(this.yu);
+         this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0,  … [truncated]
+           this.frame = requestAnimationFrame(this.tR);
```

#### 82. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1777` → after: `L1777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L1777) · [Before (L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L1777)

```diff
-         this.lowFps = null !== (eU = qU.lowFps) && void 0 !== eU ? eU : 25;
+         this.lowFps = null !== (Ne = Qe.lowFps) && void 0 !== Ne ? Ne : 25;
```

#### 83. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1780-L1782` → after: `L1780-L1782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1780-L1782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L1780-L1782) · [Before (L1780-L1782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L1780-L1782)

```diff
-           inactivityThresholdMs: null !== (nU = qU.inactivityThresholdMs) && void 0 !== nU ? nU : 1e4,
-           loadTelemetryChunk: null !== (FU = qU.loadTelemetryChunk) && void 0 !== FU ? FU : null,
-           telemetryUrls: null !== (OU = qU.telemetryUrls) && void 0 !== OU ? OU : null,
+           inactivityThresholdMs: null !== (Me = Qe.inactivityThresholdMs) && void 0 !== Me ? Me : 1e4,
+           loadTelemetryChunk: null !== (qe = Qe.loadTelemetryChunk) && void 0 !== qe ? qe : null,
+           telemetryUrls: null !== (ye = Qe.telemetryUrls) && void 0 !== ye ? ye : null,
```

#### 84. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1786` → after: `L1786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L1786) · [Before (L1786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L1786)

```diff
-         }), this.urlRefresher = new nj(null !== (pU = qU.refreshUrls) && void 0 !== pU ? pU : null, (UU => {
+         }), this.urlRefresher = new MP(null !== (Ye = Qe.refreshUrls) && void 0 !== Ye ? Ye : null, (ee => {
```

#### 85. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1791` → after: `L1791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L1791) · [Before (L1791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L1791)

```diff
-         })), this.videoLayer = new qe(hU(jU.videoSegments), jU.still, this.clock, ue, uU, null !== (KU = qU.segmentUrls) && void 0 !== KU ? KU : null, (() => {
+         })), this.videoLayer = new QN(we(Pe.videoSegments), Pe.still, this.clock, xN, xe, null !== (te = Qe.segmentUrls) && void 0 !== te ? te : null, (() => {
```

#### 86. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1793` → after: `L1793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L1793) · [Before (L1793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L1793)

```diff
-         })), this.domLayer = xj.create(this.stage.element, jU.domEvents, jU.recordedPointer, AU, null !== (TU = qU.canvasSelectors) && void 0 !== TU ? TU : Ae, null !== (wU = qU.resourceHosts) && void 0 !== wU ? wU : [], this.videoLayer, (UU => {
+         })), this.domLayer = OP.create(this.stage.element, Pe.domEvents, Pe.recordedPointer, Re, null !== (le = Qe.canvasSelectors) && void 0 !== le ? le : RN, null !== (se = Qe.resourceHosts) && void 0 !== se ? se : [], this.videoLayer, (ee => {
```

#### 87. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1795` → after: `L1795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L1795) · [Before (L1795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L1795)

```diff
-         })), null === this.domLayer && (this.stage.element.classList.add("brv-stage-video-only"), this.stage.element.appendChild(this.videoLayer.element)), this.syncDom(), this.yu()
+         })), null === this.domLayer && (this.stage.element.classList.add("brv-stage-video-only"), this.stage.element.appendChild(this.videoLayer.element)), this.syncDom(), this.tR()
```

#### 88. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1883` → after: `L1883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L1883) · [Before (L1883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L1883)

```diff
-           FU = null !== (UU = null === nU || void 0 === nU ? void 0 : nU.endMs) && void 0 !== UU ? UU : eU;
+           qe = null !== (ee = null === Me || void 0 === Me ? void 0 : Me.endMs) && void 0 !== ee ? ee : Ne;
```

#### 89. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1911` → after: `L1911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L1911) · [Before (L1911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L1911)

```diff
-         className: `brv-key${eU?" brv-key-held":""}${nU?" brv-key-wide":""}`,
+         className: `brv-key${Ne?" brv-key-held":""}${Me?" brv-key-wide":""}`,
```

#### 90. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1969` → after: `L1969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L1969) · [Before (L1969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L1969)

```diff
-             JU = `${AU};${lU.map((UU=>qU(UU))).join(",")}`;
+             me = `${Re};${Le.map((ee=>Qe(ee))).join(",")}`;
```

#### 91. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2048` → after: `L2048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L2048) · [Before (L2048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L2048)

```diff
-                 className: `${eU}${OU(jU)?" brv-key-held":""}`
+                 className: `${Ne}${ye(Pe)?" brv-key-held":""}`
```

#### 92. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2068` → after: `L2068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L2068) · [Before (L2068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L2068)

```diff
-       fps: UU => `${UU} FPS`,
+       fps: ee => `${ee} FPS`,
```

#### 93. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2070-L2071` → after: `L2070-L2071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2070-L2071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L2070-L2071) · [Before (L2070-L2071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L2070-L2071)

```diff
-       unboundKey: UU => `${UU} does nothing here`,
-       unboundKeys: UU => `${UU} did nothing`
+       unboundKey: ee => `${ee} does nothing here`,
+       unboundKeys: ee => `${ee} did nothing`
```

#### 94. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2155` → after: `L2155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L2155) · [Before (L2155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L2155)

```diff
-         className: void 0 === eU ? "brv-player" : `brv-player ${eU}`,
+         className: void 0 === Ne ? "brv-player" : `brv-player ${Ne}`,
```

#### 95. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2303` → after: `L2303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L2303) · [Before (L2303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L2303)

```diff
-               title: `${pU.speed} (1-${rU.length})`,
+               title: `${Ye.speed} (1-${pe.length})`,
```

#### 96. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2317` → after: `L2317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L2317) · [Before (L2317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L2317)

```diff
-               title: `${pU.skipInactive} (S)`,
+               title: `${Ye.skipInactive} (S)`,
```

#### 97. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2330` → after: `L2330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L2330) · [Before (L2330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L2330)

```diff
-               title: `${pU.keys} (I)`,
+               title: `${Ye.keys} (I)`,
```

#### 98. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2349` → after: `L2349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L2349) · [Before (L2349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L2349)

```diff
-     var Ne = eU(8254);
+     var zN = Ne(8133);
```

#### 99. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2361` → after: `L2361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L2361) · [Before (L2361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L2361)

```diff
-       } = (0, SU.P)(), [KU, TU] = (0, nU.useState)({
+       } = (0, je.D)(), [te, le] = (0, Me.useState)({
```

#### 100. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2390-L2391` → after: `L2390-L2391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2390-L2391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L2390-L2391) · [Before (L2390-L2391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L2390-L2391)

```diff
-         loadTelemetryChunk: EU.B,
-         refreshUrls: async () => (0, EU.u)(await Ne.d.getReplay(FU, jU, eU)),
+         loadTelemetryChunk: De.A,
+         refreshUrls: async () => (0, De.s)(await zN.d.getReplay(qe, Pe, Ne)),
```

#### 101. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2405` → after: `L2405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L2405) · [Before (L2405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L2405)

```diff
-         }), (0, EU.C)({
+         }), (0, De.E)({
```

#### 102. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2407` → after: `L2407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L2407) · [Before (L2407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L2407)

```diff
-           loadDomEvents: EU.A,
+           loadDomEvents: De.y,
```

#### 103. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2419` → after: `L2419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L2419) · [Before (L2419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L2419)

```diff
-             const UU = (0, EU.w)(jU.replay, jU.domEvents, (UU => pU("studio:replayVisit", {
+             const ee = (0, De.v)(Pe.replay, Pe.domEvents, (ee => Ye("studio:replayVisit", {
```

#### 104. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2430` → after: `L2430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L2430) · [Before (L2430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L2430)

```diff
-             message: (0, EU.o)(jU, pU("studio:replayLoadFailed"))
+             message: (0, De.l)(Pe, Ye("studio:replayLoadFailed"))
```

#### 105. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2437` → after: `L2437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L2437) · [Before (L2437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L2437)

```diff
-         children: (0, aU.jsx)(NU.e, {})
+         children: (0, ue.jsx)(ze.b, {})
```

#### 106. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2440` → after: `L2440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L2440) · [Before (L2440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L2440)

```diff
-         children: [(0, aU.jsx)(NU.e, {}), pU("studio:replayPreparing")]
+         children: [(0, ue.jsx)(ze.b, {}), Ye("studio:replayPreparing")]
```

#### 107. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2464` → after: `L2464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L2464) · [Before (L2464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L2464)

```diff
-       } = (0, SU.P)();
+       } = (0, je.D)();
```

#### 108. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2472` → after: `L2472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L2472) · [Before (L2472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L2472)

```diff
-           children: (0, aU.jsx)(oU.c, {
+           children: (0, ue.jsx)(ke.b, {
```

#### 109. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2478-L2481` → after: `L2478-L2481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2478-L2481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L2478-L2481) · [Before (L2478-L2481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L2478-L2481)

```diff
-     var Be = eU(1621);
-     const Ze = EU.O.replay,
-       re = EU.O.filters,
-       Ye = EU.O.endedAt,
+     var JN = Ne(1623);
+     const vN = De.R.replay,
+       pN = De.R.filters,
+       AN = De.R.endedAt,
```

#### 110. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2514` → after: `L2514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L2514) · [Before (L2514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L2514)

```diff
-       } = (0, SU.P)(), pU = (0, EU.s)(jU);
+       } = (0, je.D)(), Ye = (0, De.o)(Pe);
```

#### 111. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2524` → after: `L2524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L2524) · [Before (L2524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L2524)

```diff
-             children: (0, EU.l)(jU.startedAtMs)
+             children: (0, De.i)(Pe.startedAtMs)
```

#### 112. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2532` → after: `L2532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L2532) · [Before (L2532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L2532)

```diff
-             className: OU()("StudioReplayTag", `StudioReplayTag-${UU}`),
+             className: ye()("StudioReplayTag", `StudioReplayTag-${ee}`),
```

#### 113. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2547` → after: `L2547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L2547) · [Before (L2547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L2547)

```diff
-       } = (0, SU.P)();
+       } = (0, je.D)();
```

#### 114. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2553` → after: `L2553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L2553) · [Before (L2553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L2553)

```diff
-         children: [(0, aU.jsx)(oU.c, {
+         children: [(0, ue.jsx)(ke.b, {
```

#### 115. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2557` → after: `L2557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L2557) · [Before (L2557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L2557)

```diff
-             LU.b.startNow()
+             Ze.d.startNow()
```

#### 116. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2563` → after: `L2563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L2563) · [Before (L2563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L2563)

```diff
-         children: (0, aU.jsx)(NU.e, {})
+         children: (0, ue.jsx)(ze.b, {})
```

#### 117. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2575` → after: `L2575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L2575) · [Before (L2575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L2575)

```diff
-       } = (0, SU.P)(), TU = function(UU, jU) {
+       } = (0, je.D)(), le = function(ee, Pe) {
```

#### 118. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2578` → after: `L2578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L2578) · [Before (L2578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L2578)

```diff
-         } = (0, SU.P)(), [FU, OU] = (0, nU.useState)({
+         } = (0, je.D)(), [qe, ye] = (0, Me.useState)({
```

#### 119. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2593` → after: `L2593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L2593) · [Before (L2593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L2593)

```diff
-               message: (0, EU.o)(UU, eU("studio:replaysLoadFailed"))
+               message: (0, De.l)(ee, Ne("studio:replaysLoadFailed"))
```

#### 120. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2599` → after: `L2599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L2599) · [Before (L2599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L2599)

```diff
-       }(FU, pU), [wU, qU] = (0, cU.r)(), uU = (0, EU.J)(wU.get(re)), AU = (0, EU.G)(wU.get(Ye)), lU = wU.get(Ze), JU = "loaded" === TU.status ? (0, EU.c)(TU.value.recordings, uU, AU) : [], WU = "loaded" === TU.status ? (0, EU.S)(TU.value.recordings, JU, lU) : [], zU = null !== (j … [truncated]
+       }(qe, Ye), [se, Qe] = (0, Ke.m)(), xe = (0, De.N)(se.get(pN)), Re = (0, De.J)(se.get(AN)), Le = se.get(vN), me = "loaded" === le.status ? (0, De.b)(le.value.recordings, xe, Re) : [], he = "loaded" === le.status ? (0, De.S)(le.value.recordings, me, Le) : [], He = null !== (P … [truncated]
```

#### 121. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2603` → after: `L2603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L2603) · [Before (L2603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L2603)

```diff
-           (0, cU.j)(jU, Ze, UU)
+           (0, Ke.h)(Pe, vN, ee)
```

#### 122. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2612` → after: `L2612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L2612) · [Before (L2612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L2612)

```diff
-           (0, cU.j)(eU, Ze, zU), (0, cU.j)(eU, re, (0, EU.h)(UU)), jU && (0, cU.j)(eU, Ye, null)
+           (0, Ke.h)(Ne, vN, He), (0, Ke.h)(Ne, pN, (0, De.g)(ee)), Pe && (0, Ke.h)(Ne, AN, null)
```

#### 123. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2624` → after: `L2624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L2624) · [Before (L2624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L2624)

```diff
-         children: (0, aU.jsx)(NU.e, {})
+         children: (0, ue.jsx)(ze.b, {})
```

#### 124. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2628` → after: `L2628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L2628) · [Before (L2628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L2628)

```diff
-         children: [(0, aU.jsx)(oU.c, {
+         children: [(0, ue.jsx)(ke.b, {
```

#### 125. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2638` → after: `L2638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L2638) · [Before (L2638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L2638)

```diff
-         children: [(0, aU.jsx)(oU.c, {
+         children: [(0, ue.jsx)(ke.b, {
```

#### 126. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2642` → after: `L2642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L2642) · [Before (L2642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L2642)

```diff
-       const hU = EU.N.filter((UU => IU.some((jU => (0, EU.E)(jU, UU))))),
+       const we = De.Q.filter((ee => ne.some((Pe => (0, De.H)(Pe, ee))))),
```

#### 127. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2654-L2655` → after: `L2654-L2655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2654-L2655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L2654-L2655) · [Before (L2654-L2655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L2654-L2655)

```diff
-               minutes: (0, BU.D)(AU.minute, AU.orLonger ? AU.minute : 1 / 0)
-             }), (0, aU.jsx)(oU.c, {
+               minutes: (0, Je.y)(Re.minute, Re.orLonger ? Re.minute : 1 / 0)
+             }), (0, ue.jsx)(ke.b, {
```

#### 128. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2691` → after: `L2691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/343.js#L2691) · [Before (L2691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/343.js#L2691)

```diff
-           }), null !== zU && (0, aU.jsxs)(Be.c, {
+           }), null !== He && (0, ue.jsxs)(JN.e, {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/344.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/344.js` (138 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5)

#### 1. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L1)

```diff
- /*! For license information please see a7xjci.344.6574e76a.chunk.js.LICENSE.txt */
+ /*! For license information please see wnn0nb.344.71405545.chunk.js.LICENSE.txt */
```

#### 2. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L5` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L5) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L5)

```diff
-   44058: (UU, jU, eU) => {
+   43595: (ee, Pe, Ne) => {
```

#### 3. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L9-L10` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L9-L10) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L9-L10)

```diff
-       j: () => Yp,
-       m: () => uT
+       k: () => DY,
+       o: () => ll
```

#### 4. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L83` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L83) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L83)

```diff
-       const nU = `${UU}.${String(eU)}`;
+       const Me = `${ee}.${String(Ne)}`;
```

#### 5. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L200-L201` → after: `L200-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L200-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L200-L201) · [Before (L200-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L200-L201)

```diff
-             const eU = ["@import", `url(${JSON.stringify(UU.href)})`];
-             return "" === UU.layerName ? eU.push("layer") : UU.layerName && eU.push(`layer(${UU.layerName})`), UU.supportsText && eU.push(`supports(${UU.supportsText})`), UU.media.length && eU.push(UU.media.mediaText), eU.join(" ") + ";"
+             const Ne = ["@import", `url(${JSON.stringify(ee.href)})`];
+             return "" === ee.layerName ? Ne.push("layer") : ee.layerName && Ne.push(`layer(${ee.layerName})`), ee.supportsText && Ne.push(`supports(${ee.supportsText})`), ee.media.length && Ne.push(ee.media.mediaText), Ne.join(" ") + ";"
```

#### 6. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L250` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L250) · [Before (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L250)

```diff
-         const eU = this.sG(UU);
+         const Ne = this.WU(ee);
```

#### 7. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L309-L311` → after: `L309-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L309-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L309-L311) · [Before (L309-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L309-L311)

```diff
-         if (YU.test(KU) || IU.test(KU)) return `url(${TU}${KU}${TU})`;
-         if (GU.test(KU)) return `url(${TU}${KU}${TU})`;
-         if ("/" === KU[0]) return `url(${TU}${function(UU){let jU="";return jU=UU.indexOf("//")>-1?UU.split("/").slice(0,3).join("/"):UU.split("/")[0],jU=jU.split("?")[0],jU}(jU)+KU}${TU})`;
+         if (Ae.test(te) || ne.test(te)) return `url(${le}${te}${le})`;
+         if (Ue.test(te)) return `url(${le}${te}${le})`;
+         if ("/" === te[0]) return `url(${le}${function(ee){let Pe="";return Pe=ee.indexOf("//")>-1?ee.split("/").slice(0,3).join("/"):ee.split("/")[0],Pe=Pe.split("?")[0],Pe}(Pe)+te}${le})`;
```

#### 8. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L318` → after: `L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L318) · [Before (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L318)

```diff
-         return `url(${TU}${uU.join("/")}${qU}${TU})`
+         return `url(${le}${xe.join("/")}${Qe}${le})`
```

#### 9. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L322` → after: `L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L322) · [Before (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L322)

```diff
-       yU = new RegExp(`${VU}|\\b(0)px?`, "g"),
+       Te = new RegExp(`${Ee}|\\b(0)px?`, "g"),
```

#### 10. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L444` → after: `L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L444) · [Before (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L444)

```diff
-       }(UU, nU) : "style" === eU ? hU(nU, Uj(UU)) : "object" === jU && "data" === eU ? PU(UU, nU) : nU : nU
+       }(ee, Me) : "style" === Ne ? we(Me, eP(ee)) : "object" === Pe && "data" === Ne ? ae(ee, Me) : Me : Me
```

#### 11. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L472` → after: `L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L472) · [Before (L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L472)

```diff
-             if (FU.closest(`.${jU}`)) return !0
+             if (qe.closest(`.${Pe}`)) return !0
```

#### 12. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L609` → after: `L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L609) · [Before (L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L609)

```diff
-                     console.warn(`Cannot inline img src=${nU}! Error: ${UU}`)
+                     console.warn(`Cannot inline img src=${Me}! Error: ${ee}`)
```

#### 13. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L611` → after: `L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L611) · [Before (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L611)

```diff
-                   "anonymous" === jU.crossOrigin && (FU ? zU.crossOrigin = FU : jU.removeAttribute("crossorigin"))
+                   "anonymous" === Pe.crossOrigin && (qe ? He.crossOrigin = qe : Pe.removeAttribute("crossorigin"))
```

#### 14. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L627-L628` → after: `L627-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L627-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L627-L628) · [Before (L627-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L627-L628)

```diff
-                 rr_width: `${jU}px`,
-                 rr_height: `${eU}px`
+                 rr_width: `${Pe}px`,
+                 rr_height: `${Ne}px`
```

#### 15. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L978` → after: `L978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L978) · [Before (L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L978)

```diff
-         Object.defineProperty(eU, jU, nU.get ? nU : {
+         Object.defineProperty(Ne, Pe, Me.get ? Me : {
```

#### 16. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1280` → after: `L1280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R1280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L1280) · [Before (L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L1280)

```diff
-           "parent" === nU && "object" === pU ? jU && (eU[nU] = jU) : "source" === nU ? eU[nU] = FU : Array.isArray(FU) ? eU[nU] = FU.map((UU => OU(UU, eU))) : ("object" === pU && null !== FU && (FU = OU(FU)), eU[nU] = FU)
+           "parent" === Me && "object" === Ye ? Pe && (Ne[Me] = Pe) : "source" === Me ? Ne[Me] = qe : Array.isArray(qe) ? Ne[Me] = qe.map((ee => ye(ee, Ne))) : ("object" === Ye && null !== qe && (qe = ye(qe)), Ne[Me] = qe)
```

#### 17. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1297` → after: `L1297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R1297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L1297) · [Before (L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L1297)

```diff
-             UU.stack = UU.stack.replace(/\n\s{4}at /, `$&${jU.input.from}:${jU.start.line}:${jU.start.column}$&`)
+             ee.stack = ee.stack.replace(/\n\s{4}at /, `$&${Pe.input.from}:${Pe.start.line}:${Pe.start.column}$&`)
```

#### 18. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1350` → after: `L1350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R1350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L1350) · [Before (L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L1350)

```diff
-             get: (UU, jU) => "proxyOf" === jU ? UU : "root" === jU ? () => UU.root().toProxy() : UU[jU],
+             get: (ee, Pe) => "proxyOf" === Pe ? ee : "root" === Pe ? () => ee.root().toProxy() : ee[Pe],
```

#### 19. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1627` → after: `L1627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R1627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L1627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L1627) · [Before (L1627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L1627)

```diff
-           if (null === UU || "undefined" === typeof UU || "object" === typeof UU && !UU.toString) throw new Error(`PostCSS received ${UU} instead of CSS string`);
+           if (null === ee || "undefined" === typeof ee || "object" === typeof ee && !ee.toString) throw new Error(`PostCSS received ${ee} instead of CSS string`);
```

#### 20. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1662` → after: `L1662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R1662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L1662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L1662) · [Before (L1662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L1662)

```diff
-           }, wU.source, wU.file, KU.plugin) : new TU(UU, void 0 === OU ? jU : {
+           }, se.source, se.file, te.plugin) : new le(ee, void 0 === ye ? Pe : {
```

#### 21. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1665` → after: `L1665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R1665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L1665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L1665) · [Before (L1665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L1665)

```diff
-           }, void 0 === OU ? eU : {
+           }, void 0 === ye ? Ne : {
```

#### 22. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1707` → after: `L1707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R1707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L1707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L1707) · [Before (L1707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L1707)

```diff
-           return /^\w+:\/\//.test(UU) ? UU : OU(this.map.consumer().sourceRoot || this.map.root || ".", UU)
+           return /^\w+:\/\//.test(ee) ? ee : ye(this.map.consumer().sourceRoot || this.map.root || ".", ee)
```

#### 23. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1990` → after: `L1990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R1990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L1990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L1990) · [Before (L1990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L1990)

```diff
-             get: (UU, jU) => "proxyOf" === jU ? UU : UU[jU] ? "each" === jU || "string" === typeof jU && jU.startsWith("walk") ? function() {
+             get: (ee, Pe) => "proxyOf" === Pe ? ee : ee[Pe] ? "each" === Pe || "string" === typeof Pe && Pe.startsWith("walk") ? function() {
```

#### 24. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L2001` → after: `L2001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R2001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L2001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L2001) · [Before (L2001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L2001)

```diff
-           return "number" === typeof UU ? UU : (UU.proxyOf && (UU = UU.proxyOf), this.proxyOf.nodes.indexOf(UU))
+           return "number" === typeof ee ? ee : (ee.proxyOf && (ee = ee.proxyOf), this.proxyOf.nodes.indexOf(ee))
```

#### 25. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L2365-L2369` → after: `L2365-L2369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R2365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L2365-L2369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L2365-L2369) · [Before (L2365-L2369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L2365-L2369)

```diff
-                   case FU:
-                   case OU:
-                   case KU:
-                   case TU:
-                   case pU:
+                   case qe:
+                   case ye:
+                   case te:
+                   case le:
+                   case Ye:
```

#### 26. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L2376-L2382` → after: `L2376-L2382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R2376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L2376-L2382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L2376-L2382) · [Before (L2376-L2382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L2376-L2382)

```diff
-                   case wU:
-                   case qU:
-                   case lU:
-                   case JU:
-                   case zU:
-                   case WU:
-                   case AU: {
+                   case se:
+                   case Qe:
+                   case Le:
+                   case me:
+                   case He:
+                   case he:
+                   case Re: {
```

#### 27. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L2387` → after: `L2387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R2387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L2387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L2387) · [Before (L2387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L2387)

```diff
-                   case uU:
+                   case xe:
```

#### 28. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L2403-L2404` → after: `L2403-L2404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R2403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L2403-L2404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L2403-L2404) · [Before (L2403-L2404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L2403-L2404)

```diff
-                   case UU:
-                   case jU:
+                   case ee:
+                   case Pe:
```

#### 29. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L2418` → after: `L2418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R2418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L2418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L2418) · [Before (L2418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L2418)

```diff
-                   case fU:
+                   case Xe:
```

#### 30. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L2421` → after: `L2421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R2421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L2421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L2421) · [Before (L2421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L2421)

```diff
-                   case eU:
+                   case Ne:
```

#### 31. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L2469` → after: `L2469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R2469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L2469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L2469) · [Before (L2469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L2469)

```diff
-                 OU.source.end = this.jR(UU[2]), OU.source.end.offset++, this.semicolon = !0;
+                 ye.source.end = this.oV(ee[2]), ye.source.end.offset++, this.semicolon = !0;
```

#### 32. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L2479` → after: `L2479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R2479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L2479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L2479) · [Before (L2479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L2479)

```diff
-                   eU && (OU.source.end = this.jR(eU[3] || eU[2]), OU.source.end.offset++)
+                   Ne && (ye.source.end = this.oV(Ne[3] || Ne[2]), ye.source.end.offset++)
```

#### 33. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L2491` → after: `L2491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R2491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L2491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L2491) · [Before (L2491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L2491)

```diff
-           OU.raws.between = this.spacesAndCommentsFromEnd(TU), TU.length ? (OU.raws.afterName = this.spacesAndCommentsFromStart(TU), this.raw(OU, "params", TU), pU && (UU = TU[TU.length - 1], OU.source.end = this.jR(UU[3] || UU[2]), OU.source.end.offset++, this.spaces = OU.raws.b … [truncated]
+           ye.raws.between = this.spacesAndCommentsFromEnd(le), le.length ? (ye.raws.afterName = this.spacesAndCommentsFromStart(le), this.raw(ye, "params", le), Ye && (ee = le[le.length - 1], ye.source.end = this.oV(ee[3] || ee[2]), ye.source.end.offset++, this.spaces = ye.raws.b … [truncated]
```

#### 34. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L2516` → after: `L2516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R2516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L2516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L2516) · [Before (L2516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L2516)

```diff
-           this.init(jU, UU[2]), jU.source.end = this.jR(UU[3] || UU[2]), jU.source.end.offset++;
+           this.init(Pe, ee[2]), Pe.source.end = this.oV(ee[3] || ee[2]), Pe.source.end.offset++;
```

#### 35. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L2531` → after: `L2531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R2531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L2531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L2531) · [Before (L2531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L2531)

```diff
-           for (";" === OU[0] && (this.semicolon = !0, jU.pop()), nU.source.end = this.jR(OU[3] || OU[2] || function(UU) {
+           for (";" === ye[0] && (this.semicolon = !0, Pe.pop()), Me.source.end = this.oV(ye[3] || ye[2] || function(ee) {
```

#### 36. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L2539` → after: `L2539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R2539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L2539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L2539) · [Before (L2539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L2539)

```diff
-           for (nU.source.start = this.jR(jU[0][2]), nU.prop = ""; jU.length;) {
+           for (Me.source.start = this.oV(Pe[0][2]), Me.prop = ""; Pe.length;) {
```

#### 37. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L2588` → after: `L2588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R2588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L2588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L2588) · [Before (L2588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L2588)

```diff
-           this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.jR(UU … [truncated]
+           this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.oV(ee … [truncated]
```

#### 38. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L2591` → after: `L2591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R2591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L2591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L2591) · [Before (L2591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L2591)

```diff
-           this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.jR(this.tokenizer.positio … [truncated]
+           this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.oV(this.tokenizer.positio … [truncated]
```

#### 39. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L2610` → after: `L2610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R2610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L2610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L2610) · [Before (L2610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L2610)

```diff
-             start: this.jR(jU)
+             start: this.oV(Pe)
```

#### 40. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L2883` → after: `L2883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R2883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L2883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L2883) · [Before (L2883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L2883)

```diff
-                 if (!qU[eU] && /^[A-Z]/.test(eU)) throw new Error(`Unknown event ${eU} in ${jU.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
+                 if (!Qe[Ne] && /^[A-Z]/.test(Ne)) throw new Error(`Unknown event ${Ne} in ${Pe.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
```

#### 41. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L2886` → after: `L2886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R2886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L2886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L2886) · [Before (L2886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L2886)

```diff
-                     for (let nU in jU[eU]) UU(jU, "*" === nU ? eU : eU + "-" + nU.toLowerCase(), jU[eU][nU]);
+                     for (let Me in Pe[Ne]) ee(Pe, "*" === Me ? Ne : Ne + "-" + Me.toLowerCase(), Pe[Ne][Me]);
```

#### 42. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L3278` → after: `L3278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R3278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L3278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L3278) · [Before (L3278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L3278)

```diff
-       }, fU.stringify = OU, fU.parse = lU, fU.fromJSON = pU, fU.list = JU, fU.comment = UU => new wU(UU), fU.atRule = UU => new qU(UU), fU.decl = UU => new jU(UU), fU.rule = UU => new WU(UU), fU.root = UU => new aU(UU), fU.document = UU => new KU(UU), fU.CssSyntaxError = UU, fU.D … [truncated]
+       }, Xe.stringify = ye, Xe.parse = Le, Xe.fromJSON = Ye, Xe.list = me, Xe.comment = ee => new se(ee), Xe.atRule = ee => new Qe(ee), Xe.decl = ee => new Pe(ee), Xe.rule = ee => new he(ee), Xe.root = ee => new ue(ee), Xe.document = ee => new te(ee), Xe.CssSyntaxError = ee, Xe.D … [truncated]
```

#### 43. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L3280` → after: `L3280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R3280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L3280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L3280) · [Before (L3280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L3280)

```diff
-     be.stringify, be.fromJSON, be.plugin, be.parse, be.list, be.document, be.comment, be.atRule, be.rule, be.decl, be.root, be.CssSyntaxError, be.Declaration, be.inU, be.Processor, be.Document, be.Comment, be.Warning, be.AtRule, be.Result, be.Input, be.Rule, be.Root, be.Node;
+     IN.stringify, IN.fromJSON, IN.plugin, IN.parse, IN.list, IN.document, IN.comment, IN.atRule, IN.rule, IN.decl, IN.root, IN.CssSyntaxError, IN.Declaration, IN.Mqe, IN.Processor, IN.Document, IN.Comment, IN.Warning, IN.AtRule, IN.Result, IN.Input, IN.Rule, IN.Root, IN.Node;
```

#### 44. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L3461` → after: `L3461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R3461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L3461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L3461) · [Before (L3461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L3461)

```diff
-             } else "rr_mediaPlaybackRate" === jU && "number" === typeof eU ? OU.playbackRate = eU : "rr_mediaMuted" === jU && "boolean" === typeof eU ? OU.muted = eU : "rr_mediaLoop" === jU && "boolean" === typeof eU ? OU.loop = eU : "rr_mediaVolume" === jU && "number" === typeof … [truncated]
+             } else "rr_mediaPlaybackRate" === Pe && "number" === typeof Ne ? ye.playbackRate = Ne : "rr_mediaMuted" === Pe && "boolean" === typeof Ne ? ye.muted = Ne : "rr_mediaLoop" === Pe && "boolean" === typeof Ne ? ye.loop = Ne : "rr_mediaVolume" === Pe && "number" === typeof … [truncated]
```

#### 45. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L3469` → after: `L3469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R3469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L3469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L3469) · [Before (L3469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L3469)

```diff
-           return "input" !== FU && "textarea" !== FU || OU.setAttribute("autocomplete", "off"), OU
+           return "input" !== qe && "textarea" !== qe || ye.setAttribute("autocomplete", "off"), ye
```

#### 46. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L3492` → after: `L3492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R3492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L3492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L3492) · [Before (L3492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L3492)

```diff
-         const jU = nU.sG(UU.id),
+         const Pe = Me.WU(ee.id),
```

#### 47. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L3494` → after: `L3494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R3494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L3494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L3494) · [Before (L3494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L3494)

```diff
-         if (qU = UU, (wU = eU) && qU && wU.type === qU.type && (wU.type === TU.Document ? wU.compatMode === qU.compatMode : wU.type === TU.DocumentType ? wU.name === qU.name && wU.publicId === qU.publicId && wU.systemId === qU.systemId : wU.type === TU.Comment || wU.type === TU.T … [truncated]
+         if (Qe = ee, (se = Ne) && Qe && se.type === Qe.type && (se.type === le.Document ? se.compatMode === Qe.compatMode : se.type === le.DocumentType ? se.name === Qe.name && se.publicId === Qe.publicId && se.systemId === Qe.systemId : se.type === le.Comment || se.type === le.T … [truncated]
```

#### 48. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L3503` → after: `L3503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R3503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L3503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L3503) · [Before (L3503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L3503)

```diff
-       if (UU.rootId && nU.sG(UU.rootId) !== eU && nU.replace(UU.rootId, eU), UU.type === TU.Document && (eU.close(), eU.open(), "BackCompat" === UU.compatMode && UU.childNodes && UU.childNodes[0].type !== TU.DocumentType && (UU.childNodes[0].type === TU.Element && "xmlns" in UU.c … [truncated]
+       if (ee.rootId && Me.WU(ee.rootId) !== Ne && Me.replace(ee.rootId, Ne), ee.type === le.Document && (Ne.close(), Ne.open(), "BackCompat" === ee.compatMode && ee.childNodes && ee.childNodes[0].type !== le.DocumentType && (ee.childNodes[0].type === le.Element && "xmlns" in ee.c … [truncated]
```

#### 49. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L3546` → after: `L3546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R3546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L3546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L3546) · [Before (L3546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L3546)

```diff
-         for (const nU of UU.getIds()) UU.has(nU) && (eU = UU.sG(nU), jU(eU));
+         for (const Me of ee.getIds()) ee.has(Me) && (Ne = ee.WU(Me), Pe(Ne));
```

#### 50. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L3610` → after: `L3610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R3610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L3610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L3610) · [Before (L3610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L3610)

```diff
-         const eU = this.sG(UU);
+         const Ne = this.WU(ee);
```

#### 51. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L3639` → after: `L3639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R3639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L3639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L3639) · [Before (L3639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L3639)

```diff
-         Object.defineProperty(eU, jU, nU.get ? nU : {
+         Object.defineProperty(Ne, Pe, Me.get ? Me : {
```

#### 52. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L3941` → after: `L3941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R3941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L3941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L3941) · [Before (L3941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L3941)

```diff
-           "parent" === nU && "object" === pU ? jU && (eU[nU] = jU) : "source" === nU ? eU[nU] = FU : Array.isArray(FU) ? eU[nU] = FU.map((UU => OU(UU, eU))) : ("object" === pU && null !== FU && (FU = OU(FU)), eU[nU] = FU)
+           "parent" === Me && "object" === Ye ? Pe && (Ne[Me] = Pe) : "source" === Me ? Ne[Me] = qe : Array.isArray(qe) ? Ne[Me] = qe.map((ee => ye(ee, Ne))) : ("object" === Ye && null !== qe && (qe = ye(qe)), Ne[Me] = qe)
```

#### 53. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L3958` → after: `L3958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R3958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L3958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L3958) · [Before (L3958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L3958)

```diff
-             UU.stack = UU.stack.replace(/\n\s{4}at /, `$&${jU.input.from}:${jU.start.line}:${jU.start.column}$&`)
+             ee.stack = ee.stack.replace(/\n\s{4}at /, `$&${Pe.input.from}:${Pe.start.line}:${Pe.start.column}$&`)
```

#### 54. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L4011` → after: `L4011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R4011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L4011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L4011) · [Before (L4011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L4011)

```diff
-             get: (UU, jU) => "proxyOf" === jU ? UU : "root" === jU ? () => UU.root().toProxy() : UU[jU],
+             get: (ee, Pe) => "proxyOf" === Pe ? ee : "root" === Pe ? () => ee.root().toProxy() : ee[Pe],
```

#### 55. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L4288` → after: `L4288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R4288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L4288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L4288) · [Before (L4288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L4288)

```diff
-           if (null === UU || "undefined" === typeof UU || "object" === typeof UU && !UU.toString) throw new Error(`PostCSS received ${UU} instead of CSS string`);
+           if (null === ee || "undefined" === typeof ee || "object" === typeof ee && !ee.toString) throw new Error(`PostCSS received ${ee} instead of CSS string`);
```

#### 56. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L4323` → after: `L4323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R4323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L4323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L4323) · [Before (L4323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L4323)

```diff
-           }, wU.source, wU.file, KU.plugin) : new TU(UU, void 0 === OU ? jU : {
+           }, se.source, se.file, te.plugin) : new le(ee, void 0 === ye ? Pe : {
```

#### 57. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L4326` → after: `L4326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R4326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L4326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L4326) · [Before (L4326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L4326)

```diff
-           }, void 0 === OU ? eU : {
+           }, void 0 === ye ? Ne : {
```

#### 58. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L4368` → after: `L4368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R4368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L4368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L4368) · [Before (L4368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L4368)

```diff
-           return /^\w+:\/\//.test(UU) ? UU : OU(this.map.consumer().sourceRoot || this.map.root || ".", UU)
+           return /^\w+:\/\//.test(ee) ? ee : ye(this.map.consumer().sourceRoot || this.map.root || ".", ee)
```

#### 59. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L4651` → after: `L4651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R4651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L4651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L4651) · [Before (L4651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L4651)

```diff
-             get: (UU, jU) => "proxyOf" === jU ? UU : UU[jU] ? "each" === jU || "string" === typeof jU && jU.startsWith("walk") ? function() {
+             get: (ee, Pe) => "proxyOf" === Pe ? ee : ee[Pe] ? "each" === Pe || "string" === typeof Pe && Pe.startsWith("walk") ? function() {
```

#### 60. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L4662` → after: `L4662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R4662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L4662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L4662) · [Before (L4662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L4662)

```diff
-           return "number" === typeof UU ? UU : (UU.proxyOf && (UU = UU.proxyOf), this.proxyOf.nodes.indexOf(UU))
+           return "number" === typeof ee ? ee : (ee.proxyOf && (ee = ee.proxyOf), this.proxyOf.nodes.indexOf(ee))
```

#### 61. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L5026-L5030` → after: `L5026-L5030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R5026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L5026-L5030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L5026-L5030) · [Before (L5026-L5030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L5026-L5030)

```diff
-                   case FU:
-                   case OU:
-                   case KU:
-                   case TU:
-                   case pU:
+                   case qe:
+                   case ye:
+                   case te:
+                   case le:
+                   case Ye:
```

#### 62. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L5037-L5043` → after: `L5037-L5043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R5037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L5037-L5043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L5037-L5043) · [Before (L5037-L5043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L5037-L5043)

```diff
-                   case wU:
-                   case qU:
-                   case lU:
-                   case JU:
-                   case zU:
-                   case WU:
-                   case AU: {
+                   case se:
+                   case Qe:
+                   case Le:
+                   case me:
+                   case He:
+                   case he:
+                   case Re: {
```

#### 63. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L5048` → after: `L5048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R5048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L5048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L5048) · [Before (L5048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L5048)

```diff
-                   case uU:
+                   case xe:
```

#### 64. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L5064-L5065` → after: `L5064-L5065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R5064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L5064-L5065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L5064-L5065) · [Before (L5064-L5065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L5064-L5065)

```diff
-                   case UU:
-                   case jU:
+                   case ee:
+                   case Pe:
```

#### 65. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L5079` → after: `L5079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R5079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L5079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L5079) · [Before (L5079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L5079)

```diff
-                   case fU:
+                   case Xe:
```

#### 66. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L5082` → after: `L5082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R5082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L5082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L5082) · [Before (L5082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L5082)

```diff
-                   case eU:
+                   case Ne:
```

#### 67. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L5130` → after: `L5130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R5130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L5130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L5130) · [Before (L5130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L5130)

```diff
-                 OU.source.end = this.jR(UU[2]), OU.source.end.offset++, this.semicolon = !0;
+                 ye.source.end = this.oV(ee[2]), ye.source.end.offset++, this.semicolon = !0;
```

#### 68. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L5140` → after: `L5140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R5140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L5140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L5140) · [Before (L5140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L5140)

```diff
-                   eU && (OU.source.end = this.jR(eU[3] || eU[2]), OU.source.end.offset++)
+                   Ne && (ye.source.end = this.oV(Ne[3] || Ne[2]), ye.source.end.offset++)
```

#### 69. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L5152` → after: `L5152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R5152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L5152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L5152) · [Before (L5152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L5152)

```diff
-           OU.raws.between = this.spacesAndCommentsFromEnd(TU), TU.length ? (OU.raws.afterName = this.spacesAndCommentsFromStart(TU), this.raw(OU, "params", TU), pU && (UU = TU[TU.length - 1], OU.source.end = this.jR(UU[3] || UU[2]), OU.source.end.offset++, this.spaces = OU.raws.b … [truncated]
+           ye.raws.between = this.spacesAndCommentsFromEnd(le), le.length ? (ye.raws.afterName = this.spacesAndCommentsFromStart(le), this.raw(ye, "params", le), Ye && (ee = le[le.length - 1], ye.source.end = this.oV(ee[3] || ee[2]), ye.source.end.offset++, this.spaces = ye.raws.b … [truncated]
```

#### 70. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L5177` → after: `L5177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R5177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L5177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L5177) · [Before (L5177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L5177)

```diff
-           this.init(jU, UU[2]), jU.source.end = this.jR(UU[3] || UU[2]), jU.source.end.offset++;
+           this.init(Pe, ee[2]), Pe.source.end = this.oV(ee[3] || ee[2]), Pe.source.end.offset++;
```

#### 71. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L5192` → after: `L5192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R5192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L5192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L5192) · [Before (L5192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L5192)

```diff
-           for (";" === OU[0] && (this.semicolon = !0, jU.pop()), nU.source.end = this.jR(OU[3] || OU[2] || function(UU) {
+           for (";" === ye[0] && (this.semicolon = !0, Pe.pop()), Me.source.end = this.oV(ye[3] || ye[2] || function(ee) {
```

#### 72. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L5200` → after: `L5200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R5200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L5200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L5200) · [Before (L5200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L5200)

```diff
-           for (nU.source.start = this.jR(jU[0][2]), nU.prop = ""; jU.length;) {
+           for (Me.source.start = this.oV(Pe[0][2]), Me.prop = ""; Pe.length;) {
```

#### 73. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L5249` → after: `L5249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R5249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L5249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L5249) · [Before (L5249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L5249)

```diff
-           this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.jR(UU … [truncated]
+           this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.oV(ee … [truncated]
```

#### 74. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L5252` → after: `L5252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R5252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L5252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L5252) · [Before (L5252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L5252)

```diff
-           this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.jR(this.tokenizer.positio … [truncated]
+           this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.oV(this.tokenizer.positio … [truncated]
```

#### 75. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L5271` → after: `L5271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R5271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L5271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L5271) · [Before (L5271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L5271)

```diff
-             start: this.jR(jU)
+             start: this.oV(Pe)
```

#### 76. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L5544` → after: `L5544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R5544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L5544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L5544) · [Before (L5544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L5544)

```diff
-                 if (!qU[eU] && /^[A-Z]/.test(eU)) throw new Error(`Unknown event ${eU} in ${jU.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
+                 if (!Qe[Ne] && /^[A-Z]/.test(Ne)) throw new Error(`Unknown event ${Ne} in ${Pe.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
```

#### 77. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L5547` → after: `L5547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R5547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L5547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L5547) · [Before (L5547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L5547)

```diff
-                     for (let nU in jU[eU]) UU(jU, "*" === nU ? eU : eU + "-" + nU.toLowerCase(), jU[eU][nU]);
+                     for (let Me in Pe[Ne]) ee(Pe, "*" === Me ? Ne : Ne + "-" + Me.toLowerCase(), Pe[Ne][Me]);
```

#### 78. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L5939` → after: `L5939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R5939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L5939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L5939) · [Before (L5939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L5939)

```diff
-       }, fU.stringify = OU, fU.parse = lU, fU.fromJSON = pU, fU.list = JU, fU.comment = UU => new wU(UU), fU.atRule = UU => new qU(UU), fU.decl = UU => new jU(UU), fU.rule = UU => new WU(UU), fU.root = UU => new aU(UU), fU.document = UU => new KU(UU), fU.CssSyntaxError = UU, fU.D … [truncated]
+       }, Xe.stringify = ye, Xe.parse = Le, Xe.fromJSON = Ye, Xe.list = me, Xe.comment = ee => new se(ee), Xe.atRule = ee => new Qe(ee), Xe.decl = ee => new Pe(ee), Xe.rule = ee => new he(ee), Xe.root = ee => new ue(ee), Xe.document = ee => new te(ee), Xe.CssSyntaxError = ee, Xe.D … [truncated]
```

#### 79. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L5941` → after: `L5941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R5941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L5941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L5941) · [Before (L5941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L5941)

```diff
-     MF.stringify, MF.fromJSON, MF.plugin, MF.parse, MF.list, MF.document, MF.comment, MF.atRule, MF.rule, MF.decl, MF.root, MF.CssSyntaxError, MF.Declaration, MF.inU, MF.Processor, MF.Document, MF.Comment, MF.Warning, MF.AtRule, MF.Result, MF.Input, MF.Rule, MF.Root, MF.Node;
+     Cq.stringify, Cq.fromJSON, Cq.plugin, Cq.parse, Cq.list, Cq.document, Cq.comment, Cq.atRule, Cq.rule, Cq.decl, Cq.root, Cq.CssSyntaxError, Cq.Declaration, Cq.Mqe, Cq.Processor, Cq.Document, Cq.Comment, Cq.Warning, Cq.AtRule, Cq.Result, Cq.Input, Cq.Rule, Cq.Root, Cq.Node;
```

#### 80. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L5950` → after: `L5950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R5950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L5950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L5950) · [Before (L5950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L5950)

```diff
-         jU.push(`${FU}: ${nU};`)
+         Pe.push(`${qe}: ${Me};`)
```

#### 81. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L5956` → after: `L5956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R5956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L5956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L5956) · [Before (L5956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L5956)

```diff
-       UO = UU => dF.test(UU) ? UU : UU.replace(PF, ((UU, jU) => jU ? jU.toUpperCase() : "")),
+       cq = ee => Oq.test(ee) ? ee : ee.replace(iq, ((ee, Pe) => Pe ? Pe.toUpperCase() : "")),
```

#### 82. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L6016` → after: `L6016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R6016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L6016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L6016) · [Before (L6016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L6016)

```diff
-         if ((jU === xF.Element || jU === xF.DocumentType) && this.childNodes.some((UU => UU.RRNodeType === jU))) throw new Error(`RRDomException: Failed to execute 'appendChild' on 'RRNode': Only one ${jU===xF.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
+         if ((Pe === fq.Element || Pe === fq.DocumentType) && this.childNodes.some((ee => ee.RRNodeType === Pe))) throw new Error(`RRDomException: Failed to execute 'appendChild' on 'RRNode': Only one ${Pe===fq.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
```

#### 83. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L6022` → after: `L6022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R6022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L6022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L6022) · [Before (L6022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L6022)

```diff
-         if ((eU === xF.Element || eU === xF.DocumentType) && this.childNodes.some((UU => UU.RRNodeType === eU))) throw new Error(`RRDomException: Failed to execute 'insertBefore' on 'RRNode': Only one ${eU===xF.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
+         if ((Ne === fq.Element || Ne === fq.DocumentType) && this.childNodes.some((ee => ee.RRNodeType === Ne))) throw new Error(`RRDomException: Failed to execute 'insertBefore' on 'RRNode': Only one ${Ne===fq.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
```

#### 84. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L6115` → after: `L6115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R6115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L6115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L6115) · [Before (L6115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L6115)

```diff
-           nU ? UU[OU] = nU : delete UU[OU], "important" === FU && (UU[OU] += " !important"), this.attributes.style = vF(UU)
+           Me ? ee[ye] = Me : delete ee[ye], "important" === qe && (ee[ye] += " !important"), this.attributes.style = Iq(ee)
```

#### 85. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L6153-L6154` → after: `L6153-L6154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R6153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L6153-L6154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L6153-L6154) · [Before (L6153-L6154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L6153-L6154)

```diff
-         for (const jU in this.attributes) UU += `${jU}="${this.attributes[jU]}" `;
-         return `${this.tagName} ${UU}`
+         for (const Pe in this.attributes) ee += `${Pe}="${this.attributes[Pe]}" `;
+         return `${this.tagName} ${ee}`
```

#### 86. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L6261` → after: `L6261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R6261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L6261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L6261) · [Before (L6261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L6261)

```diff
-       return jU === eU || (jU.parentNode && jU.parentNode.removeChild(jU), jU.previousSibling = eU.previousSibling, eU.previousSibling = jU, jU.nextSibling = eU, jU.previousSibling ? jU.previousSibling.nextSibling = jU : UU.firstChild = jU, jU.parentElement = UU, jU.parentNode =  … [truncated]
+       return Pe === Ne || (Pe.parentNode && Pe.parentNode.removeChild(Pe), Pe.previousSibling = Ne.previousSibling, Ne.previousSibling = Pe, Pe.nextSibling = Ne, Pe.previousSibling ? Pe.previousSibling.nextSibling = Pe : ee.firstChild = Pe, Pe.parentElement = ee, Pe.parentNode =  … [truncated]
```

#### 87. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L6504` → after: `L6504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R6504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L6504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L6504) · [Before (L6504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L6504)

```diff
-         for (jU && (FU = eU.mirror.sG(nU.getId(jU))); qU <= uU; ++qU) {
+         for (Pe && (qe = Ne.mirror.WU(Me.getId(Pe))); Qe <= xe; ++Qe) {
```

#### 88. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L6530` → after: `L6530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R6530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L6530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L6530) · [Before (L6530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L6530)

```diff
-       if (nU > -1 && (OU = jU.sG(nU)), null !== OU && LO(OU, UU)) return OU;
+       if (Me > -1 && (ye = Pe.WU(Me)), null !== ye && Vy(ye, ee)) return ye;
```

#### 89. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L6751` → after: `L6751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R6751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L6751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L6751) · [Before (L6751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L6751)

```diff
-         const eU = this.sG(UU);
+         const Ne = this.WU(ee);
```

#### 90. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L6850` → after: `L6850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R6850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L6850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L6850) · [Before (L6850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L6850)

```diff
-       const nU = `${UU}.${String(eU)}`;
+       const Me = `${ee}.${String(Ne)}`;
```

#### 91. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L6945` → after: `L6945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R6945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L6945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L6945) · [Before (L6945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L6945)

```diff
-       sG: () => (console.error(ep), null),
+       WU: () => (console.error(by), null),
```

#### 92. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L6974` → after: `L6974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R6974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L6974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L6974) · [Before (L6974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L6974)

```diff
-       return FU.Object.defineProperty(UU, jU, nU ? eU : {
+       return qe.Object.defineProperty(ee, Pe, Me ? Ne : {
```

#### 93. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L7002` → after: `L7002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R7002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L7002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L7002) · [Before (L7002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L7002)

```diff
-       return UU.nodeType === UU.ELEMENT_NODE ? UU : Up.parentElement(UU)
+       return ee.nodeType === ee.ELEMENT_NODE ? ee : cy.parentElement(ee)
```

#### 94. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L7119` → after: `L7119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R7119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L7119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L7119) · [Before (L7119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L7119)

```diff
-       return eU ? 1 === jU.length ? eU : Lp(eU.cssRules, jU.slice(1)) : null
+       return Ne ? 1 === Pe.length ? Ne : dY(Ne.cssRules, Pe.slice(1)) : null
```

#### 95. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L7201` → after: `L7201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R7201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L7201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L7201) · [Before (L7201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L7201)

```diff
-     const ip = (UU, jU) => `${UU}@${jU}`;
+     const UY = (ee, Pe) => `${ee}@${Pe}`;
```

#### 96. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L7385` → after: `L7385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R7385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L7385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L7385) · [Before (L7385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L7385)

```diff
-                     jU !== nU.style.getPropertyValue(UU) || FU !== nU.style.getPropertyPriority(UU) ? pU.styleDiff[UU] = "" === FU ? jU : [jU, FU] : pU._unchangedStyles[UU] = [jU, FU]
+                     Pe !== Me.style.getPropertyValue(ee) || qe !== Me.style.getPropertyPriority(ee) ? Ye.styleDiff[ee] = "" === qe ? Pe : [Pe, qe] : Ye._unchangedStyles[ee] = [Pe, qe]
```

#### 97. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L7799` → after: `L7799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R7799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L7799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L7799) · [Before (L7799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L7799)

```diff
-             "radio" === WU && aU && JU && eU.querySelectorAll(`input[type="radio"][name="${aU}"]`).forEach((UU => {
+             "radio" === he && ue && me && Ne.querySelectorAll(`input[type="radio"][name="${ue}"]`).forEach((ee => {
```

#### 98. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L7915` → after: `L7915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R7915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L7915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L7915) · [Before (L7915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L7915)

```diff
-           const nU = `${UU} { ${jU} }`;
+           const Me = `${ee} { ${Pe} }`;
```

#### 99. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L8078` → after: `L8078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R8078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L8078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L8078) · [Before (L8078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L8078)

```diff
-             fontSource: "string" === typeof jU ? jU : JSON.stringify(Array.from(new Uint8Array(jU)))
+             fontSource: "string" === typeof Pe ? Pe : JSON.stringify(Array.from(new Uint8Array(Pe)))
```

#### 100. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L8126` → after: `L8126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R8126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L8126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L8126) · [Before (L8126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L8126)

```diff
-               pA: KU
+               FR: te
```

#### 101. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L8146` → after: `L8146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R8146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L8146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L8146) · [Before (L8146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L8146)

```diff
-                 console.warn(`Custom element callback failed for ${jU}`)
+                 console.warn(`Custom element callback failed for ${Pe}`)
```

#### 102. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L8302` → after: `L8302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R8302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L8302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L8302) · [Before (L8302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L8302)

```diff
-                 return jU.data.pA.forEach((jU => {
+                 return Pe.data.FR.forEach((Pe => {
```

#### 103. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L8870` → after: `L8870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R8870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L8870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L8870) · [Before (L8870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L8870)

```diff
-         } : void 0 !== AU ? AU : {
+         } : void 0 !== Re ? Re : {
```

#### 104. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L9567` → after: `L9567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R9567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L9567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L9567) · [Before (L9567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L9567)

```diff
-                     RU = null != aU ? aU : KU,
+                     Se = null != ue ? ue : te,
```

#### 105. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L9578` → after: `L9578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R9578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L9578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L9578) · [Before (L9578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L9578)

```diff
-                       oU = null != aU ? aU : KU;
+                       ke = null != ue ? ue : te;
```

#### 106. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L9632` → after: `L9632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R9632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L9632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L9632) · [Before (L9632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L9632)

```diff
-               var OU = "object" == typeof nU ? nU : {
+               var ye = "object" == typeof Me ? Me : {
```

#### 107. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L10059` → after: `L10059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R10059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L10059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L10059) · [Before (L10059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L10059)

```diff
-           this.warn(`Failed to replay media interactions: ${TU.message||TU}`)
+           this.warn(`Failed to replay media interactions: ${le.message||le}`)
```

#### 108. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L10559` → after: `L10559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R10559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L10559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L10559) · [Before (L10559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L10559)

```diff
-         const nU = (FU = this.config.blockClass, [`.${FU} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
+         const Me = (qe = this.config.blockClass, [`.${qe} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
```

#### 109. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L10699` → after: `L10699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R10699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L10699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L10699) · [Before (L10699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L10699)

```diff
-               this.warn(`Exception in mutation ${pU.message||pU}`, OU)
+               this.warn(`Exception in mutation ${Ye.message||Ye}`, ye)
```

#### 110. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L10729` → after: `L10729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R10729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L10729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L10729) · [Before (L10729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L10729)

```diff
-               eU = this.mirror.sG(OU.id);
+               Ne = this.mirror.WU(ye.id);
```

#### 111. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L10770` → after: `L10770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R10770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L10770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L10770) · [Before (L10770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L10770)

```diff
-               const UU = this.virtualDom.mirror.sG(OU.id);
+               const ee = this.virtualDom.mirror.WU(ye.id);
```

#### 112. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L10786` → after: `L10786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R10786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L10786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L10786) · [Before (L10786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L10786)

```diff
-               const UU = this.virtualDom.mirror.sG(OU.id);
+               const ee = this.virtualDom.mirror.WU(ye.id);
```

#### 113. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L10794` → after: `L10794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R10794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L10794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L10794) · [Before (L10794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L10794)

```diff
-             const jU = this.usingVirtualDom ? this.virtualDom.mirror.sG(OU.id) : this.mirror.sG(OU.id);
+             const Pe = this.usingVirtualDom ? this.virtualDom.mirror.WU(ye.id) : this.mirror.WU(ye.id);
```

#### 114. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L10809` → after: `L10809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R10809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L10809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L10809) · [Before (L10809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L10809)

```diff
-             this.usingVirtualDom ? OU.styleId ? this.constructedStyleMutations.push(OU) : OU.id && (null == (nU = this.virtualDom.mirror.sG(OU.id)) || nU.rules.push(OU)) : this.applyStyleSheetMutation(OU);
+             this.usingVirtualDom ? ye.styleId ? this.constructedStyleMutations.push(ye) : ye.id && (null == (Me = this.virtualDom.mirror.WU(ye.id)) || Me.rules.push(ye)) : this.applyStyleSheetMutation(ye);
```

#### 115. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L10814` → after: `L10814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R10814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L10814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L10814) · [Before (L10814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L10814)

```diff
-               const jU = this.virtualDom.mirror.sG(OU.id);
+               const Pe = this.virtualDom.mirror.WU(ye.id);
```

#### 116. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L10821` → after: `L10821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R10821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L10821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L10821) · [Before (L10821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L10821)

```diff
-               const jU = this.mirror.sG(OU.id);
+               const Pe = this.mirror.WU(ye.id);
```

#### 117. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L10862` → after: `L10862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R10862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L10862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L10862) · [Before (L10862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L10862)

```diff
-         UU.removes = UU.removes.filter((jU => !!eU.sG(jU.id) || (this.warnNodeNotFound(UU, jU.id), !1))), UU.removes.forEach((jU => {
+         ee.removes = ee.removes.filter((Pe => !!Ne.WU(Pe.id) || (this.warnNodeNotFound(ee, Pe.id), !1))), ee.removes.forEach((Pe => {
```

#### 118. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L10864` → after: `L10864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R10864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L10864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L10864) · [Before (L10864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L10864)

```diff
-           const FU = eU.sG(jU.id);
+           const qe = Ne.WU(Pe.id);
```

#### 119. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L10866` → after: `L10866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R10866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L10866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L10866) · [Before (L10866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L10866)

```diff
-           let OU = eU.sG(jU.parentId);
+           let ye = Ne.WU(Pe.parentId);
```

#### 120. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L10882` → after: `L10882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R10882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L10882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L10882) · [Before (L10882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L10882)

```diff
-             let pU = eU.sG(UU.parentId);
+             let Ye = Ne.WU(ee.parentId);
```

#### 121. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L10889` → after: `L10889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R10889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L10889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L10889) · [Before (L10889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L10889)

```diff
-             if (UU.previousId && (KU = eU.sG(UU.previousId)), UU.nextId && (TU = eU.sG(UU.nextId)), (UU => {
+             if (ee.previousId && (te = Ne.WU(ee.previousId)), ee.nextId && (le = Ne.WU(ee.nextId)), (ee => {
```

#### 122. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L10891` → after: `L10891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R10891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L10891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L10891) · [Before (L10891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L10891)

```diff
-                 return UU.nextId && (jU = eU.sG(UU.nextId)), null !== UU.nextId && void 0 !== UU.nextId && -1 !== UU.nextId && !jU
+                 return ee.nextId && (Pe = Ne.WU(ee.nextId)), null !== ee.nextId && void 0 !== ee.nextId && -1 !== ee.nextId && !Pe
```

#### 123. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L10893-L10894` → after: `L10893-L10894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R10893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L10893-L10894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L10893-L10894) · [Before (L10893-L10894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L10893-L10894)

```diff
-             if (UU.node.rootId && !eU.sG(UU.node.rootId)) return;
-             const wU = UU.node.rootId ? eU.sG(UU.node.rootId) : this.usingVirtualDom ? this.virtualDom : this.iframe.contentDocument;
+             if (ee.node.rootId && !Ne.WU(ee.node.rootId)) return;
+             const se = ee.node.rootId ? Ne.WU(ee.node.rootId) : this.usingVirtualDom ? this.virtualDom : this.iframe.contentDocument;
```

#### 124. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L10945` → after: `L10945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R10945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L10945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L10945) · [Before (L10945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L10945)

```diff
-             eU.sG(jU.value.parentId) ? fp(jU, (UU => {
+             Ne.WU(Pe.value.parentId) ? mY(Pe, (ee => {
```

#### 125. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L10952` → after: `L10952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R10952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L10952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L10952) · [Before (L10952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L10952)

```diff
-           const FU = eU.sG(jU.id);
+           const qe = Ne.WU(Pe.id);
```

#### 126. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L10964` → after: `L10964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R10964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L10964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L10964) · [Before (L10964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L10964)

```diff
-           const FU = eU.sG(jU.id);
+           const qe = Ne.WU(Pe.id);
```

#### 127. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L11024` → after: `L11024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R11024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L11024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L11024) · [Before (L11024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L11024)

```diff
-         const FU = this.mirror.sG(UU.id);
+         const qe = this.mirror.WU(ee.id);
```

#### 128. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L11046` → after: `L11046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R11046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L11046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L11046) · [Before (L11046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L11046)

```diff
-         const jU = this.mirror.sG(UU.id);
+         const Pe = this.mirror.WU(ee.id);
```

#### 129. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L11055` → after: `L11055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R11055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L11055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L11055) · [Before (L11055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L11055)

```diff
-             eU = UU.pA.map((UU => {
+             Ne = ee.FR.map((ee => {
```

#### 130. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L11062-L11063` → after: `L11062-L11063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R11062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L11062-L11063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L11062-L11063) · [Before (L11062-L11063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L11062-L11063)

```diff
-               const pU = this.mirror.sG(eU),
-                 KU = this.mirror.sG(FU);
+               const Ye = this.mirror.WU(Ne),
+                 te = this.mirror.WU(qe);
```

#### 131. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L11083` → after: `L11083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R11083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L11083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L11083) · [Before (L11083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L11083)

```diff
-         UU.styleId ? eU = this.styleMirror.getStyle(UU.styleId) : UU.id && (eU = (null == (jU = this.mirror.sG(UU.id)) ? void 0 : jU.sheet) || null), eU && (UU.source === rp.StyleSheetRule ? this.applyStyleSheetRule(UU, eU) : UU.source === rp.StyleDeclaration && this.applyStyleDe … [truncated]
+         ee.styleId ? Ne = this.styleMirror.getStyle(ee.styleId) : ee.id && (Ne = (null == (Pe = this.mirror.WU(ee.id)) ? void 0 : Pe.sheet) || null), Ne && (ee.source === kY.StyleSheetRule ? this.applyStyleSheetRule(ee, Ne) : ee.source === kY.StyleDeclaration && this.applyStyleDe … [truncated]
```

#### 132. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L11136` → after: `L11136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R11136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L11136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L11136) · [Before (L11136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L11136)

```diff
-         const eU = this.mirror.sG(UU.id);
+         const Ne = this.mirror.WU(ee.id);
```

#### 133. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L11152` → after: `L11152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R11152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L11152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L11152) · [Before (L11152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L11152)

```diff
-           Rp(UU) ? UU.shadowRoot.adoptedStyleSheets = eU : "#document" === UU.nodeName && (UU.adoptedStyleSheets = eU), eU.length !== jU.length && nU < 10 && (setTimeout((() => FU(UU, jU)), 0 + 100 * nU), nU++)
+           XY(ee) ? ee.shadowRoot.adoptedStyleSheets = Ne : "#document" === ee.nodeName && (ee.adoptedStyleSheets = Ne), Ne.length !== Pe.length && Me < 10 && (setTimeout((() => qe(ee, Pe)), 0 + 100 * Me), Me++)
```

#### 134. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L11177` → after: `L11177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R11177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L11177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L11177) · [Before (L11177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L11177)

```diff
-         const OU = this.mirror.sG(eU);
+         const ye = this.mirror.WU(Ne);
```

#### 135. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L11182` → after: `L11182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R11182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L11182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L11182) · [Before (L11182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L11182)

```diff
-         this.mouse.style.left = `${KU}px`, this.mouse.style.top = `${TU}px`, nU || this.drawMouseTail({
+         this.mouse.style.left = `${te}px`, this.mouse.style.top = `${le}px`, Me || this.drawMouseTail({
```

#### 136. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L11194` → after: `L11194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R11194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L11194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L11194) · [Before (L11194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L11194)

```diff
-         } = !0 === this.config.mouseTail ? wT : Object.assign({}, wT, this.config.mouseTail), OU = () => {
+         } = !0 === this.config.mouseTail ? Yl : Object.assign({}, Yl, this.config.mouseTail), ye = () => {
```

#### 137. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L11222` → after: `L11222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R11222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L11222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L11222) · [Before (L11222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L11222)

```diff
-         this.warn(`Node with id '${jU}' not found. `, UU)
+         this.warn(`Node with id '${Pe}' not found. `, ee)
```

#### 138. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L11228` → after: `L11228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R11228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L11228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/344.js#L11228) · [Before (L11228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/344.js#L11228)

```diff
-         this.debug(`Node with id '${jU}' not found. `, UU)
+         this.debug(`Node with id '${Pe}' not found. `, ee)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/345.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/345.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89)

#### 1. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L5` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/345.js#L4) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/345.js#L5)

```diff
-   44083: (UU, jU, eU) => {
+   43598: (ee, Pe, Ne) => {
```

#### 2. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L7-L24` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/345.js#L6) · [Before (L7-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/345.js#L7-L24)

```diff
-       FirebaseError: () => nU.b,
-       SDK_VERSION: () => nU.e,
-       _DEFAULT_ENTRY_NAME: () => nU.g,
-       Py: () => nU.i,
-       _addOrOverwriteComponent: () => nU.l,
-       _apps: () => nU.o,
-       _clearComponents: () => nU.p,
-       _components: () => nU.s,
-       _getProvider: () => nU.u,
-       _registerComponent: () => nU.x,
-       _removeServiceInstance: () => nU.B,
-       deleteApp: () => nU.F,
-       getApp: () => nU.J,
-       getApps: () => nU.I,
-       initializeApp: () => nU.M,
-       onLog: () => nU.N,
- ... (2 more removed lines; see GitHub link above)
+       default: () => LP
```

#### 3. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L26-L27` → after: `L8-L889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L8-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/345.js#L8-L889) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/345.js#L26-L27)

```diff
-     var nU = eU(44086);
-     (0, nU.R)("firebase", "9.23.0", "app")
+     Ne(7968), Ne(9676), Ne(9653);
+     var Me = Ne(64),
+       qe = Ne(1535),
+       ye = Ne(7868),
+       Ye = Ne(1874),
+       te = Ne(1982),
+       le = Ne(2028),
+       se = Ne(1974),
+       Qe = Ne(2058),
+       xe = Ne(9672),
+       Re = Ne(7958),
+       Le = Ne(9692),
+       me = Ne(1623),
+       he = Ne(1838),
+       ue = Ne(1458),
+       He = Ne(1373),
+ ... (866 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/346.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/346.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a)

#### 1. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/346.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/346.js#L1)

```diff
- /*! For license information please see a7xjci.346.51c3b605.chunk.js.LICENSE.txt */
+ /*! For license information please see wnn0nb.346.4a204902.chunk.js.LICENSE.txt */
```

#### 2. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L5-L30` → after: `L5-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L5-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/346.js#L5-L24) · [Before (L5-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/346.js#L5-L30)

```diff
-   44098: (UU, jU, eU) => {
-     eU.d(jU, {
-       $: () => tU,
-       C: () => uU,
-       E: () => qU,
-       I: () => AU,
-       M: () => iU,
-       P: () => JU,
-       S: () => aU,
-       W: () => cU,
-       Z: () => fU,
-       c: () => lU,
-       db: () => WU,
-       fb: () => zU,
-       g: () => LU,
-       ib: () => EU,
- ... (10 more removed lines; see GitHub link above)
+   43615: (ee, Pe, Ne) => {
+     Ne.r(Pe), Ne.d(Pe, {
+       FirebaseError: () => Me.b,
+       SDK_VERSION: () => Me.e,
+       _DEFAULT_ENTRY_NAME: () => Me.i,
+       eT: () => Me.k,
+       _addOrOverwriteComponent: () => Me.l,
+       _apps: () => Me.p,
+       _clearComponents: () => Me.q,
+       _components: () => Me.t,
+       _getProvider: () => Me.u,
+       _registerComponent: () => Me.v,
+       _removeServiceInstance: () => Me.w,
+       deleteApp: () => Me.x,
+       getApp: () => Me.A,
+       getApps: () => Me.z,
+ ... (4 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L32-L1233` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/346.js#L26-L27) · [Before (L32-L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/346.js#L32-L1233)

```diff
-     const nU = function(UU) {
-         const jU = [];
-         let eU = 0;
-         for (let nU = 0; nU < UU.length; nU++) {
-           let FU = UU.charCodeAt(nU);
-           FU < 128 ? jU[eU++] = FU : FU < 2048 ? (jU[eU++] = FU >> 6 | 192, jU[eU++] = 63 & FU | 128) : 55296 === (64512 & FU) && nU + 1 < UU.length && 56320 === (64512 & UU.charCodeAt(nU + 1)) ? (FU = 65536 + ((1023 & FU) << 10) + (1023 & UU.charCodeAt(++nU)), jU[eU++] = FU >> 1 … [truncated]
-         }
-         return jU
-       },
-       FU = {
-         byteToCharMap_: null,
-         charToByteMap_: null,
-         byteToCharMapWebSafe_: null,
-         charToByteMapWebSafe_: null,
-         ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
-         get ENCODED_VALS() {
- ... (1186 more removed lines; see GitHub link above)
+     var Me = Ne(43619);
+     (0, Me.F)("firebase", "9.23.0", "app")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/347.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/347.js` (60 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373)

#### 1. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/347.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/347.js#L1)

```diff
- /*! For license information please see a7xjci.347.c5458244.chunk.js.LICENSE.txt */
+ /*! For license information please see wnn0nb.347.e5a19aa7.chunk.js.LICENSE.txt */
```

#### 2. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L5-L18` → after: `L5-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L5-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/347.js#L5-L30) · [Before (L5-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/347.js#L5-L18)

```diff
-   44109: (UU, jU, eU) => {
-     eU.r(jU), eU.d(jU, {
-       getAnalytics: () => sj,
-       getGoogleAnalyticsClientId: () => vj,
-       initializeAnalytics: () => bj,
-       isSupported: () => Mj,
-       logEvent: () => ee,
-       setAnalyticsCollectionEnabled: () => Ue,
-       setConsent: () => ne,
-       setCurrentScreen: () => xj,
-       setDefaultEventParameters: () => je,
-       setUserId: () => Pj,
-       setUserProperties: () => dj,
-       settings: () => mj
+   43632: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       B: () => Re,
+       D: () => oe,
+       G: () => me,
+       I: () => ue,
+       L: () => Ke,
+       M: () => Xe,
+       Q: () => de,
+       T: () => he,
+       U: () => He,
+       Y: () => De,
+       ab: () => ke,
+       bb: () => Ve,
+       c: () => Le,
+       e: () => Ze,
+ ... (10 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L20-L23` → after: `L32-L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L32-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/347.js#L32-L438) · [Before (L20-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/347.js#L20-L23)

```diff
-     var nU = eU(44086),
-       FU = eU(44102),
-       OU = eU(44098),
-       pU = eU(44095);
+     const Me = function(ee) {
+         const Pe = [];
+         let Ne = 0;
+         for (let Me = 0; Me < ee.length; Me++) {
+           let qe = ee.charCodeAt(Me);
+           qe < 128 ? Pe[Ne++] = qe : qe < 2048 ? (Pe[Ne++] = qe >> 6 | 192, Pe[Ne++] = 63 & qe | 128) : 55296 === (64512 & qe) && Me + 1 < ee.length && 56320 === (64512 & ee.charCodeAt(Me + 1)) ? (qe = 65536 + ((1023 & qe) << 10) + (1023 & ee.charCodeAt(++Me)), Pe[Ne++] = qe >> 1 … [truncated]
+         }
+         return Pe
+       },
+       qe = {
+         byteToCharMap_: null,
+         charToByteMap_: null,
+         byteToCharMapWebSafe_: null,
+         charToByteMapWebSafe_: null,
+         ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
+         get ENCODED_VALS() {
+ ... (391 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L124-L129` → after: `L539-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L539-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/347.js#L539-L583) · [Before (L124-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/347.js#L124-L129)

```diff
-     const LU = "@firebase/installations",
-       SU = "0.6.4",
-       cU = 1e4,
-       NU = `w:${SU}`,
-       XU = "FIS_v2",
-       oU = 36e5,
+     class Se {
+       constructor(ee) {
+         this.container = ee
+       }
+       getPlatformInfoString() {
+         return this.container.getProviders().map((ee => {
+           if (function(ee) {
+               const Pe = ee.getComponent();
+               return "VERSION" === (null === Pe || void 0 === Pe ? void 0 : Pe.type)
+             }(ee)) {
+             const Pe = ee.getImmediate();
+             return `${Pe.library}/${Pe.version}`
+           }
+           return null
+         })).filter((ee => ee)).join(" ")
+       }
+ ... (29 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L131-L136` → after: `L585-L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L585-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/347.js#L585-L610) · [Before (L131-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/347.js#L131-L136)

```diff
-         "missing-app-config-values": 'Missing App configuration value: "{$valueName}"',
-         "not-registered": "Firebase Installation is not registered.",
-         "installation-not-found": "Firebase Installation not found.",
-         "request-failed": '{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',
-         "app-offline": "Could not process request. Application offline.",
-         "delete-pending-registration": "Can't delete installation while there is a pending registration request."
+         [Ze]: "fire-core",
+         [ze]: "fire-core-compat",
+         [ke]: "fire-analytics",
+         [We]: "fire-analytics-compat",
+         [Je]: "fire-app-check",
+         [De]: "fire-app-check-compat",
+         [ve]: "fire-auth",
+         [pe]: "fire-auth-compat",
+         [Ae]: "fire-rtdb",
+         [ne]: "fire-rtdb-compat",
+         [Ue]: "fire-fn",
+         [we]: "fire-fn-compat",
+         [Ee]: "fire-iid",
+         [Te]: "fire-iid-compat",
+         [oe]: "fire-fcm",
+         [ge]: "fire-fcm-compat",
+ ... (10 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L138` → after: `L612-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L612-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/347.js#L612-L613) · [Before (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/347.js#L138)

```diff
-       BU = new OU.g("installations", "Installations", EU);
+       eP = new Map,
+       PP = new Map;
```

#### 7. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L140-L141` → after: `L615-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L615-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/347.js#L615-L620) · [Before (L140-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/347.js#L140-L141)

```diff
-     function ZU(UU) {
-       return UU instanceof OU.j && UU.code.includes("request-failed")
+     function NP(ee, Pe) {
+       try {
+         ee.container.J3(Pe)
+       } catch (Ne) {
+         Ke.debug(`Component ${Pe.name} failed to register with FirebaseApp ${ee.name}`, Ne)
+       }
```

#### 8. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L144-L148` → after: `L623-L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L623-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/347.js#L623-L624) · [Before (L144-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/347.js#L144-L148)

```diff
-     function rU(UU) {
-       let {
-         projectId: jU
-       } = UU;
-       return `https://firebaseinstallations.googleapis.com/v1/projects/${jU}/installations`
+     function MP(ee, Pe) {
+       ee.container.addOrOverwriteComponent(Pe)
```

#### 9. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L152-L167` → after: `L628-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L628-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/347.js#L628-L632) · [Before (L152-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/347.js#L152-L167)

```diff
-       return {
-         token: UU.token,
-         requestStatus: 2,
-         expiresIn: (jU = UU.expiresIn, Number(jU.replace("s", "000"))),
-         creationTime: Date.now()
-       };
-       var jU
-     }
-     async function IU(UU, jU) {
-       const eU = (await jU.json()).error;
-       return BU.create("request-failed", {
-         requestName: UU,
-         serverCode: eU.code,
-         serverMessage: eU.message,
-         serverStatus: eU.status
-       })
+       const Pe = ee.name;
+       if (PP.has(Pe)) return Ke.debug(`There were multiple attempts to register component ${Pe}.`), !1;
+       PP.set(Pe, ee);
+       for (const Ne of eP.values()) NP(Ne, ee);
+       return !0
```

#### 10. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L170-L178` → after: `L635-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L635-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/347.js#L635-L639) · [Before (L170-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/347.js#L170-L178)

```diff
-     function GU(UU) {
-       let {
-         apiKey: jU
-       } = UU;
-       return new Headers({
-         "Content-Type": "application/json",
-         Accept: "application/json",
-         "x-goog-api-key": jU
-       })
+     function yP(ee, Pe) {
+       const Ne = ee.container.getProvider("heartbeat").getImmediate({
+         optional: !0
+       });
+       return Ne && Ne.triggerHeartbeat(), ee.container.getProvider(Pe)
```

#### 11. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L182-L188` → after: `L643-L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L643-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/347.js#L643-L644) · [Before (L182-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/347.js#L182-L188)

```diff
-       let {
-         refreshToken: eU
-       } = jU;
-       const nU = GU(UU);
-       return nU.append("Authorization", function(UU) {
-         return `${XU} ${UU}`
-       }(eU)), nU
+       let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ae;
+       yP(ee, Pe).clearInstance(Ne)
```

#### 12. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L190-L192` → after: `L646-L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L646-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/347.js#L646-L648) · [Before (L190-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/347.js#L190-L192)

```diff
-     async function VU(UU) {
-       const jU = await UU();
-       return jU.status >= 500 && jU.status < 600 ? UU() : jU
+ 
+     function tP() {
+       PP.clear()
```

#### 13. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L196-L198` → after: `L701-L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L701-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/347.js#L701-L727) · [Before (L196-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/347.js#L196-L198)

```diff
-       return new Promise((jU => {
-         setTimeout(jU, UU)
-       }))
+       let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+         Ne = ee;
+       if ("object" !== typeof Pe) {
+         Pe = {
+           name: Pe
+         }
+       }
+       const qe = Object.assign({
+           name: ae,
+           automaticDataCollectionEnabled: !1
+         }, Pe),
+         Ye = qe.name;
+       if ("string" !== typeof Ye || !Ye) throw sP.create("bad-app-name", {
+         appName: String(Ye)
+       });
+       if (Ne || (Ne = (0, ye.u)()), !Ne) throw sP.create("no-options");
+ ... (11 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L203-L214` → after: `L731-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L731-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/347.js#L731-L737) · [Before (L203-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/347.js#L203-L214)

```diff
-       try {
-         const UU = new Uint8Array(17);
-         (self.crypto || self.msCrypto).getRandomValues(UU), UU[0] = 112 + UU[0] % 16;
-         const jU = function(UU) {
-           const jU = (eU = UU, btoa(String.fromCharCode(...eU)).replace(/\+/g, "-").replace(/\//g, "_"));
-           var eU;
-           return jU.substr(0, 22)
-         }(UU);
-         return iU.test(jU) ? jU : ""
-       } catch (UU) {
-         return ""
-       }
+       let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ae;
+       const Pe = eP.get(ee);
+       if (!Pe && ee === ae && (0, ye.u)()) return RP();
+       if (!Pe) throw sP.create("no-app", {
+         appName: ee
+       });
+       return Pe
```

#### 15. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L217-L218` → after: `L740-L741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L740-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/347.js#L740-L741) · [Before (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/347.js#L217-L218)

```diff
-     function QU(UU) {
-       return `${UU.appName}!${UU.appId}`
+     function mP() {
+       return Array.from(eP.values())
```

#### 16. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L220-L232` → after: `L743-L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L743-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/347.js#L743-L745) · [Before (L220-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/347.js#L220-L232)

```diff
-     const CU = new Map;
- 
-     function mU(UU, jU) {
-       const eU = QU(UU);
-       kU(eU, jU),
-         function(UU, jU) {
-           const eU = bU();
-           eU && eU.postMessage({
-             key: UU,
-             fid: jU
-           });
-           MU()
-         }(eU, jU)
+     async function hP(ee) {
+       const Pe = ee.name;
+       eP.has(Pe) && (eP.delete(Pe), await Promise.all(ee.container.getProviders().map((ee => ee.delete()))), ee.isDeleted = !0)
```

#### 17. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L235-L238` → after: `L748-L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L748-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/347.js#L748-L761) · [Before (L235-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/347.js#L235-L238)

```diff
-     function kU(UU, jU) {
-       const eU = CU.get(UU);
-       if (eU)
-         for (const nU of eU) nU(jU)
+     function uP(ee, Pe, Ne) {
+       var qe;
+       let ye = null !== (qe = be[ee]) && void 0 !== qe ? qe : ee;
+       Ne && (ye += `-${Ne}`);
+       const Ye = ye.match(/\s|\//),
+         te = Pe.match(/\s|\//);
+       if (Ye || te) {
+         const ee = [`Unable to register library "${ye}" with version "${Pe}":`];
+         return Ye && ee.push(`library name "${ye}" contains illegal characters (whitespace or "/")`), Ye && te && ee.push("and"), te && ee.push(`version name "${Pe}" contains illegal characters (whitespace or "/")`), void Ke.warn(ee.join(" "))
+       }
+       qP(new Me.i(`${ye}-version`, (() => ({
+         library: ye,
+         version: Pe
+       })), "VERSION"))
```

#### 18. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L242-L245` → after: `L764-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L764-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/347.js#L764-L766) · [Before (L242-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/347.js#L242-L245)

```diff
-     function bU() {
-       return !sU && "BroadcastChannel" in self && (sU = new BroadcastChannel("[Firebase] FID Change"), sU.onmessage = UU => {
-         kU(UU.data.key, UU.data.fid)
-       }), sU
+     function HP(ee, Pe) {
+       if (null !== ee && "function" !== typeof ee) throw sP.create("invalid-log-argument");
+       (0, qe.i)(ee, Pe)
```

#### 19. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L248-L249` → after: `L769-L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L769-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/347.js#L769-L770) · [Before (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/347.js#L248-L249)

```diff
-     function MU() {
-       0 === CU.size && sU && (sU.close(), sU = null)
+     function XP(ee) {
+       (0, qe.h)(ee)
```

#### 20. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L251` → after: `L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/347.js#L772) · [Before (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/347.js#L251)

```diff
-     const xU = "firebase-installations-store";
+     const dP = "firebase-heartbeat-store";
```

#### 21. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L265-L267` → after: `L786-L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L786-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/347.js#L786-L788) · [Before (L265-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/347.js#L265-L267)

```diff
-           nU(zU(pU.result), UU.oldVersion, UU.newVersion, zU(pU.transaction))
-         })), eU && pU.addEventListener("blocked", (() => eU())), KU.then((UU => {
-           OU && UU.addEventListener("close", (() => OU())), FU && UU.addEventListener("versionchange", (() => FU()))
+           Me(ue(Ye.result), ee.oldVersion, ee.newVersion, ue(Ye.transaction), ee)
+         })), Ne && Ye.addEventListener("blocked", (ee => Ne(ee.oldVersion, ee.newVersion, ee))), te.then((ee => {
+           ye && ee.addEventListener("close", (() => ye())), qe && ee.addEventListener("versionchange", (ee => qe(ee.oldVersion, ee.newVersion, ee)))
```

#### 22. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L269` → after: `L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/347.js#L790) · [Before (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/347.js#L269)

```diff
-       }("firebase-installations-database", 1, {
+       }("firebase-heartbeat-database", 1, {
```

#### 23. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L273` → after: `L794-L798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L794-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/347.js#L794-L798) · [Before (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/347.js#L273)

```diff
-       })), vU
+       }).catch((ee => {
+         throw sP.create("idb-open", {
+           originalErrorMessage: ee.message
+         })
+       }))), VP
```

#### 24. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L276-L285` → after: `L801-L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L801-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/347.js#L801-L813) · [Before (L276-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/347.js#L276-L285)

```diff
-       const eU = QU(UU),
-         nU = (await PU()).transaction(xU, "readwrite"),
-         FU = nU.objectStore(xU),
-         OU = await FU.get(eU);
-       return await FU.put(jU, eU), await nU.done, OU && OU.fid === jU.fid || mU(UU, jU.fid), jU
-     }
-     async function Uj(UU) {
-       const jU = QU(UU),
-         eU = (await PU()).transaction(xU, "readwrite");
-       await eU.objectStore(xU).delete(jU), await eU.done
+       try {
+         const Ne = (await FP()).transaction(dP, "readwrite"),
+           Me = Ne.objectStore(dP);
+         await Me.put(Pe, ZP(ee)), await Ne.done
+       } catch (Ne) {
+         if (Ne instanceof ye.f) Ke.warn(Ne.message);
+         else {
+           const ee = sP.create("idb-set", {
+             originalErrorMessage: null === Ne || void 0 === Ne ? void 0 : Ne.message
+           });
+           Ke.warn(ee.message)
+         }
+       }
```

#### 25. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L287-L293` → after: `L815-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L815-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/347.js#L815-L817) · [Before (L287-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/347.js#L287-L293)

```diff
-     async function jj(UU, jU) {
-       const eU = QU(UU),
-         nU = (await PU()).transaction(xU, "readwrite"),
-         FU = nU.objectStore(xU),
-         OU = await FU.get(eU),
-         pU = jU(OU);
-       return void 0 === pU ? await FU.delete(eU) : await FU.put(pU, eU), await nU.done, !pU || OU && OU.fid === pU.fid || mU(UU, pU.fid), pU
+ 
+     function ZP(ee) {
+       return `${ee.name}!${ee.options.appId}`
```

#### 26. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L295-L310` → after: `L819-L851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L819-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/347.js#L819-L851) · [Before (L295-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/347.js#L295-L310)

```diff
-     async function ej(UU) {
-       let jU;
-       const eU = await jj(UU.appConfig, (eU => {
-         const nU = function(UU) {
-             const jU = UU || {
-               fid: gU(),
-               registrationStatus: 0
-             };
-             return Oj(jU)
-           }(eU),
-           FU = function(UU, jU) {
-             if (0 === jU.registrationStatus) {
-               if (!navigator.onLine) {
-                 return {
-                   installationEntry: jU,
-                   registrationPromise: Promise.reject(BU.create("app-offline"))
+     class jP {
+       constructor(ee) {
+         this.container = ee, this._heartbeatsCache = null;
+         const Pe = this.container.getProvider("app").getImmediate();
+         this.Kqe = new zP(Pe), this._heartbeatsCachePromise = this.Kqe.read().then((ee => (this._heartbeatsCache = ee, ee)))
+       }
+       async triggerHeartbeat() {
+         const ee = this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),
+           Pe = KP();
+         if (null === this._heartbeatsCache && (this._heartbeatsCache = await this._heartbeatsCachePromise), this._heartbeatsCache.lastSentHeartbeatDate !== Pe && !this._heartbeatsCache.heartbeats.some((ee => ee.date === Pe))) return this._heartbeatsCache.heartbeats.push({
+           date: Pe,
+           agent: ee
+         }), this._heartbeatsCache.heartbeats = this._heartbeatsCache.heartbeats.filter((ee => {
+           const Pe = new Date(ee.date).valueOf();
+           return Date.now() - Pe <= 2592e6
+         })), this.Kqe.overwrite(this._heartbeatsCache)
+ ... (17 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L313-L370` → after: `L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/347.js#L860) · [Before (L313-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/347.js#L313-L370)

```diff
-               const eU = {
-                   fid: jU.fid,
-                   registrationStatus: 1,
-                   registrationTime: Date.now()
-                 },
-                 nU = async function(UU, jU) {
-                   try {
-                     const eU = await async function(UU, jU) {
-                       let {
-                         appConfig: eU,
-                         heartbeatServiceProvider: nU
-                       } = UU, {
-                         fid: FU
-                       } = jU;
-                       const OU = rU(eU),
-                         pU = GU(eU),
- ... (42 more removed lines; see GitHub link above)
+               Me = Me.slice(1)
```

#### 28. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L372-L376` → after: `L862-L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L862-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/347.js#L862-L864) · [Before (L372-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/347.js#L372-L376)

```diff
-             return 1 === jU.registrationStatus ? {
-               installationEntry: jU,
-               registrationPromise: nj(UU)
-             } : {
-               installationEntry: jU
+             return {
+               heartbeatsToSend: Ne,
+               unsentEntries: Me
```

#### 29. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L378-L385` → after: `L866-L871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L866-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/347.js#L866-L871) · [Before (L378-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/347.js#L378-L385)

```diff
-           }(UU, nU);
-         return jU = FU.registrationPromise, FU.installationEntry
-       }));
-       return "" === eU.fid ? {
-         installationEntry: await jU
-       } : {
-         installationEntry: eU,
-         registrationPromise: jU
+           }(this._heartbeatsCache.heartbeats),
+           Me = (0, ye.k)(JSON.stringify({
+             version: 2,
+             heartbeats: Pe
+           }));
+         return this._heartbeatsCache.lastSentHeartbeatDate = ee, Ne.length > 0 ? (this._heartbeatsCache.heartbeats = Ne, await this.Kqe.overwrite(this._heartbeatsCache)) : (this._heartbeatsCache.heartbeats = [], this.Kqe.overwrite(this._heartbeatsCache)), Me
```

#### 30. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L408-L413` → after: `L875-L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L875-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/347.js#L875-L876) · [Before (L408-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/347.js#L408-L413)

```diff
-     function Oj(UU) {
-       return 1 === (jU = UU).registrationStatus && jU.registrationTime + cU < Date.now() ? {
-         fid: UU.fid,
-         registrationStatus: 0
-       } : UU;
-       var jU
+     function KP() {
+       return (new Date).toISOString().substring(0, 10)
```

#### 31. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L415-L432` → after: `L878-L880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L878-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/347.js#L878-L880) · [Before (L415-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/347.js#L415-L432)

```diff
-     async function pj(UU, jU) {
-       let {
-         appConfig: eU,
-         heartbeatServiceProvider: nU
-       } = UU;
-       const FU = function(UU, jU) {
-           let {
-             fid: eU
-           } = jU;
-           return `${rU(UU)}/${eU}/authTokens:generate`
-         }(eU, jU),
-         OU = hU(eU, jU),
-         pU = nU.getImmediate({
-           optional: !0
-         });
-       if (pU) {
- ... (2 more removed lines; see GitHub link above)
+     class zP {
+       constructor(ee) {
+         this.app = ee, this._canUseIndexedDBPromise = this.runIndexedDBEnvironmentCheck()
```

#### 32. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L434-L447` → after: `L882-L883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L882-L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/347.js#L882-L883) · [Before (L434-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/347.js#L434-L447)

```diff
-       const KU = {
-           installation: {
-             sdkVersion: NU,
-             appId: eU.appId
-           }
-         },
-         TU = {
-           method: "POST",
-           headers: OU,
-           body: JSON.stringify(KU)
-         },
-         wU = await VU((() => fetch(FU, TU)));
-       if (wU.ok) {
-         return YU(await wU.json())
+       async runIndexedDBEnvironmentCheck() {
+         return !!(0, ye.Q)() && (0, ye.bb)().then((() => !0)).catch((() => !1))
```

#### 33. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L449-L479` → after: `L885-L887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L885-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/347.js#L885-L887) · [Before (L449-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/347.js#L449-L479)

```diff
-       throw await IU("Generate Auth Token", wU)
-     }
-     async function Kj(UU) {
-       let jU, eU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       const nU = await jj(UU.appConfig, (nU => {
-         if (!wj(nU)) throw BU.create("not-registered");
-         const FU = nU.authToken;
-         if (!eU && function(UU) {
-             return 2 === UU.requestStatus && ! function(UU) {
-               const jU = Date.now();
-               return jU < UU.creationTime || UU.creationTime + UU.expiresIn < jU + oU
-             }(UU)
-           }(FU)) return nU;
-         if (1 === FU.requestStatus) return jU = async function(UU, jU) {
-           let eU = await Tj(UU.appConfig);
-           for (; 1 === eU.authToken.requestStatus;) await yU(100), eU = await Tj(UU.appConfig);
- ... (15 more removed lines; see GitHub link above)
+       async read() {
+         if (await this._canUseIndexedDBPromise) {
+           return await async function(ee) {
```

#### 34. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L481-L485` → after: `L889-L890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L889-L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/347.js#L889-L890) · [Before (L481-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/347.js#L481-L485)

```diff
-               const eU = await pj(UU, jU),
-                 nU = Object.assign(Object.assign({}, jU), {
-                   authToken: eU
-                 });
-               return await dU(UU.appConfig, nU), eU
+               const Pe = await FP();
+               return await Pe.transaction(dP).objectStore(dP).get(ZP(ee))
```

#### 35. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L487-L491` → after: `L892-L895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L892-L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/347.js#L892-L895) · [Before (L487-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/347.js#L487-L491)

```diff
-               if (!ZU(eU) || 401 !== eU.customData.serverCode && 404 !== eU.customData.serverCode) {
-                 const eU = Object.assign(Object.assign({}, jU), {
-                   authToken: {
-                     requestStatus: 0
-                   }
+               if (Pe instanceof ye.f) Ke.warn(Pe.message);
+               else {
+                 const ee = sP.create("idb-get", {
+                   originalErrorMessage: null === Pe || void 0 === Pe ? void 0 : Pe.message
```

#### 36. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L493-L495` → after: `L897-L898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L897-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/347.js#L897-L898) · [Before (L493-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/347.js#L493-L495)

```diff
-                 await dU(UU.appConfig, eU)
-               } else await Uj(UU.appConfig);
-               throw eU
+                 Ke.warn(ee.message)
+               }
```

#### 37. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L497-L509` → after: `L900-L901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L900-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/347.js#L900-L901) · [Before (L497-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/347.js#L497-L509)

```diff
-           }(UU, eU), eU
-         }
-       }));
-       return jU ? await jU : nU.authToken
-     }
- 
-     function Tj(UU) {
-       return jj(UU, (UU => {
-         if (!wj(UU)) throw BU.create("not-registered");
-         const jU = UU.authToken;
-         return 1 === (eU = jU).requestStatus && eU.requestTime + cU < Date.now() ? Object.assign(Object.assign({}, UU), {
-           authToken: {
-             requestStatus: 0
+           }(this.app) || {
+             heartbeats: []
```

#### 38. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L563-L571` → after: `L905-L925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L905-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/347.js#L905-L925) · [Before (L563-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/347.js#L563-L571)

```diff
-           getId: () => async function(UU) {
-             const jU = UU,
-               {
-                 installationEntry: eU,
-                 registrationPromise: nU
-               } = await ej(jU);
-             return nU ? nU.catch(console.error) : Kj(jU).catch(console.error), eU.fid
-           }(eU),
-           getToken: UU => qj(eU, UU)
+           heartbeats: []
+         }
+       }
+       async overwrite(ee) {
+         var Pe;
+         if (await this._canUseIndexedDBPromise) {
+           const Ne = await this.read();
+           return SP(this.app, {
+             lastSentHeartbeatDate: null !== (Pe = ee.lastSentHeartbeatDate) && void 0 !== Pe ? Pe : Ne.lastSentHeartbeatDate,
+             heartbeats: ee.heartbeats
+           })
+         }
+       }
+       async add(ee) {
+         var Pe;
+         if (await this._canUseIndexedDBPromise) {
+ ... (5 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L605-L617` → after: `L931-L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L931-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/347.js#L931-L934) · [Before (L605-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/347.js#L605-L617)

```diff
-       return Promise.all(UU.map((UU => UU.catch((UU => UU)))))
-     }
- 
-     function Rj(UU, jU) {
-       const eU = function(UU, jU) {
-           let eU;
-           return window.trustedTypes && (eU = window.trustedTypes.createPolicy(UU, jU)), eU
-         }("firebase-js-sdk-policy", {
-           createScriptURL: Hj
-         }),
-         nU = document.createElement("script"),
-         FU = `${aj}?l=${UU}&id=${jU}`;
-       nU.src = eU ? null === eU || void 0 === eU ? void 0 : eU.createScriptURL(FU) : FU, nU.async = !0, document.head.appendChild(nU)
+       return (0, ye.k)(JSON.stringify({
+         version: 2,
+         heartbeats: ee
+       })).length
```

#### 40. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L619-L675` → after: `L936-L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L936-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/347.js#L936-L947) · [Before (L619-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/347.js#L619-L675)

```diff
- 
-     function Lj(UU, jU, eU, nU) {
-       return async function(FU) {
-         try {
-           for (var OU = arguments.length, pU = new Array(OU > 1 ? OU - 1 : 0), KU = 1; KU < OU; KU++) pU[KU - 1] = arguments[KU];
-           if ("event" === FU) {
-             const [nU, FU] = pU;
-             await async function(UU, jU, eU, nU, FU) {
-               try {
-                 let OU = [];
-                 if (FU && FU.send_to) {
-                   let UU = FU.send_to;
-                   Array.isArray(UU) || (UU = [UU]);
-                   const nU = await Dj(eU);
-                   for (const eU of UU) {
-                     const UU = nU.find((UU => UU.measurementId === eU)),
- ... (41 more removed lines; see GitHub link above)
+     var kP;
+     kP = "", qP(new Me.i("platform-logger", (ee => new Se(ee)), "PRIVATE")), qP(new Me.i("heartbeat", (ee => new jP(ee)), "PRIVATE")), uP(Ze, je, kP), uP(Ze, je, "esm2017"), uP("fire-js", "")
+   },
+   43626: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       e: () => te,
+       i: () => qe
+     });
+     var Me = Ne(43632);
+     class qe {
+       constructor(ee, Pe, Ne) {
+         this.name = ee, this.instanceFactory = Pe, this.type = Ne, this.multipleInstances = !1, this.serviceProps = {}, this.instantiationMode = "LAZY", this.onInstanceCreated = null
```

#### 41. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L677-L682` → after: `L949-L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L949-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/347.js#L949-L950) · [Before (L677-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/347.js#L677-L682)

```diff
-     }
-     const Sj = new class {
-       constructor() {
-         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-           jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
-         this.throttleMetadata = UU, this.intervalMillis = jU
+       setInstantiationMode(ee) {
+         return this.instantiationMode = ee, this
```

#### 42. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L684-L685` → after: `L952-L953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L952-L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/347.js#L952-L953) · [Before (L684-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/347.js#L684-L685)

```diff
-       getThrottleMetadata(UU) {
-         return this.throttleMetadata[UU]
+       setMultipleInstances(ee) {
+         return this.multipleInstances = ee, this
```

#### 43. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L687-L688` → after: `L955-L956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L955-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/347.js#L955-L956) · [Before (L687-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/347.js#L687-L688)

```diff
-       setThrottleMetadata(UU, jU) {
-         this.throttleMetadata[UU] = jU
+       setServiceProps(ee) {
+         return this.serviceProps = ee, this
```

#### 44. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L690-L691` → after: `L958-L959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L958-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/347.js#L958-L959) · [Before (L690-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/347.js#L690-L691)

```diff
-       deleteThrottleMetadata(UU) {
-         delete this.throttleMetadata[UU]
+       setInstanceCreatedCallback(ee) {
+         return this.onInstanceCreated = ee, this
```

#### 45. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L730-L758` → after: `L962-L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L962-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/347.js#L962-L965) · [Before (L730-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/347.js#L730-L758)

```diff
-     async function Xj(UU, jU, eU) {
-       let {
-         throttleEndTimeMillis: nU,
-         backoffCount: FU
-       } = jU, pU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Sj;
-       var KU;
-       const {
-         appId: TU,
-         measurementId: wU
-       } = UU;
-       try {
-         await
-         function(UU, jU) {
-           return new Promise(((eU, nU) => {
-             const FU = Math.max(jU - Date.now(), 0),
-               OU = setTimeout(eU, FU);
- ... (13 more removed lines; see GitHub link above)
+     const ye = "[DEFAULT]";
+     class Ye {
+       constructor(ee, Pe) {
+         this.name = ee, this.container = Pe, this.component = null, this.instances = new Map, this.instancesDeferred = new Map, this.instancesOptions = new Map, this.onInitCallbacks = new Map
```

#### 46. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L760-L771` → after: `L967-L1012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L967-L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/347.js#L967-L1012) · [Before (L760-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/347.js#L760-L771)

```diff
-       try {
-         const jU = await async function(UU) {
-           var jU;
-           const {
-             appId: eU,
-             apiKey: nU
-           } = UU, FU = {
-             method: "GET",
-             headers: cj(nU)
-           }, OU = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", eU), pU = await fetch(OU, FU);
-           if (200 !== pU.status && 304 !== pU.status) {
-             let UU = "";
+       get(ee) {
+         const Pe = this.normalizeInstanceIdentifier(ee);
+         if (!this.instancesDeferred.has(Pe)) {
+           const ee = new Me.c;
+           if (this.instancesDeferred.set(Pe, ee), this.isInitialized(Pe) || this.shouldAutoInitialize()) try {
+             const Ne = this.getOrInitializeService({
+               instanceIdentifier: Pe
+             });
+             Ne && ee.resolve(Ne)
+           } catch (Ne) {}
+         }
+         return this.instancesDeferred.get(Pe).promise
+       }
+       getImmediate(ee) {
+         var Pe;
+         const Ne = this.normalizeInstanceIdentifier(null === ee || void 0 === ee ? void 0 : ee.identifier),
+ ... (30 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L773-L774` → after: `L1014-L1017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R1014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L1014-L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/347.js#L1014-L1017) · [Before (L773-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/347.js#L773-L774)

```diff
-               const eU = await pU.json();
-               (null === (jU = eU.error) || void 0 === jU ? void 0 : jU.message) && (UU = eU.error.message)
+               const ee = this.getOrInitializeService({
+                 instanceIdentifier: Me
+               });
+               Ne.resolve(ee)
```

#### 48. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L804-L807` → after: `L1022-L1024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R1022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L1022-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/347.js#L1022-L1024) · [Before (L804-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/347.js#L804-L807)

```diff
-     }
-     class oj {
-       constructor() {
-         this.listeners = []
+       clearInstance() {
+         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ye;
+         this.instancesDeferred.delete(ee), this.instancesOptions.delete(ee), this.instances.delete(ee)
```

#### 49. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L809-L810` → after: `L1026-L1028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R1026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L1026-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/347.js#L1026-L1028) · [Before (L809-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/347.js#L809-L810)

```diff
-       addEventListener(UU) {
-         this.listeners.push(UU)
+       async delete() {
+         const ee = Array.from(this.instances.values());
+         await Promise.all([...ee.filter((ee => "INTERNAL" in ee)).map((ee => ee.INTERNAL.delete())), ...ee.filter((ee => "_delete" in ee)).map((ee => ee._delete()))])
```

#### 50. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L812-L813` → after: `L1030-L1031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R1030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L1030-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/347.js#L1030-L1031) · [Before (L812-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/347.js#L812-L813)

```diff
-       abort() {
-         this.listeners.forEach((UU => UU()))
+       isComponentSet() {
+         return null != this.component
```

#### 51. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L815-L840` → after: `L1033-L1053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R1033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L1033-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/347.js#L1033-L1053) · [Before (L815-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/347.js#L815-L840)

```diff
-     }
-     let Ej, Bj;
- 
-     function Zj(UU) {
-       Bj = UU
-     }
- 
-     function rj(UU) {
-       Ej = UU
-     }
-     async function Yj(UU, jU, eU, nU, FU, pU, KU) {
-       var TU;
-       const wU = Nj(UU);
-       wU.then((jU => {
-         eU[jU.measurementId] = jU.appId, UU.options.measurementId && jU.measurementId !== UU.options.measurementId && zj.warn(`The measurement ID in the local Firebase config (${UU.options.measurementId}) does not match the measurement ID fetched from the server (${jU.measurement … [truncated]
-       })).catch((UU => zj.error(UU))), jU.push(wU);
- ... (10 more removed lines; see GitHub link above)
+       isInitialized() {
+         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ye;
+         return this.instances.has(ee)
+       }
+       getOptions() {
+         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ye;
+         return this.instancesOptions.get(ee) || {}
+       }
+       initialize() {
+         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+         const {
+           options: Pe = {}
+         } = ee, Ne = this.normalizeInstanceIdentifier(ee.instanceIdentifier);
+         if (this.isInitialized(Ne)) throw Error(`${this.name}(${Ne}) has already been initialized`);
+         if (!this.isComponentSet()) throw Error(`Component ${this.name} has not been registered yet`);
+         const Me = this.getOrInitializeService({
+ ... (5 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L842-L851` → after: `L1055-L1094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R1055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L1055-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/347.js#L1055-L1094) · [Before (L842-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/347.js#L842-L851)

```diff
-         return !0
-       }().then((UU => UU ? nU.getId() : void 0)), [uU, AU] = await Promise.all([wU, qU]);
-       (function(UU) {
-         const jU = window.document.getElementsByTagName("script");
-         for (const eU of Object.values(jU))
-           if (eU.src && eU.src.includes(aj) && eU.src.includes(UU)) return eU;
-         return null
-       })(pU) || Rj(pU, uU.measurementId), Bj && (FU("consent", "default", Bj), Zj(void 0)), FU("js", new Date);
-       const lU = null !== (TU = null === KU || void 0 === KU ? void 0 : KU.config) && void 0 !== TU ? TU : {};
-       return lU.origin = "firebase", lU.update = !0, null != AU && (lU.firebase_id = AU), FU("config", uU.measurementId, lU), Ej && (FU("set", Ej), rj(void 0)), uU.measurementId
+         return Me
+       }
+       QR(ee, Pe) {
+         var Ne;
+         const Me = this.normalizeInstanceIdentifier(Pe),
+           qe = null !== (Ne = this.onInitCallbacks.get(Me)) && void 0 !== Ne ? Ne : new Set;
+         qe.add(ee), this.onInitCallbacks.set(Me, qe);
+         const ye = this.instances.get(Me);
+         return ye && ee(ye, Me), () => {
+           qe.delete(ee)
+         }
+       }
+       invokeOnInitCallbacks(ee, Pe) {
+         const Ne = this.onInitCallbacks.get(Pe);
+         if (Ne)
+           for (const qe of Ne) try {
+ ... (24 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L855` → after: `L1098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R1098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/347.js#L1098) · [Before (L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/347.js#L855)

```diff
-         this.app = UU
+         this.name = ee, this.providers = new Map
```

#### 54. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L857-L858` → after: `L1100-L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R1100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L1100-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/347.js#L1100-L1103) · [Before (L857-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/347.js#L857-L858)

```diff
-       _delete() {
-         return delete Gj[this.app.options.appId], Promise.resolve()
+       J3(ee) {
+         const Pe = this.getProvider(ee.name);
+         if (Pe.isComponentSet()) throw new Error(`Component ${ee.name} has already been registered with ${this.name}`);
+         Pe.setComponent(ee)
```

#### 55. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L860-L911` → after: `L1105-L1106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L1105-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/347.js#L1105-L1106) · [Before (L860-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/347.js#L860-L911)

```diff
-     }
-     let Gj = {},
-       hj = [];
-     const Vj = {};
-     let yj, ij, gj = "dataLayer",
-       Qj = "gtag",
-       Cj = !1;
- 
-     function mj(UU) {
-       if (Cj) throw tj.create("already-initialized");
-       UU.dataLayerName && (gj = UU.dataLayerName), UU.gtagName && (Qj = UU.gtagName)
-     }
- 
-     function kj(UU, jU, eU) {
-       ! function() {
-         const UU = [];
- ... (36 more removed lines; see GitHub link above)
+       addOrOverwriteComponent(ee) {
+         this.getProvider(ee.name).isComponentSet() && this.providers.delete(ee.name), this.J3(ee)
```

#### 56. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L913-L943` → after: `L1108-L1114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R1108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L1108-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/347.js#L1108-L1114) · [Before (L913-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/347.js#L913-L943)

```diff
-       Gj[nU] = Yj(UU, hj, Vj, jU, yj, gj, eU);
-       return new Ij(UU)
-     }
- 
-     function sj() {
-       let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, nU.J)();
-       UU = (0, OU.M)(UU);
-       const jU = (0, nU.u)(UU, Wj);
-       return jU.isInitialized() ? jU.getImmediate() : bj(UU)
-     }
- 
-     function bj(UU) {
-       let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const eU = (0, nU.u)(UU, Wj);
-       if (eU.isInitialized()) {
-         const UU = eU.getImmediate();
- ... (15 more removed lines; see GitHub link above)
+       getProvider(ee) {
+         if (this.providers.has(ee)) return this.providers.get(ee);
+         const Pe = new Ye(ee, this);
+         return this.providers.set(ee, Pe), Pe
+       }
+       getProviders() {
+         return Array.from(this.providers.values())
```

#### 57. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L946-L999` → after: `L1117-L1200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R1117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L1117-L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/347.js#L1117-L1200) · [Before (L946-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/347.js#L946-L999)

```diff
- 
-     function xj(UU, jU, eU) {
-       UU = (0, OU.M)(UU), async function(UU, jU, eU, nU) {
-         if (nU && nU.global) return UU("set", {
-           screen_name: eU
-         }), Promise.resolve();
-         UU("config", await jU, {
-           update: !0,
-           screen_name: eU
-         })
-       }(ij, Gj[UU.app.options.appId], jU, eU).catch((UU => zj.error(UU)))
-     }
-     async function vj(UU) {
-       return UU = (0, OU.M)(UU), async function(UU, jU) {
-         const eU = await jU;
-         return new Promise(((jU, nU) => {
- ... (38 more removed lines; see GitHub link above)
+   },
+   43641: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       e: () => qe,
+       g: () => se,
+       h: () => Qe,
+       i: () => xe
+     });
+     const Me = [];
+     var qe;
+     ! function(ee) {
+       ee[ee.DEBUG = 0] = "DEBUG", ee[ee.VERBOSE = 1] = "VERBOSE", ee[ee.INFO = 2] = "INFO", ee[ee.WARN = 3] = "WARN", ee[ee.ERROR = 4] = "ERROR", ee[ee.SILENT = 5] = "SILENT"
+     }(qe || (qe = {}));
+     const ye = {
+         debug: qe.DEBUG,
+         verbose: qe.VERBOSE,
+ ... (68 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L1003-L1015` → after: `L1204-L1206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R1204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L1204-L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/347.js#L1204-L1206) · [Before (L1003-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/347.js#L1003-L1015)

```diff
-       ij ? ij("set", UU) : rj(UU)
-     }
- 
-     function ee(UU, jU, eU, nU) {
-       UU = (0, OU.M)(UU), async function(UU, jU, eU, nU, FU) {
-         if (FU && FU.global) UU("event", eU, nU);
-         else {
-           const FU = await jU;
-           UU("event", eU, Object.assign(Object.assign({}, nU), {
-             send_to: FU
-           }))
-         }
-       }(ij, Gj[UU.app.options.appId], jU, eU, nU).catch((UU => zj.error(UU)))
+       Me.forEach((Pe => {
+         Pe.setLogLevel(ee)
+       }))
```

#### 59. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L1018-L1032` → after: `L1209-L1230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R1209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L1209-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/347.js#L1209-L1230) · [Before (L1018-L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/347.js#L1018-L1032)

```diff
-     function ne(UU) {
-       ij ? ij("consent", "update", UU) : Zj(UU)
-     }
-     const Fe = "@firebase/analytics",
-       Oe = "0.10.0";
-     (0, nU.x)(new pU.f(Wj, ((UU, jU) => {
-       let {
-         options: eU
-       } = jU;
-       return kj(UU.getProvider("app").getImmediate(), UU.getProvider("installations-internal").getImmediate(), eU)
-     }), "PUBLIC")), (0, nU.x)(new pU.f("analytics-internal", (function(UU) {
-       try {
-         const jU = UU.getProvider(Wj).getImmediate();
-         return {
-           logEvent: (UU, eU, nU) => ee(jU, UU, eU, nU)
+     function xe(ee, Pe) {
+       for (const Ne of Me) {
+         let Me = null;
+         Pe && Pe.level && (Me = ye[Pe.level]), Ne.userLogHandler = null === ee ? null : function(Pe, Ne) {
+           for (var ye = arguments.length, Ye = new Array(ye > 2 ? ye - 2 : 0), te = 2; te < ye; te++) Ye[te - 2] = arguments[te];
+           const le = Ye.map((ee => {
+             if (null == ee) return null;
+             if ("string" === typeof ee) return ee;
+             if ("number" === typeof ee || "boolean" === typeof ee) return ee.toString();
+             if (ee instanceof Error) return ee.message;
+             try {
+               return JSON.stringify(ee)
+             } catch (Pe) {
+               return null
+             }
+           })).filter((ee => ee)).join(" ");
+ ... (6 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L1039` → after: `L1233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R1233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/347.js#L1233) · [Before (L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/347.js#L1039)

```diff
-     }), "PRIVATE")), (0, nU.R)(Fe, Oe), (0, nU.R)(Fe, Oe, "esm2017")
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/348.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/348.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25)

#### 1. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/348.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/348.js#L1)

```diff
- /*! For license information please see a7xjci.348.fa6233fe.chunk.js.LICENSE.txt */
+ /*! For license information please see wnn0nb.348.ebfb2bb7.chunk.js.LICENSE.txt */
```

#### 2. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L5-L3074` → after: `L5-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L5-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/348.js#L5-L229) · [Before (L5-L3074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/348.js#L5-L3074)

```diff
-     44117: (UU, jU, eU) => {
-         eU.r(jU), eU.d(jU, {
-           ActionCodeOperation: () => AU,
-           ActionCodeURL: () => vj,
-           AuthCredential: () => Vj,
-           AuthErrorCodes: () => zU,
-           EmailAuthCredential: () => kj,
-           EmailAuthProvider: () => dj,
-           FacebookAuthProvider: () => ne,
-           FactorId: () => TU,
-           GithubAuthProvider: () => Oe,
-           GoogleAuthProvider: () => Fe,
-           OAuthCredential: () => bj,
-           OAuthProvider: () => ee,
-           OperationType: () => uU,
-           PhoneAuthCredential: () => xj,
- ... (3054 more removed lines; see GitHub link above)
+   43646: (ee, Pe, Ne) => {
+     Ne.r(Pe), Ne.d(Pe, {
+       getAnalytics: () => fP,
+       getGoogleAnalyticsClientId: () => cP,
+       initializeAnalytics: () => IP,
+       isSupported: () => iP,
+       logEvent: () => NN,
+       setAnalyticsCollectionEnabled: () => eN,
+       setConsent: () => MN,
+       setCurrentScreen: () => OP,
+       setDefaultEventParameters: () => PN,
+       setUserId: () => aP,
+       setUserProperties: () => bP,
+       settings: () => BP
+     });
+     var Me = Ne(43619),
+ ... (209 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L3076-L3228` → after: `L231-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L231-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/348.js#L231-L301) · [Before (L3076-L3228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/348.js#L3076-L3228)

```diff
-           return new rn(nU).toPromise()
-         }
- 
-         function hn(UU, jU) {
-           const eU = Yn(UU, !0).delete(jU);
-           return new rn(eU).toPromise()
-         }
-         class Vn {
-           constructor() {
-             this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._w … [truncated]
-           }
-           async _openDb() {
-             return this.db || (this.db = await In()), this.db
-           }
-           async _withRetries(UU) {
-             let jU = 0;
- ... (137 more removed lines; see GitHub link above)
+           ie()
+         }(Ne, Pe)
+     }
+ 
+     function Ce(ee, Pe) {
+       const Ne = re.get(ee);
+       if (Ne)
+         for (const Me of Ne) Me(Pe)
+     }
+     let fe = null;
+ 
+     function Ie() {
+       return !fe && "BroadcastChannel" in self && (fe = new BroadcastChannel("[Firebase] FID Change"), fe.onmessage = ee => {
+         Ce(ee.data.key, ee.data.fid)
+       }), fe
+     }
+ ... (55 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L3230-L3375` → after: `L303-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L303-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/348.js#L303-L311) · [Before (L3230-L3375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/348.js#L3230-L3375)

```diff
-             const nU = "string" === typeof UU ? document.getElementById(UU) : UU;
-             cU(nU, "argument-error", {
-               appName: jU
-             }), this.container = nU, this.isVisible = "invisible" !== this.params.size, this.isVisible ? this.execute() : this.container.addEventListener("click", this.clickHandler)
-           }
-           getResponse() {
-             return this.checkIfDeleted(), this.responseToken
-           }
-           delete() {
-             this.checkIfDeleted(), this.deleted = !0, this.timerId && (clearTimeout(this.timerId), this.timerId = null), this.container.removeEventListener("click", this.clickHandler)
-           }
-           execute() {
-             this.checkIfDeleted(), this.timerId || (this.timerId = window.setTimeout((() => {
-               this.responseToken = function(UU) {
-                 const jU = [],
-                   eU = "1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
- ... (130 more removed lines; see GitHub link above)
+             return yP(Pe)
+           }(Ne),
+           qe = function(ee, Pe) {
+             if (0 === Pe.registrationStatus) {
+               if (!navigator.onLine) {
+                 return {
+                   installationEntry: Pe,
+                   registrationPromise: Promise.reject(Je.create("app-offline"))
+                 }
```

#### 5. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L3377-L3458` → after: `L313-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L313-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/348.js#L313-L364) · [Before (L3377-L3458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/348.js#L3377-L3458)

```diff
-               this.widgetId = this.getAssertedRecaptcha().render(UU, this.parameters)
-             }
-             return this.widgetId
-           }
-           async init() {
-             cU(EU() && !Xn(), this.auth, "internal-error"), await
-             function() {
-               let UU = null;
-               return new Promise((jU => {
-                 "complete" !== document.readyState ? (UU = () => jU(), window.addEventListener("load", UU)) : jU()
-               })).catch((jU => {
-                 throw UU && window.removeEventListener("load", UU), jU
-               }))
-             }(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
-             const UU = await async function(UU) {
-               return (await VU(UU, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || ""
- ... (66 more removed lines; see GitHub link above)
+               const Ne = {
+                   fid: Pe.fid,
+                   registrationStatus: 1,
+                   registrationTime: Date.now()
+                 },
+                 Me = async function(ee, Pe) {
+                   try {
+                     const Ne = await async function(ee, Pe) {
+                       let {
+                         appConfig: Ne,
+                         heartbeatServiceProvider: Me
+                       } = ee, {
+                         fid: qe
+                       } = Pe;
+                       const ye = pe(Ne),
+                         Ye = Ue(Ne),
+ ... (36 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L3460-L3461` → after: `L366-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L366-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/348.js#L366-L369) · [Before (L3460-L3461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/348.js#L3460-L3461)

```diff
-                 });
-                 return pU.phoneResponseInfo.sessionInfo
+                 }(ee, Ne);
+               return {
+                 installationEntry: Ne,
+                 registrationPromise: Me
```

#### 7. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L3474-L3556` → after: `L372-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L372-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/348.js#L372-L422) · [Before (L3474-L3556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/348.js#L3474-L3556)

```diff
-           } finally {
-             eU._reset()
-           }
-         }
-         async function nF(UU, jU) {
-           await ze((0, nU.M)(UU), jU)
-         }
-         class FF {
-           constructor(UU) {
-             this.providerId = FF.PROVIDER_ID, this.auth = Zj(UU)
-           }
-           verifyPhoneNumber(UU, jU) {
-             return eF(this.auth, UU, (0, nU.M)(jU))
-           }
-           static credential(UU, jU) {
-             return xj._fromVerification(UU, jU)
- ... (67 more removed lines; see GitHub link above)
+             return 1 === Pe.registrationStatus ? {
+               installationEntry: Pe,
+               registrationPromise: MP(ee)
+             } : {
+               installationEntry: Pe
+             }
+           }(ee, Me);
+         return Pe = qe.registrationPromise, qe.installationEntry
+       }));
+       return "" === Ne.fid ? {
+         installationEntry: await Pe
+       } : {
+         installationEntry: Ne,
+         registrationPromise: Pe
+       }
+     }
+ ... (35 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L3558-L3587` → after: `L424-L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L424-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/348.js#L424-L470) · [Before (L3558-L3587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/348.js#L3558-L3587)

```diff
-           return cU(eU, jU, "internal-error"), ze(eU, new pF(UU), UU.bypassAuthState)
-         }
-         class qF {
-           constructor(UU, jU, eU, nU) {
-             let FU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-             this.auth = UU, this.resolver = eU, this.user = nU, this.bypassAuthState = FU, this.pendingPromise = null, this.eventManager = null, this.filter = Array.isArray(jU) ? jU : [jU]
-           }
-           execute() {
-             return new Promise((async (UU, jU) => {
-               this.pendingPromise = {
-                 resolve: UU,
-                 reject: jU
-               };
-               try {
-                 this.eventManager = await this.resolver._initialize(this.auth), await this.onExecution(), this.eventManager.registerConsumer(this)
-               } catch (eU) {
- ... (14 more removed lines; see GitHub link above)
+           return `${pe(ee)}/${Ne}/authTokens:generate`
+         }(Ne, Pe),
+         ye = we(Ne, Pe),
+         Ye = Me.getImmediate({
+           optional: !0
+         });
+       if (Ye) {
+         const ee = await Ye.getHeartbeatsHeader();
+         ee && ye.append("x-firebase-client", ee)
+       }
+       const te = {
+           installation: {
+             sdkVersion: ze,
+             appId: Ne.appId
+           }
+         },
+ ... (31 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L3589-L3595` → after: `L472-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L472-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/348.js#L472-L473) · [Before (L3589-L3595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/348.js#L3589-L3595)

```diff
-               auth: this.auth,
-               requestUri: jU,
-               sessionId: eU,
-               tenantId: FU || void 0,
-               postBody: nU || void 0,
-               user: this.user,
-               bypassAuthState: this.bypassAuthState
+               requestStatus: 1,
+               requestTime: Date.now()
```

#### 10. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L3598` → after: `L481-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L481-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/348.js#L481-L485) · [Before (L3598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/348.js#L3598)

```diff
-               this.resolve(await this.getIdpTask(pU)(KU))
+               const Ne = await YP(ee, Pe),
+                 Me = Object.assign(Object.assign({}, Pe), {
+                   authToken: Ne
+                 });
+               return await be(ee.appConfig, Me), Ne
```

#### 11. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L3600-L3618` → after: `L487-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L487-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/348.js#L487-L495) · [Before (L3600-L3618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/348.js#L3600-L3618)

```diff
-               this.reject(TU)
-             }
-           }
-           onError(UU) {
-             this.reject(UU)
-           }
-           getIdpTask(UU) {
-             switch (UU) {
-               case "signInViaPopup":
-               case "signInViaRedirect":
-                 return KF;
-               case "linkViaPopup":
-               case "linkViaRedirect":
-                 return wF;
-               case "reauthViaPopup":
-               case "reauthViaRedirect":
- ... (3 more removed lines; see GitHub link above)
+               if (!ve(Ne) || 401 !== Ne.customData.serverCode && 404 !== Ne.customData.serverCode) {
+                 const Ne = Object.assign(Object.assign({}, Pe), {
+                   authToken: {
+                     requestStatus: 0
+                   }
+                 });
+                 await be(ee.appConfig, Ne)
+               } else await eP(ee.appConfig);
+               throw Ne
```

#### 12. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L3620-L3709` → after: `L497-L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L497-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/348.js#L497-L549) · [Before (L3620-L3709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/348.js#L3620-L3709)

```diff
-           }
-           resolve(UU) {
-             XU(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(UU), this.unregisterAndCleanUp()
-           }
-           reject(UU) {
-             XU(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(UU), this.unregisterAndCleanUp()
-           }
-           unregisterAndCleanUp() {
-             this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
-           }
-         }
-         const uF = new ZU(2e3, 1e4);
-         async function AF(UU, jU, eU) {
-           const nU = Zj(UU);
-           LU(UU, jU, Ue);
-           const FU = OF(nU, eU);
- ... (74 more removed lines; see GitHub link above)
+           }(ee, Ne), Ne
+         }
+       }));
+       return Pe ? await Pe : Me.authToken
+     }
+ 
+     function lP(ee) {
+       return PP(ee, (ee => {
+         if (!sP(ee)) throw Je.create("not-registered");
+         const Pe = ee.authToken;
+         return 1 === (Ne = Pe).requestStatus && Ne.requestTime + Ke < Date.now() ? Object.assign(Object.assign({}, ee), {
+           authToken: {
+             requestStatus: 0
+           }
+         }) : ee;
+         var Ne
+ ... (37 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L3854-L3884` → after: `L552-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L552-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/348.js#L552-L602) · [Before (L3854-L3884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/348.js#L3854-L3884)

```diff
-           for (const nU of jU) try {
-             if (GF(nU)) return
-           } catch (eU) {}
-           HU(UU, "unauthorized-domain")
-         }
- 
-         function GF(UU) {
-           const jU = oU(),
-             {
-               protocol: eU,
-               hostname: nU
-             } = new URL(jU);
-           if (UU.startsWith("chrome-extension://")) {
-             const FU = new URL(UU);
-             return "" === FU.hostname && "" === nU ? "chrome-extension:" === eU && UU.replace("chrome-extension://", "") === jU.replace("chrome-extension://", "") : "chrome-extension:" === eU && FU.hostname === nU
-           }
- ... (15 more removed lines; see GitHub link above)
+         return {
+           app: Pe,
+           appConfig: Ne,
+           heartbeatServiceProvider: (0, Me.u)(Pe, "heartbeat"),
+           _delete: () => Promise.resolve()
+         }
+       },
+       mP = ee => {
+         const Pe = ee.getProvider("app").getImmediate(),
+           Ne = (0, Me.u)(Pe, RP).getImmediate();
+         return {
+           getId: () => async function(ee) {
+             const Pe = ee,
+               {
+                 installationEntry: Ne,
+                 registrationPromise: Me
+ ... (35 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L3886-L3889` → after: `L604-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L604-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/348.js#L604-L606) · [Before (L3886-L3889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/348.js#L3886-L3889)

```diff
-         function iF(UU) {
-           return yF = yF || function(UU) {
-             return new Promise(((jU, eU) => {
-               var nU, FU, OU;
+     function FP(ee) {
+       return Promise.all(ee.map((ee => ee.catch((ee => ee)))))
+     }
```

#### 15. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L3891-L3900` → after: `L608-L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L608-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/348.js#L608-L645) · [Before (L3891-L3900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/348.js#L3891-L3900)

```diff
-               function pU() {
-                 VF(), gapi.load("gapi.iframes", {
-                   callback: () => {
-                     jU(gapi.iframes.getContext())
-                   },
-                   ontimeout: () => {
-                     VF(), eU(DU(UU, "network-request-failed"))
-                   },
-                   timeout: hF.get()
-                 })
+     function SP(ee, Pe) {
+       const Ne = function(ee, Pe) {
+           let Ne;
+           return window.trustedTypes && (Ne = window.trustedTypes.createPolicy(ee, Pe)), Ne
+         }("firebase-js-sdk-policy", {
+           createScriptURL: VP
+         }),
+         Me = document.createElement("script"),
+         qe = `${uP}?l=${ee}&id=${Pe}`;
+       Me.src = Ne ? null === Ne || void 0 === Ne ? void 0 : Ne.createScriptURL(qe) : qe, Me.async = !0, document.head.appendChild(Me)
+     }
+ 
+     function ZP(ee, Pe, Ne, Me) {
+       return async function(qe) {
+         try {
+           for (var ye = arguments.length, Ye = new Array(ye > 1 ? ye - 1 : 0), te = 1; te < ye; te++) Ye[te - 1] = arguments[te];
+ ... (22 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L3902-L3908` → after: `L647-L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L647-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/348.js#L647-L656) · [Before (L3902-L3908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/348.js#L3902-L3908)

```diff
-               if (null === (FU = null === (nU = Nn().gapi) || void 0 === nU ? void 0 : nU.iframes) || void 0 === FU ? void 0 : FU.Iframe) jU(gapi.iframes.getContext());
-               else {
-                 if (!(null === (OU = Nn().gapi) || void 0 === OU ? void 0 : OU.load)) {
-                   const jU = Nj("iframefcb");
-                   return Nn()[jU] = () => {
-                     gapi.load ? pU() : eU(DU(UU, "network-request-failed"))
-                   }, cj(`https://apis.google.com/js/api.js?onload=${jU}`).catch((UU => eU(UU)))
+             }(ee, Pe, Ne, Me, qe)
+           } else if ("config" === qe) {
+             const [qe, ye] = Ye;
+             await async function(ee, Pe, Ne, Me, qe, ye) {
+               const Ye = Me[qe];
+               try {
+                 if (Ye) await Pe[Ye];
+                 else {
+                   const ee = (await FP(Ne)).find((ee => ee.measurementId === qe));
+                   ee && await Pe[ee.appId]
```

#### 17. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L3910` → after: `L658-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L658-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/348.js#L658-L659) · [Before (L3910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/348.js#L3910)

```diff
-                 pU()
+               } catch (te) {
+                 HP.error(te)
```

#### 18. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L3912-L3913` → after: `L661-L749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L661-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/348.js#L661-L749) · [Before (L3912-L3913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/348.js#L3912-L3913)

```diff
-             })).catch((UU => {
-               throw yF = null, UU
+               ee("config", qe, ye)
+             }(ee, Pe, Ne, Me, qe, ye)
+           } else if ("consent" === qe) {
+             const [Pe] = Ye;
+             ee("consent", "update", Pe)
+           } else if ("get" === qe) {
+             const [Pe, Ne, Me] = Ye;
+             ee("get", Pe, Ne, Me)
+           } else if ("set" === qe) {
+             const [Pe] = Ye;
+             ee("set", Pe)
+           } else ee(qe, ...Ye)
+         } catch (le) {
+           HP.error(le)
+         }
+       }
+ ... (73 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L3915-L3952` → after: `L751-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L751-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/348.js#L751-L756) · [Before (L3915-L3952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/348.js#L3915-L3952)

```diff
-           }(UU), yF
-         }
-         const gF = new ZU(5e3, 15e3),
-           QF = {
-             style: {
-               position: "absolute",
-               top: "-100px",
-               width: "1px",
-               height: "1px"
-             },
-             "aria-hidden": "true",
-             tabindex: "-1"
-           },
-           CF = new Map([
-             ["identitytoolkit.googleapis.com", "p"],
-             ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
- ... (22 more removed lines; see GitHub link above)
+           }))
+         }(Ne, Me)
+       } catch (Qe) {
+         if (se) return HP.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${se} provided in the "measurementId" field in the local Firebase config. [${null===Qe||void 0===Qe?void 0:Qe.message}]`), {
+           appId: le,
+           measurementId: se
```

#### 20. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L3954-L3960` → after: `L758-L774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L758-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/348.js#L758-L774) · [Before (L3954-L3960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/348.js#L3954-L3960)

```diff
-         class sF {
-           constructor(UU) {
-             this.window = UU, this.associatedEvent = null
-           }
-           close() {
-             if (this.window) try {
-               this.window.close()
+         throw Qe
+       }
+       try {
+         const Pe = await async function(ee) {
+           var Pe;
+           const {
+             appId: Ne,
+             apiKey: Me
+           } = ee, qe = {
+             method: "GET",
+             headers: KP(Me)
+           }, ye = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", Ne), Ye = await fetch(ye, qe);
+           if (200 !== Ye.status && 304 !== Ye.status) {
+             let ee = "";
+             try {
+               const Ne = await Ye.json();
+ ... (1 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L3964-L3997` → after: `L797-L1013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L797-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/348.js#L797-L1013) · [Before (L3964-L3997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/348.js#L3964-L3997)

```diff
- 
-         function bF(UU, jU, eU) {
-           let FU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
-             OU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
-           const pU = Math.max((window.screen.availHeight - OU) / 2, 0).toString(),
-             KU = Math.max((window.screen.availWidth - FU) / 2, 0).toString();
-           let TU = "";
-           const wU = Object.assign(Object.assign({}, kF), {
-               width: FU.toString(),
-               height: OU.toString(),
-               top: pU,
-               left: KU
-             }),
-             qU = (0, nU.P)().toLowerCase();
-           eU && (TU = lj(qU) ? "_blank" : eU), uj(qU) && (jU = jU || "http://localhost", wU.scrollbars = "yes");
-           const uU = Object.entries(wU).reduce(((UU, jU) => {
- ... (18 more removed lines; see GitHub link above)
+         const Me = 503 === Number(null === (te = null === Pe || void 0 === Pe ? void 0 : Pe.customData) || void 0 === te ? void 0 : te.httpStatus) ? (0, ye.n)(qe, Ye.intervalMillis, 30) : (0, ye.n)(qe, Ye.intervalMillis),
+           xe = {
+             throttleEndTimeMillis: Date.now() + Me,
+             backoffCount: qe + 1
+           };
+         return Ye.setThrottleMetadata(le, xe), HP.debug(`Calling attemptFetch again in ${Me} millis`), WP(ee, xe, Ne, Ye)
+       }
+     }
+     class kP {
+       constructor() {
+         this.listeners = []
+       }
+       addEventListener(ee) {
+         this.listeners.push(ee)
+       }
+       abort() {
+ ... (201 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L3999-L4026` → after: `L1015-L1043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R1015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L1015-L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/348.js#L1015-L1043) · [Before (L3999-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/348.js#L3999-L4026)

```diff
-         const MF = "__/auth/handler",
-           xF = "emulator/auth/handler",
-           vF = encodeURIComponent("fac");
-         async function PF(UU, jU, eU, OU, pU, KU) {
-             cU(UU.config.authDomain, UU, "auth-domain-config-required"), cU(UU.config.apiKey, UU, "invalid-api-key");
-             const TU = {
-               apiKey: UU.config.apiKey,
-               appName: UU.name,
-               authType: eU,
-               redirectUrl: OU,
-               v: FU.e,
-               eventId: pU
-             };
-             if (jU instanceof Ue) {
-               jU.setDefaultLanguage(UU.languageCode), TU.providerId = jU.providerId || "", (0, nU.W)(jU.getCustomParameters()) || (TU.customParameters = JSON.stringify(jU.getCustomParameters()));
-               for (const [UU, jU] of Object.entries(KU || {})) TU[UU] = jU
- ... (12 more removed lines; see GitHub link above)
+       }(oP, UP[ee.app.options.appId], Pe, Ne, Me).catch((ee => HP.error(ee)))
+     }
+ 
+     function MN(ee) {
+       oP ? oP("consent", "update", ee) : vP(ee)
+     }
+     const qN = "@firebase/analytics",
+       yN = "0.10.0";
+     (0, Me.v)(new Ye.i(hP, ((ee, Pe) => {
+       let {
+         options: Ne
+       } = Pe;
+       return CP(ee.getProvider("app").getImmediate(), ee.getProvider("installations-internal").getImmediate(), Ne)
+     }), "PUBLIC")), (0, Me.v)(new Ye.i("analytics-internal", (function(ee) {
+       try {
+         const Pe = ee.getProvider(hP).getImmediate();
+ ... (13 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/349.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/349.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1)

#### 1. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L4-L47` → after: `L5-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L5-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/349.js#L5-L536) · [Before (L4-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/349.js#L4-L47)

```diff
-   44121: (UU, jU, eU) => {
-     eU.r(jU), eU.d(jU, {
-       VenatusHashedEmailId: () => uU,
-       hashEmailForVenatus: () => qU,
-       normaliseEmailForVenatus: () => wU,
-       startVenatusHashedEmailId: () => AU
-     });
-     var nU = eU(1101),
-       FU = eU(1215),
-       OU = eU(1812),
-       pU = eU(6323),
-       KU = eU(22),
-       TU = eU(1475);
- 
-     function wU(UU) {
-       const jU = UU.trim().toLowerCase(),
- ... (28 more removed lines; see GitHub link above)
+     43649: (ee, Pe, Ne) => {
+         Ne.r(Pe), Ne.d(Pe, {
+           ActionCodeOperation: () => Re,
+           ActionCodeURL: () => cP,
+           AuthCredential: () => EP,
+           AuthErrorCodes: () => He,
+           EmailAuthCredential: () => CP,
+           EmailAuthProvider: () => bP,
+           FacebookAuthProvider: () => MN,
+           FactorId: () => le,
+           GithubAuthProvider: () => yN,
+           GoogleAuthProvider: () => qN,
+           OAuthCredential: () => IP,
+           OAuthProvider: () => NN,
+           OperationType: () => xe,
+           PhoneAuthCredential: () => OP,
+ ... (516 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L49-L51` → after: `L538-L1173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L538-L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/349.js#L538-L1173) · [Before (L49-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/349.js#L49-L51)

```diff
-         }), (() => {
-           window.__VM.push(((UU, jU) => {
-             jU.Instances.userIdentityManager.clear(), console.log("AD: Cleared Venatus's hashed email ID")
+         }
+         async function Te(ee, Pe, Ne) {
+           ee._canInitEmulator = !1;
+           const qe = Object.assign(Object.assign({}, ne), Pe);
+           try {
+             const Pe = new Ge(ee),
+               Me = await Promise.race([Ne(), Pe.promise]);
+             Pe.clearNetworkTimeout();
+             const ye = await Me.json();
+             if ("needConfirmation" in ye) throw re(ee, "account-exists-with-different-credential", ye);
+             if (Me.ok && !("errorMessage" in ye)) return ye;
+             {
+               const Pe = Me.ok ? ye.errorMessage : ye.error.message,
+                 [Ne, Ye] = Pe.split(" : ");
+               if ("FEDERATED_USER_ID_ALREADY_LINKED" === Ne) throw re(ee, "credential-already-in-use", ye);
+               if ("EMAIL_EXISTS" === Ne) throw re(ee, "email-already-in-use", ye);
+ ... (620 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L53-L56` → after: `L1175-L3068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R1175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L1175-L3068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/349.js#L1175-L3068) · [Before (L53-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/349.js#L53-L56)

```diff
-         })),
-         jU = jU => {
-           UU.onLogin(jU.type).catch((UU => {
-             console.error("AD: Failed to give Venatus the hashed email ID:", UU)
+         }
+ 
+         function zP(ee) {
+           return `__${ee}${Math.floor(1e6*Math.random())}`
+         }
+         class WP {
+           constructor(ee) {
+             this.type = "recaptcha-enterprise", this.auth = vP(ee)
+           }
+           async verify() {
+             let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "verify",
+               Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+ 
+             function Ne(Pe, Ne, Me) {
+               const qe = window.grecaptcha;
+               ZP(qe) ? qe.enterprise.ready((() => {
+ ... (1878 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L58-L65` → after: `L3070-L4026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R3070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L3070-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/349.js#L3070-L4026) · [Before (L58-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/349.js#L58-L65)

```diff
-         },
-         eU = TU.userContextManager.peekCurrentUserContext();
-       null !== eU && jU(eU), KU.m.subscribe("userContextUpdated", jU)
-     }
-   }
- };
- Object.freeze(modules);
- for (const UU in modules) Object.freeze(modules[UU]);
+         }
+         async function AM(ee, Pe, Ne) {
+           const Me = vM(ee, !0).put({
+             [DM]: Pe,
+             value: Ne
+           });
+           return new JM(Me).toPromise()
+         }
+ 
+         function nM(ee, Pe) {
+           const Ne = vM(ee, !0).delete(Pe);
+           return new JM(Ne).toPromise()
+         }
+         class UM {
+           constructor() {
+             this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._w … [truncated]
+ ... (941 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/350.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/350.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea)

#### 1. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4-L144` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/350.js#L4-L9) · [Before (L4-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/350.js#L4-L144)

```diff
-   44134: (UU, jU, eU) => {
-     eU.d(jU, {
-       $: () => Tn,
-       $c: () => HU,
-       $e: () => Be,
-       $f: () => te,
-       A: () => sj,
-       Ab: () => je,
-       Ac: () => wU,
-       Ad: () => RU,
-       C: () => AU,
-       Cb: () => lj,
-       Cc: () => mj,
-       Cd: () => YU,
-       Ce: () => Me,
-       Dd: () => rU,
- ... (125 more removed lines; see GitHub link above)
+   43654: (ee, Pe, Ne) => {
+     Ne.r(Pe), Ne.d(Pe, {
+       VenatusHashedEmailId: () => xe,
+       hashEmailForVenatus: () => Qe,
+       normaliseEmailForVenatus: () => se,
+       startVenatusHashedEmailId: () => Re
```

#### 2. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L146-L916` → after: `L11-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L11-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/350.js#L11-L16) · [Before (L146-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/350.js#L146-L916)

```diff
-     const nU = -2147483648,
-       FU = 12,
-       OU = 12,
-       pU = 4095,
-       KU = {
-         Lifeform: 1,
-         Throwable: 2,
-         Mesh: 3,
-         Audio: 4,
-         Item: 5
-       },
-       TU = {
-         Alive: 1,
-         Crouching: 2,
-         OnGround: 4,
-         InFluid: 8,
- ... (755 more removed lines; see GitHub link above)
+     var Me = Ne(1084),
+       qe = Ne(1199),
+       ye = Ne(1802),
+       Ye = Ne(6260),
+       te = Ne(29),
+       le = Ne(1464);
```

#### 3. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L919-L1095` → after: `L19-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/350.js#L19-L21) · [Before (L919-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/350.js#L919-L1095)

```diff
-       return qe.buffer !== UU.buffer && (qe = new Uint8Array(UU.buffer)), qe
-     }
- 
-     function Ae(UU, jU, eU) {
-       const nU = UU.Bu(66, jU, 4);
-       if (nU < 0) return !1;
-       return UU.view.setUint8(nU + 0, eU), !0
-     }
- 
-     function le(UU, jU, eU) {
-       const nU = UU.Bu(67, jU, 4);
-       if (nU < 0) return !1;
-       return UU.view.setUint32(nU + 0, eU, !0), !0
-     }
- 
-     function Je(UU, jU, eU) {
- ... (161 more removed lines; see GitHub link above)
+       const Pe = ee.trim().toLowerCase(),
+         Ne = Pe.lastIndexOf("@");
+       return "gmail.com" !== Pe.slice(Ne + 1) ? Pe : `${Pe.slice(0,Ne).replace(/\+.*$/,"").replaceAll(".","")}@gmail.com`
```

#### 4. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1097-L1270` → after: `L23-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L23-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/350.js#L23-L25) · [Before (L1097-L1270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/350.js#L1097-L1270)

```diff
- 
-     function he(UU, jU, eU, nU) {
-       const FU = UU.Bu(390, jU, 8);
-       if (FU < 0) return !1;
-       const OU = UU.view;
-       return OU.setInt32(FU + 0, eU, !0), OU.setFloat32(FU + 4, nU, !0), !0
-     }
- 
-     function Ve(UU, jU, eU, nU, FU, OU) {
-       const pU = UU.Bu(391, jU, 12);
-       if (pU < 0) return !1;
-       const KU = UU.view;
-       return KU.setFloat32(pU + 0, eU, !0), KU.setFloat32(pU + 4, nU, !0), KU.setUint8(pU + 8, FU), KU.setUint8(pU + 9, OU), !0
-     }
- 
-     function ye(UU, jU, eU) {
- ... (158 more removed lines; see GitHub link above)
+     async function Qe(ee) {
+       const Pe = await crypto.subtle.digest("SHA-256", (new TextEncoder).encode(se(ee)));
+       return (0, Ye.h)(new Uint8Array(Pe))
```

#### 5. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1273-L1419` → after: `L28-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L28-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/350.js#L28-L60) · [Before (L1273-L1419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/350.js#L1273-L1419)

```diff
-       constructor(UU, jU) {
-         this.core = UU, this.afterCall = jU
-       }
-       canModify(UU, jU, eU) {
-         const nU = this.core.P_(UU, jU, eU);
-         return this.afterCall(), nU
-       }
-       terrainBlocked(UU, jU, eU, nU, FU) {
-         const OU = this.core.OjU(UU, jU, eU, nU, FU);
-         return this.afterCall(), OU
-       }
-       qA(UU, jU, eU, nU) {
-         const FU = this.core.vJ(UU, jU, eU, nU);
-         return this.afterCall(), FU
-       }
-       blockData(UU, jU, eU) {
- ... (131 more removed lines; see GitHub link above)
+       constructor(ee, Pe, Ne) {
+         this.firebaseSdk = ee, this.setHashedEmail = Pe, this.clearHashedEmail = Ne, this.sentHash = null, this.latestUpdate = 0
+       }
+       async onLogin(ee) {
+         const Pe = ++this.latestUpdate,
+           Ne = (0, Me.k)(qe.p, ee) ? await this.emailOf(ee) : null,
+           ye = null === Ne ? null : await Qe(Ne);
+         Pe === this.latestUpdate && ye !== this.sentHash && (this.sentHash = ye, null === ye ? this.clearHashedEmail() : this.setHashedEmail(ye))
+       }
+       async emailOf(ee) {
+         var Pe, Ne;
+         const Me = null !== (Pe = await (null === (Ne = await this.firebaseSdk()) || void 0 === Ne ? void 0 : Ne.getCurrentUserEmail(ee))) && void 0 !== Pe ? Pe : null;
+         return null === Me && console.warn(`AD: The ${ee} login has no email to hash for Venatus`), Me
+       }
+     }
+ 
+ ... (17 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/351.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/351.js` (60 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df)

#### 1. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L4-L457` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/351.js#L4) · [Before (L4-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/351.js#L4-L457)

```diff
-   44155: (UU, jU, eU) => {
-     eU.d(jU, {
-       c: () => TU,
-       f: () => KU,
-       g: () => pU
-     });
-     var nU = eU(44159),
-       FU = eU(7964),
-       OU = eU(44166);
- 
-     function pU(UU) {
-       return UU.payloadKind === FU.Bc.Msgpack ? (0, nU.c)(UU.payload) : void 0
-     }
- 
-     function KU(UU, jU) {
-       if (jU.payloadKind === FU.Bc.Bytes || jU.payloadKind === FU.Bc.MsgpackBin) return (0, OU.c)(UU, jU.payload)
- ... (438 more removed lines; see GitHub link above)
+   43666: (ee, Pe, Ne) => {
```

#### 2. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L460-L462` → after: `L7-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L7-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/351.js#L7-L27) · [Before (L460-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/351.js#L460-L462)

```diff
-       A: () => FU,
-       C: () => KU,
-       G: () => lU,
+       $c: () => Me,
+       $d: () => Ge,
+       $f: () => dN,
+       Ad: () => ne,
+       B: () => Re,
+       Bb: () => PN,
+       Bc: () => BP,
+       Be: () => fN,
+       Bf: () => eM,
+       D: () => qP,
+       Dd: () => mP,
+       Df: () => NM,
+       Ec: () => ge,
+       F: () => We,
+       Fb: () => LP,
+       Fc: () => Ce,
+ ... (5 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L464-L466` → after: `L29-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L29-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/351.js#L29-L52) · [Before (L464-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/351.js#L464-L466)

```diff
-       J: () => SU,
-       L: () => RU,
-       P: () => qU,
+       Id: () => Qe,
+       Jb: () => tP,
+       Jc: () => IP,
+       Je: () => AN,
+       Kc: () => MP,
+       Kd: () => uP,
+       Kf: () => SN,
+       Lb: () => qe,
+       Le: () => aN,
+       M: () => ke,
+       Mc: () => xP,
+       Md: () => CP,
+       Nb: () => He,
+       Nc: () => ze,
+       Od: () => oe,
+       Oe: () => vN,
+ ... (8 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L468-L472` → after: `L54-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L54-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/351.js#L54-L77) · [Before (L468-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/351.js#L468-L472)

```diff
-       V: () => NU,
-       Y: () => JU,
-       ab: () => WU,
-       b: () => DU,
-       cb: () => TU,
+       Tb: () => Oe,
+       Tc: () => lP,
+       Td: () => oP,
+       Ue: () => JN,
+       W: () => re,
+       Wb: () => eN,
+       Wc: () => NP,
+       Wf: () => wN,
+       Xb: () => Je,
+       Xd: () => eP,
+       Xe: () => GN,
+       Yd: () => be,
+       Yf: () => EN,
+       Z: () => lM,
+       Zb: () => ae,
+       Zc: () => Ke,
+ ... (8 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L474-L476` → after: `L79-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L79-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/351.js#L79-L104) · [Before (L474-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/351.js#L474-L476)

```diff
-       f: () => aU,
-       h: () => zU,
-       l: () => fU,
+       dd: () => YP,
+       de: () => Fe,
+       e: () => Ye,
+       ed: () => ue,
+       fb: () => cP,
+       fc: () => PP,
+       ff: () => jN,
+       fg: () => hN,
+       g: () => Ze,
+       gb: () => aP,
+       gd: () => he,
+       ge: () => xe,
+       gg: () => UN,
+       ib: () => Ie,
+       ic: () => hP,
+       ie: () => lN,
+ ... (10 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L478` → after: `L106-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L106-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/351.js#L106-L114) · [Before (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/351.js#L478)

```diff
-       o: () => nU,
+       nb: () => Ee,
+       nc: () => ve,
+       nd: () => YN,
+       ne: () => bN,
+       nf: () => DN,
+       oc: () => yP,
+       og: () => IN,
+       pe: () => HN,
+       pf: () => WN,
```

#### 7. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L480` → after: `L116-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L116-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/351.js#L116-L130) · [Before (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/351.js#L480)

```diff
-       s: () => HU,
+       qb: () => MN,
+       qd: () => Se,
+       qg: () => XN,
+       rb: () => qN,
+       rc: () => Xe,
+       rd: () => Ae,
+       re: () => FN,
+       rg: () => CN,
+       sc: () => de,
+       sf: () => zN,
+       t: () => te,
+       te: () => rN,
+       tg: () => RN,
+       u: () => gP,
+       uf: () => YM,
```

#### 8. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L482-L484` → after: `L132-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L132-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/351.js#L132-L144) · [Before (L482-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/351.js#L482-L484)

```diff
-       w: () => wU,
-       y: () => pU,
-       z: () => XU
+       vb: () => Te,
+       vd: () => pe,
+       ve: () => LN,
+       wc: () => QP,
+       wg: () => mN,
+       x: () => Be,
+       xb: () => NN,
+       xf: () => PM,
+       ye: () => iN,
+       yf: () => MM,
+       z: () => fP,
+       zc: () => se,
+       zd: () => Ue
```

#### 9. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L486` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/351.js#L146) · [Before (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/351.js#L486)

```diff
-     const nU = 2,
+     const Me = -2147483648,
```

#### 10. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L488-L503` → after: `L148-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L148-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/351.js#L148-L251) · [Before (L488-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/351.js#L488-L503)

```diff
-       OU = 27,
-       pU = 40,
-       KU = 52,
-       TU = 59,
-       wU = 63,
-       qU = 83,
-       uU = 84,
-       AU = 89,
-       lU = 91,
-       JU = 93,
-       WU = 94,
-       aU = 95,
-       zU = 97,
-       fU = 101,
-       tU = 102,
-       HU = 73,
+       ye = 12,
+       Ye = 4095,
+       te = {
+         Lifeform: 1,
+         Throwable: 2,
+         Mesh: 3,
+         Audio: 4,
+         Item: 5
+       },
+       le = {
+         Alive: 1,
+         Crouching: 2,
+         OnGround: 4,
+         InFluid: 8,
+         Spectating: 16,
+         AttemptingBreak: 32,
+ ... (88 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L505-L512` → after: `L253-L807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L253-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/351.js#L253-L807) · [Before (L505-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/351.js#L505-L512)

```diff
-       RU = 86,
-       LU = 60,
-       SU = 17,
-       cU = 56,
-       NU = 100,
-       XU = 81;
- 
-     function oU(UU, jU) {
+       De = 255,
+       Je = {
+         Off: 0,
+         On: 1,
+         Keep: 2
+       },
+       ve = {
+         AltVeto: 1,
+         AltAction: 2,
+         Click: 3,
+         ChangeBlock: 4,
+         DropItem: 5,
+         Tick: 6,
+         Message: 7,
+         Create: 8,
+         Director: 11
+ ... (539 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L514-L679` → after: `L809-L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L809-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/351.js#L809-L858) · [Before (L514-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/351.js#L514-L679)

```diff
-         case nU:
-           return function(UU) {
-             return {
-               Cj: MU(UU),
-               sj: UU.float(),
-               bj: UU.long()
-             }
-           }(jU);
-         case FU:
-           return function(UU) {
-             return {
-               jU: YU(UU),
-               eU: YU(UU)
-             }
-           }(jU);
-         case OU:
- ... (150 more removed lines; see GitHub link above)
+         case 32:
+           return 4 === Me && (null === (ye = qe.tickEnd) || void 0 === ye || ye.call(qe, HP.tR(Pe, Ne)), !0);
+         case 33:
+           return 12 === Me && (null === (Ye = qe.entitySpawned) || void 0 === Ye || Ye.call(qe, XP.serverId(Pe, Ne), XP.index(Pe, Ne), XP.kind(Pe, Ne)), !0);
+         case 34:
+           return 12 === Me && (null === (te = qe.entityDespawned) || void 0 === te || te.call(qe, XP.serverId(Pe, Ne), XP.index(Pe, Ne), XP.kind(Pe, Ne)), !0);
+         case 39:
+           return !(Me < 20) && (null === (le = qe.changeBlockFail) || void 0 === le || le.call(qe, dP.pos(Pe, Ne, 0), dP.pos(Pe, Ne, 1), dP.pos(Pe, Ne, 2), dP.actual(Pe, Ne), dP.dataLen(Pe, Ne), Ne + 20, Me - 20), !0);
+         case 46:
+           return 0 === Me && (null === (se = qe.changeBlockFailEnd) || void 0 === se || se.call(qe), !0);
+         case 48:
+           return 20 === Me && (null === (Qe = qe.inventoryEvent) || void 0 === Qe || Qe.call(qe, VP.what(Pe, Ne), VP.value(Pe, Ne), VP.pos(Pe, Ne, 0), VP.pos(Pe, Ne, 1), VP.pos(Pe, Ne, 2), VP.block(Pe, Ne)), !0);
+         case 49:
+           return 4 === Me && (null === (xe = qe.heldItemChanged) || void 0 === xe || xe.call(qe, FP.item(Pe, Ne), FP.slot(Pe, Ne)), !0);
+         case 50:
+           return 16 === Me && (null === (Re = qe.shotDamage) || void 0 === Re || Re.call(qe, SP.target(Pe, Ne), SP.damage(Pe, Ne), SP.distance(Pe, Ne), SP.crit(Pe, Ne)), !0);
+ ... (34 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L681` → after: `L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/351.js#L860) · [Before (L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/351.js#L681)

```diff
-           throw new Error(`no reader for to-client message ${UU}`)
+           return !1
```

#### 14. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L684-L688` → after: `L863-L991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L863-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/351.js#L863-L991) · [Before (L684-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/351.js#L684-L688)

```diff
- 
-     function EU(UU) {
-       return {
-         entityName: UU.str()
-       }
+     const sN = {
+       SetChunkAddDistance: 2,
+       WatchEntityInfo: 66,
+       EventResync: 67,
+       WatchPromptPick: 68,
+       SetLocalDbId: 69,
+       SetAltVeto: 128,
+       EnchantOfferRequest: 130,
+       ClearPickupDelay: 131,
+       SyncOpMarker: 132,
+       SetHooks: 133,
+       SetPublicLobby: 144,
+       ClickCodeBlock: 145,
+       Send: 256,
+       Leave: 257,
+       SetPaused: 258,
+ ... (113 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L691-L693` → after: `L994-L997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L994-L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/351.js#L994-L997) · [Before (L691-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/351.js#L691-L693)

```diff
-     function BU(UU) {
-       const jU = UU.index(4);
-       return 0 === jU ? UU.str() : 1 === jU ? UU.long() : 2 === jU ? UU.bool() : EU(UU)
+     function ZN(ee, Pe, Ne) {
+       const Me = ee.bx(258, Pe, 4);
+       if (Me < 0) return !1;
+       return ee.view.setUint8(Me + 0, Ne), !0
```

#### 16. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L696-L699` → after: `L1000-L1007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR1000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L1000-L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/351.js#L1000-L1007) · [Before (L696-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/351.js#L696-L699)

```diff
-     function ZU(UU) {
-       return 0 === UU.index(2) ? null : function(UU) {
-         return UU.map(BU)
-       }(UU)
+     function jN(ee, Pe, Ne, Me, qe, ye, Ye, te, le) {
+       const se = ee.bx(320, Pe, 48 + le.length);
+       if (se < 0) return !1;
+       const Qe = ee.view;
+       Qe.setUint32(se + 0, Ne, !0), Qe.setUint16(se + 4, Me, !0), Qe.setUint16(se + 6, qe, !0), Qe.setUint32(se + 8, ye, !0);
+       for (let xe = 0; xe < 3; xe++) Qe.setFloat64(se + 12 + 8 * xe, Ye[xe], !0);
+       for (let xe = 0; xe < 3; xe++) Qe.setFloat32(se + 36 + 4 * xe, te[xe], !0);
+       return xN(Qe).set(le, Qe.byteOffset + se + 48), !0
```

#### 17. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L702-L706` → after: `L1010-L1017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR1010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L1010-L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/351.js#L1010-L1017) · [Before (L702-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/351.js#L702-L706)

```diff
-     function rU(UU) {
-       return {
-         translationKey: UU.str(),
-         params: ZU(UU)
-       }
+     function KN(ee, Pe, Ne, Me, qe, ye, Ye, te, le) {
+       const se = ee.bx(321, Pe, 48 + le.length);
+       if (se < 0) return !1;
+       const Qe = ee.view;
+       Qe.setUint32(se + 0, Ne, !0), Qe.setInt32(se + 4, Me, !0), Qe.setUint16(se + 8, qe, !0), Qe.setUint16(se + 10, ye, !0);
+       for (let xe = 0; xe < 3; xe++) Qe.setFloat64(se + 12 + 8 * xe, Ye[xe], !0);
+       for (let xe = 0; xe < 3; xe++) Qe.setFloat32(se + 36 + 4 * xe, te[xe], !0);
+       return xN(Qe).set(le, Qe.byteOffset + se + 48), !0
```

#### 18. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L709-L710` → after: `L1020-L1027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR1020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L1020-L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/351.js#L1020-L1027) · [Before (L709-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/351.js#L709-L710)

```diff
-     function YU(UU) {
-       return 0 === UU.index(2) ? null : UU.str()
+     function zN(ee, Pe, Ne, Me, qe, ye, Ye) {
+       const te = ee.bx(322, Pe, 44 + Ye.length);
+       if (te < 0) return !1;
+       const le = ee.view;
+       le.setUint32(te + 0, Ne, !0), le.setUint32(te + 4, Me, !0);
+       for (let se = 0; se < 3; se++) le.setFloat64(te + 8 + 8 * se, qe[se], !0);
+       for (let se = 0; se < 3; se++) le.setFloat32(te + 32 + 4 * se, ye[se], !0);
+       return xN(le).set(Ye, le.byteOffset + te + 44), !0
```

#### 19. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L713-L720` → after: `L1030-L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR1030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L1030-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/351.js#L1030-L1033) · [Before (L713-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/351.js#L713-L720)

```diff
-     function IU(UU) {
-       return 0 === UU.index(2) ? null : function(UU) {
-         return {
-           color: YU(UU),
-           colour: YU(UU),
-           fontSize: YU(UU)
-         }
-       }(UU)
+     function WN(ee, Pe, Ne) {
+       const Me = ee.bx(323, Pe, 4);
+       if (Me < 0) return !1;
+       return ee.view.setUint32(Me + 0, Ne, !0), !0
```

#### 20. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L723-L727` → after: `L1036-L1042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR1036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L1036-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/351.js#L1036-L1042) · [Before (L723-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/351.js#L723-L727)

```diff
-     function GU(UU) {
-       return {
-         icon: UU.str(),
-         style: IU(UU)
-       }
+     function kN(ee, Pe, Ne, Me, qe, ye) {
+       const Ye = ee.bx(324, Pe, 32 + ye.length);
+       if (Ye < 0) return !1;
+       const te = ee.view;
+       te.setUint32(Ye + 0, Ne, !0), te.setUint32(Ye + 4, Me, !0);
+       for (let le = 0; le < 3; le++) te.setFloat64(Ye + 8 + 8 * le, qe[le], !0);
+       return xN(te).set(ye, te.byteOffset + Ye + 32), !0
```

#### 21. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L730-L738` → after: `L1045-L1046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR1045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L1045-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/351.js#L1045-L1046) · [Before (L730-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/351.js#L730-L738)

```diff
-     function hU(UU) {
-       const jU = UU.index(3);
-       return 0 === jU ? {
-         string: UU.str()
-       } : 1 === jU ? {
-         styledEntityName: EU(UU)
-       } : {
-         styledTranslatedText: rU(UU)
-       }
+     function DN(ee, Pe) {
+       return !(ee.bx(325, Pe, 0) < 0)
```

#### 22. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L741-L743` → after: `L1049-L1053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR1049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L1049-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/351.js#L1049-L1053) · [Before (L741-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/351.js#L741-L743)

```diff
-     function VU(UU) {
-       const jU = UU.index(3);
-       return 0 === jU ? null : 1 === jU ? UU.str() : UU.long()
+     function JN(ee, Pe, Ne, Me, qe, ye) {
+       const Ye = ee.bx(384, Pe, 16);
+       if (Ye < 0) return !1;
+       const te = ee.view;
+       return te.setUint32(Ye + 0, Ne, !0), te.setUint32(Ye + 4, Me, !0), te.setFloat32(Ye + 8, qe, !0), te.setFloat32(Ye + 12, ye, !0), !0
```

#### 23. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L746-L747` → after: `L1056-L1062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR1056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L1056-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/351.js#L1056-L1062) · [Before (L746-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/351.js#L746-L747)

```diff
-     function yU(UU) {
-       return 0 === UU.index(2) ? null : UU.float()
+     function vN(ee, Pe, Ne, Me, qe, ye, Ye) {
+       const te = ee.bx(385, Pe, 36 + Ye.length);
+       if (te < 0) return !1;
+       const le = ee.view;
+       le.setUint32(te + 0, Ne, !0), le.setUint32(te + 4, Me, !0);
+       for (let se = 0; se < 3; se++) le.setFloat64(te + 8 + 8 * se, qe[se], !0);
+       return le.setUint32(te + 32, ye, !0), xN(le).set(Ye, le.byteOffset + te + 36), !0
```

#### 24. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L750-L760` → after: `L1065-L1072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR1065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L1065-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/351.js#L1065-L1072) · [Before (L750-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/351.js#L750-L760)

```diff
-     function iU(UU) {
-       return 0 === UU.index(2) ? null : function(UU) {
-         return {
-           color: YU(UU),
-           colour: YU(UU),
-           fontWeight: VU(UU),
-           fontStyle: YU(UU),
-           fontSize: YU(UU),
-           opacity: yU(UU)
-         }
-       }(UU)
+     function pN(ee, Pe, Ne, Me, qe, ye, Ye, te, le) {
+       const se = ee.bx(386, Pe, 56 + le.length);
+       if (se < 0) return !1;
+       const Qe = ee.view;
+       Qe.setUint32(se + 0, Ne, !0), Qe.setUint8(se + 4, Me);
+       for (let xe = 0; xe < 4; xe++) Qe.setFloat32(se + 8 + 4 * xe, qe[xe], !0);
+       for (let xe = 0; xe < 3; xe++) Qe.setFloat64(se + 24 + 8 * xe, ye[xe], !0);
+       return Qe.setUint32(se + 48, Ye, !0), Qe.setUint32(se + 52, te, !0), xN(Qe).set(le, Qe.byteOffset + se + 56), !0
```

#### 25. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L763-L768` → after: `L1075-L1084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR1075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L1075-L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/351.js#L1075-L1084) · [Before (L763-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/351.js#L763-L768)

```diff
-     function gU(UU) {
-       return {
-         str: hU(UU),
-         style: iU(UU),
-         clickableUrl: YU(UU)
-       }
+     function AN(ee, Pe, Ne, Me, qe, ye, Ye, te, le) {
+       const se = ee.bx(387, Pe, 56);
+       if (se < 0) return !1;
+       const Qe = ee.view;
+       Qe.setUint32(se + 0, Ne, !0), Qe.setUint16(se + 4, Me, !0), Qe.setUint8(se + 6, qe);
+       for (let xe = 0; xe < 3; xe++) Qe.setFloat64(se + 8 + 8 * xe, ye[xe], !0);
+       for (let xe = 0; xe < 2; xe++) Qe.setFloat32(se + 32 + 4 * xe, Ye[xe], !0);
+       Qe.setFloat32(se + 40, te, !0);
+       for (let xe = 0; xe < 3; xe++) Qe.setFloat32(se + 44 + 4 * xe, le[xe], !0);
+       return !0
```

#### 26. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L771-L772` → after: `L1087-L1090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR1087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L1087-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/351.js#L1087-L1090) · [Before (L771-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/351.js#L771-L772)

```diff
-     function QU(UU) {
-       return UU.str()
+     function nN(ee, Pe, Ne) {
+       const Me = ee.bx(388, Pe, 4);
+       if (Me < 0) return !1;
+       return ee.view.setUint32(Me + 0, Ne, !0), !0
```

#### 27. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L775-L776` → after: `L1093-L1097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR1093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L1093-L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/351.js#L1093-L1097) · [Before (L775-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/351.js#L775-L776)

```diff
-     function CU(UU) {
-       return UU.fu(QU)
+     function UN(ee, Pe, Ne, Me) {
+       const qe = ee.bx(389, Pe, 8);
+       if (qe < 0) return !1;
+       const ye = ee.view;
+       return ye.setInt32(qe + 0, Ne, !0), ye.setFloat32(qe + 4, Me, !0), !0
```

#### 28. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L779-L780` → after: `L1100-L1104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR1100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L1100-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/351.js#L1100-L1104) · [Before (L779-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/351.js#L779-L780)

```diff
-     function mU(UU) {
-       return 0 === UU.index(2) ? null : CU(UU)
+     function wN(ee, Pe, Ne, Me) {
+       const qe = ee.bx(390, Pe, 8);
+       if (qe < 0) return !1;
+       const ye = ee.view;
+       return ye.setInt32(qe + 0, Ne, !0), ye.setFloat32(qe + 4, Me, !0), !0
```

#### 29. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L783-L791` → after: `L1107-L1111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR1107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L1107-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/351.js#L1107-L1111) · [Before (L783-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/351.js#L783-L791)

```diff
-     function kU(UU) {
-       return {
-         type: UU.str(),
-         progress: UU.float(),
-         width: YU(UU),
-         height: YU(UU),
-         colours: mU(UU),
-         backgroundColour: YU(UU)
-       }
+     function EN(ee, Pe, Ne, Me, qe, ye) {
+       const Ye = ee.bx(391, Pe, 12);
+       if (Ye < 0) return !1;
+       const te = ee.view;
+       return te.setFloat32(Ye + 0, Ne, !0), te.setFloat32(Ye + 4, Me, !0), te.setUint8(Ye + 8, qe), te.setUint8(Ye + 9, ye), !0
```

#### 30. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L794-L799` → after: `L1114-L1117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR1114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L1114-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/351.js#L1114-L1117) · [Before (L794-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/351.js#L794-L799)

```diff
-     function sU(UU) {
-       return {
-         type: UU.str(),
-         action: UU.str(),
-         style: iU(UU)
-       }
+     function TN(ee, Pe, Ne) {
+       const Me = ee.bx(392, Pe, 4);
+       if (Me < 0) return !1;
+       return ee.view.setUint32(Me + 0, Ne, !0), !0
```

#### 31. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L802-L818` → after: `L1120-L1124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR1120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L1120-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/351.js#L1120-L1124) · [Before (L802-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/351.js#L802-L818)

```diff
-     function bU(UU) {
-       const jU = UU.index(7);
-       return 0 === jU ? {
-         string: UU.str()
-       } : 1 === jU ? {
-         entityName: EU(UU)
-       } : 2 === jU ? {
-         translatedText: rU(UU)
-       } : 3 === jU ? {
-         styledIcon: GU(UU)
-       } : 4 === jU ? {
-         mj: gU(UU)
-       } : 5 === jU ? {
-         styledProgressBar: kU(UU)
-       } : {
-         styledKeyBinding: sU(UU)
- ... (1 more removed lines; see GitHub link above)
+     function oN(ee, Pe, Ne, Me, qe) {
+       const ye = ee.bx(393, Pe, 12);
+       if (ye < 0) return !1;
+       const Ye = ee.view;
+       return Ye.setUint32(ye + 0, Ne, !0), Ye.setUint16(ye + 4, Me, !0), Ye.setFloat32(ye + 8, qe, !0), !0
```

#### 32. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L821-L822` → after: `L1127-L1135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR1127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L1127-L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/351.js#L1127-L1135) · [Before (L821-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/351.js#L821-L822)

```diff
-     function MU(UU) {
-       return UU.fu(bU)
+     function gN(ee, Pe, Ne, Me, qe, ye, Ye, te, le, se, Qe, xe, Re) {
+       const Le = ee.bx(394, Pe, 60 + Re.length);
+       if (Le < 0) return !1;
+       const me = ee.view;
+       me.setUint32(Le + 0, Ne, !0), me.setUint16(Le + 4, Me, !0), me.setUint8(Le + 6, qe), me.setUint8(Le + 7, ye);
+       for (let he = 0; he < 3; he++) me.setFloat64(Le + 8 + 8 * he, Ye[he], !0);
+       me.setFloat32(Le + 32, te, !0), me.setInt32(Le + 36, le, !0);
+       for (let he = 0; he < 3; he++) me.setFloat32(Le + 40 + 4 * he, se[he], !0);
+       return me.setFloat32(Le + 52, Qe, !0), me.setFloat32(Le + 56, xe, !0), xN(me).set(Re, me.byteOffset + Le + 60), !0
```

#### 33. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L826-L827` → after: `L1138-L1141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR1138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L1138-L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/351.js#L1138-L1141) · [Before (L826-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/351.js#L826-L827)

```diff
-     function vU(UU) {
-       return xU[UU.index(5)]
+     function GN(ee, Pe, Ne) {
+       const Me = ee.bx(398, Pe, 4);
+       if (Me < 0) return !1;
+       return ee.view.setUint32(Me + 0, Ne, !0), !0
```

#### 34. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L830-L831` → after: `L1144-L1148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR1144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L1144-L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/351.js#L1144-L1148) · [Before (L830-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/351.js#L830-L831)

```diff
-     function PU(UU) {
-       return 0 === UU.index(2) ? null : UU.double()
+     function rN(ee, Pe, Ne, Me, qe) {
+       const ye = ee.bx(399, Pe, 12);
+       if (ye < 0) return !1;
+       const Ye = ee.view;
+       return Ye.setUint32(ye + 0, Ne, !0), Ye.setUint32(ye + 4, Me, !0), Ye.setFloat32(ye + 8, qe, !0), !0
```

#### 35. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L834-L846` → after: `L1151-L1156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR1151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L1151-L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/351.js#L1151-L1156) · [Before (L834-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/351.js#L834-L846)

```diff
-     function dU(UU) {
-       return 0 === UU.index(2) ? null : function(UU) {
-         return {
-           dj: PU(UU),
-           Ue: UU.double(),
-           je: UU.double(),
-           ee: UU.bool(),
-           description: MU(UU),
-           ne: UU.str(),
-           scale: PU(UU),
-           rotation: PU(UU)
-         }
-       }(UU)
+     function BN(ee, Pe, Ne) {
+       const Me = ee.bx(400, Pe, 128);
+       if (Me < 0) return !1;
+       const qe = ee.view;
+       for (let ye = 0; ye < 32; ye++) qe.setFloat32(Me + 0 + 4 * ye, Ne[ye], !0);
+       return !0
```

#### 36. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L849-L850` → after: `L1159-L1162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR1159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L1159-L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/351.js#L1159-L1162) · [Before (L849-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/351.js#L849-L850)

```diff
-     function Uj(UU) {
-       return 0 === UU.index(2) ? null : UU.bool()
+     function CN(ee, Pe, Ne) {
+       const Me = ee.bx(448, Pe, 4);
+       if (Me < 0) return !1;
+       return ee.view.setFloat32(Me + 0, Ne, !0), !0
```

#### 37. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L853-L864` → after: `L1165-L1170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR1165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L1165-L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/351.js#L1165-L1170) · [Before (L853-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/351.js#L853-L864)

```diff
-     function jj(UU) {
-       return 0 === UU.index(2) ? null : function(UU) {
-         return {
-           Oe: UU.double(),
-           icon: UU.str(),
-           label: MU(UU),
-           pe: UU.bool(),
-           scale: PU(UU),
-           rotation: PU(UU),
-           Ke: Uj(UU)
-         }
-       }(UU)
+     function fN(ee, Pe, Ne, Me) {
+       const qe = ee.bx(450, Pe, 12);
+       if (qe < 0) return !1;
+       const ye = ee.view;
+       for (let Ye = 0; Ye < 2; Ye++) ye.setFloat32(qe + 0 + 4 * Ye, Ne[Ye], !0);
+       return ye.setUint8(qe + 8, Me), !0
```

#### 38. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L867-L882` → after: `L1173-L1177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR1173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L1173-L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/351.js#L1173-L1177) · [Before (L867-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/351.js#L867-L882)

```diff
-     function ej(UU) {
-       return 0 === UU.index(2) ? null : function(UU) {
-         return {
-           dj: PU(UU),
-           qe: UU.double(),
-           ue: UU.double(),
-           Ae: UU.double(),
-           gravity: UU.double(),
-           Je: UU.double(),
-           ae: UU.double(),
-           ze: UU.double(),
-           ee: UU.bool(),
-           description: MU(UU),
-           icon: YU(UU)
-         }
-       }(UU)
+     function IN(ee, Pe, Ne, Me) {
+       const qe = ee.bx(452, Pe, 8);
+       if (qe < 0) return !1;
+       const ye = ee.view;
+       return ye.setFloat32(qe + 0, Ne, !0), ye.setUint8(qe + 4, Me), !0
```

#### 39. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L885-L895` → after: `L1180-L1184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR1180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L1180-L1184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/351.js#L1180-L1184) · [Before (L885-L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/351.js#L885-L895)

```diff
-     function nj(UU) {
-       return 0 === UU.index(2) ? null : function(UU) {
-         return {
-           speed: UU.double(),
-           te: UU.double(),
-           label: MU(UU),
-           icon: YU(UU),
-           scale: PU(UU),
-           rotation: PU(UU)
-         }
-       }(UU)
+     function iN(ee, Pe, Ne, Me, qe) {
+       const ye = ee.bx(454, Pe, 4);
+       if (ye < 0) return !1;
+       const Ye = ee.view;
+       return Ye.setUint8(ye + 0, Ne), Ye.setUint8(ye + 1, Me), Ye.setUint8(ye + 2, qe), !0
```

#### 40. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L898-L899` → after: `L1187-L1192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR1187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L1187-L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/351.js#L1187-L1192) · [Before (L898-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/351.js#L898-L899)

```diff
-     function Fj(UU) {
-       return 0 === UU.index(2) ? null : UU.long()
+     function ON(ee, Pe, Ne, Me) {
+       const qe = ee.bx(455, Pe, 40);
+       if (qe < 0) return !1;
+       const ye = ee.view;
+       for (let Ye = 0; Ye < 9; Ye++) ye.setInt32(qe + 0 + 4 * Ye, Ne[Ye], !0);
+       return ye.setUint32(qe + 36, Me, !0), !0
```

#### 41. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L902-L912` → after: `L1195-L1199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR1195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L1195-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/351.js#L1195-L1199) · [Before (L902-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/351.js#L902-L912)

```diff
-     function Oj(UU) {
-       return 0 === UU.index(2) ? null : function(UU) {
-         return {
-           De: UU.long(),
-           Re: UU.double(),
-           Le: UU.double(),
-           Se: Fj(UU),
-           label: MU(UU),
-           icon: YU(UU)
-         }
-       }(UU)
+     function cN(ee, Pe, Ne, Me) {
+       const qe = ee.bx(456, Pe, 8);
+       if (qe < 0) return !1;
+       const ye = ee.view;
+       return ye.setFloat32(qe + 0, Ne, !0), ye.setUint8(qe + 4, Me), !0
```

#### 42. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L915-L923` → after: `L1202-L1208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR1202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L1202-L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/351.js#L1202-L1208) · [Before (L915-L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/351.js#L915-L923)

```diff
-     function pj(UU) {
-       return {
-         type: vU(UU),
-         progressBar: dU(UU),
-         timedClick: jj(UU),
-         gravityBar: ej(UU),
-         precisionBar: nj(UU),
-         rhythmClick: Oj(UU)
-       }
+     function aN(ee, Pe, Ne, Me, qe) {
+       const ye = ee.bx(457, Pe, 16);
+       if (ye < 0) return !1;
+       const Ye = ee.view;
+       for (let te = 0; te < 3; te++) Ye.setInt32(ye + 0 + 4 * te, Ne[te], !0);
+       for (let te = 0; te < 3; te++) Ye.setInt8(ye + 12 + 1 * te, Me[te]);
+       return Ye.setUint8(ye + 15, qe), !0
```

#### 43. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L927-L930` → after: `L1211-L1216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR1211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L1211-L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/351.js#L1211-L1216) · [Before (L927-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/351.js#L927-L930)

```diff
-     function Tj(UU) {
-       return 0 === UU.index(2) ? null : function(UU) {
-         return Kj[UU.index(2)]
-       }(UU)
+     function bN(ee, Pe, Ne, Me) {
+       const qe = ee.bx(458, Pe, 16);
+       if (qe < 0) return !1;
+       const ye = ee.view;
+       for (let Ye = 0; Ye < 3; Ye++) ye.setFloat32(qe + 0 + 4 * Ye, Ne[Ye], !0);
+       return ye.setFloat32(qe + 12, Me, !0), !0
```

#### 44. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L933-L934` → after: `L1219-L1223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR1219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L1219-L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/351.js#L1219-L1223) · [Before (L933-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/351.js#L933-L934)

```diff
-     function wj(UU) {
-       return UU.float()
+     function eM(ee, Pe, Ne, Me) {
+       const qe = ee.bx(530, Pe, 4 + Me.length);
+       if (qe < 0) return !1;
+       const ye = ee.view;
+       return ye.setUint8(qe + 0, Ne), xN(ye).set(Me, ye.byteOffset + qe + 4), !0
```

#### 45. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L937-L938` → after: `L1226-L1230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR1226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L1226-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/351.js#L1226-L1230) · [Before (L937-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/351.js#L937-L938)

```diff
-     function qj(UU) {
-       return UU.fu(wj)
+     function PM(ee, Pe, Ne, Me, qe, ye) {
+       const Ye = ee.bx(531, Pe, 12 + ye.length);
+       if (Ye < 0) return !1;
+       const te = ee.view;
+       return te.setFloat32(Ye + 0, Ne, !0), te.setFloat32(Ye + 4, Me, !0), te.setUint32(Ye + 8, qe, !0), xN(te).set(ye, te.byteOffset + Ye + 12), !0
```
