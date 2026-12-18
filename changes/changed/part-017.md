# Changed — Bundle Modifications Report (Part 017 / 129)

- **Updated at**: `2026-12-19T01:32 JST`
- **Part**: `17 / 129` (**369** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 016](part-016.md) · [Part 018 →](part-018.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/127.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50 · continued)

- **File**: `bundles/bloxd.io/chunks/js/127.js` (2815 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009)

#### 794. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L6687-L6689` → after: `L7244-L7246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7244-L7246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7244-L7246) · [Before (L6687-L6689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L6687-L6689)

```diff
-                 const FU = eU.PnU.aShaderPackItem,
-                   OU = (0, aU.g)(nU),
-                   pU = `nodeAttachment|${eU.name}|${eU.uniqueId}|${OU}`;
+                 const qe = Ne.Rqe.aShaderPackItem,
+                   ye = (0, ue.k)(Me),
+                   Ye = `nodeAttachment|${Ne.name}|${Ne.uniqueId}|${ye}`;
```

#### 795. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L6691-L6692` → after: `L7248-L7249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7248-L7249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7248-L7249) · [Before (L6691-L6692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L6691-L6692)

```diff
-                   const KU = eU.clone(`thinNodeAttachment_${eU.name}|${OU}`, null);
-                   KU.makeGeometryUnique(), nU && (KU.sideOrientation = AU.d.ClockWiseSideOrientation), jU.newObjectType(pU, KU, {
+                   const te = Ne.clone(`thinNodeAttachment_${Ne.name}|${ye}`, null);
+                   te.makeGeometryUnique(), Me && (te.sideOrientation = Re.b.ClockWiseSideOrientation), Pe.newObjectType(Ye, te, {
```

#### 796. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L6695-L6696` → after: `L7252-L7253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7252-L7253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7252-L7253) · [Before (L6695-L6696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L6695-L6696)

```diff
-                     strides: FU ? EU : oU
-                   }), jU.setPickableForType(pU, !1), UU.hu.vOU(KU)
+                     strides: qe ? De : ke
+                   }), Pe.setPickableForType(Ye, !1), ee.yR.hYe(te)
```

#### 797. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L6701` → after: `L7258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7258) · [Before (L6701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L6701)

```diff
-               }(UU, jU, eU.oeU, cU(pU, OU));
+               }(ee, Pe, Ne.BNe, Ke(Ye, ye));
```

#### 798. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L6708` → after: `L7265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7265) · [Before (L6708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L6708)

```diff
-           rM: hU
+           eC: we
```

#### 799. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L6711-L6713` → after: `L7268-L7270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7268-L7270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7268-L7270) · [Before (L6711-L6713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L6711-L6713)

```diff
-         GU && !GU.Qv() && (! function(UU, jU, eU, nU) {
-           (0, uU.l)(jU, eU[0], eU[1], eU[2]), jU.rotation.set(nU[0], nU[1], nU[2])
-         }(UU.hu, GU, pU, KU), TU.attachTransformNode(GU, wU, qU))
+         Ue && !Ue.zC() && (! function(ee, Pe, Ne, Me) {
+           (0, xe.o)(Pe, Ne[0], Ne[1], Ne[2]), Pe.rotation.set(Me[0], Me[1], Me[2])
+         }(ee.yR, Ue, Ye, te), le.attachTransformNode(Ue, se, Qe))
```

#### 800. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L6718` → after: `L7275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7275) · [Before (L6718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L6718)

```diff
-       return !jU.has(eU.parentThinObjectId) || (0, tU.b)(UU).getAttachmentGeneration(eU.clientifiedAttachToEId, eU.jp) !== eU.generation
+       return !Pe.has(Ne.parentThinObjectId) || (0, de.e)(ee).getAttachmentGeneration(Ne.clientifiedAttachToEId, Ne.dq) !== Ne.generation
```

#### 801. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L6726` → after: `L7283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7283) · [Before (L6726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L6726)

```diff
-       return new FU.h(jU ? -UU.x : UU.x, UU.y, UU.z)
+       return new qe.k(Pe ? -ee.x : ee.x, ee.y, ee.z)
```

#### 802. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L6730` → after: `L7287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7287) · [Before (L6730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L6730)

```diff
-       return (0, aU.e)(UU.x * UU.y * UU.z < 0, jU)
+       return (0, ue.g)(ee.x * ee.y * ee.z < 0, Pe)
```

#### 803. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L6738-L6739` → after: `L7295-L7296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7295-L7296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7295-L7296) · [Before (L6738-L6739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L6738-L6739)

```diff
-         np: wU,
-         Fp: uU,
+         Fq: se,
+         Sq: xe,
```

#### 804. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L6742` → after: `L7299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7299) · [Before (L6742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L6742)

```diff
-       XU(jU, eU, wU, uU), jU.setScale(eU, nU.x, nU.y, nU.z), jU.attachThinObject(eU, KU, TU), jU.set(eU, "aOpacity", (0, WU.e)(UU, AU)), jU.set(eU, "aLightLevels", null !== (OU = null === (pU = UU.OE.TKU(AU)) || void 0 === pU ? void 0 : pU._lightLevels) && void 0 !== OU ? OU : qU … [truncated]
+       We(Pe, Ne, se, xe), Pe.setScale(Ne, Me.x, Me.y, Me.z), Pe.attachThinObject(Ne, te, le), Pe.set(Ne, "aOpacity", (0, he.b)(ee, Re)), Pe.set(Ne, "aLightLevels", null !== (ye = null === (Ye = ee.pW.vte(Re)) || void 0 === Ye ? void 0 : Ye._lightLevels) && void 0 !== ye ? ye : Qe … [truncated]
```

#### 805. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L6748` → after: `L7305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7305) · [Before (L6748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L6748)

```diff
-       const UU = (0, lU.h)();
+       const ee = (0, Le.g)();
```

#### 806. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L6750-L6756` → after: `L7307-L7313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7307-L7313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7307-L7313) · [Before (L6750-L6756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L6750-L6756)

```diff
-           jp: eU
-         }] of(0, tU.b)(UU).iterateAttachments()) DU(UU, {
-         Up: jU,
-         jp: eU,
-         ep: null,
-         np: [0, 0, 0],
-         Fp: [0, 0, 0]
+           dq: Ne
+         }] of(0, de.e)(ee).iterateAttachments()) Fe(ee, {
+         Xq: Pe,
+         dq: Ne,
+         Vq: null,
+         Fq: [0, 0, 0],
+         Sq: [0, 0, 0]
```

#### 807. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L6768-L6771` → after: `L7325-L7328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7325-L7328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7325-L7328) · [Before (L6768-L6771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L6768-L6771)

```diff
-     eU(15);
-     var BU = eU(22),
-       ZU = eU(45088);
-     eU(45529);
+     Ne(23);
+     var Je = Ne(29),
+       ve = Ne(44619);
+     Ne(45032);
```

#### 808. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L6773-L6776` → after: `L7330-L7333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7330-L7333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7330-L7333) · [Before (L6773-L6776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L6773-L6776)

```diff
-     var YU = eU(1827),
-       IU = eU(1475),
-       GU = eU(1538);
-     eU(45501), eU(13095);
+     var Ae = Ne(1818),
+       ne = Ne(1464),
+       Ue = Ne(1541);
+     Ne(45010), Ne(12884);
```

#### 809. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L6778-L6793` → after: `L7335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7335) · [Before (L6778-L6793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L6778-L6793)

```diff
-     const sU = [2, 0, 1, "h", 56, "a", "i", "g", "e", "f", 4, 8, 255, "length", "b", 231, 121, 133, "undefined", 128, void 0, "d", 100, 63, 6, "fromCodePoint", 7, 12, "push", 45, 16, 73, 91, 183, 113, 8191, 88, 13, 14, "c", 62, 3, 104, 9, 243, null, 114, 115, 116, 117, "te", 125, … [truncated]
- 
-     function bU(...UU) {
-       return UU[sU[13]] = sU[2], typeof hU[UU[sU[1]]] === sU[18] ? hU[UU[sU[1]]] = function(...UU) {
-         for (vU(UU[sU[13]] = sU[2], UU[sU[5]] = 'Acgn,=Y;|lWUM6FH#BS/OiJky79I+)Gbp8u[aC`2d>]jv{%f"mtrPz$hQoXE~VK4e&NRwT}L1:(5Z?Dq!x3@^*0<s._', UU[sU[0]] = "" + (UU[sU[1]] || ""), UU[sU[4]] = UU[sU[0]].length, UU[sU[10]] = [], UU[sU[8]] = sU[1], UU[sU[9]] = sU[1], UU[sU[7]] = -sU[ … [truncated]
-           if (UU[sU[6]] = UU[sU[5]].indexOf(UU[sU[0]][UU[sU[3]]]), UU[sU[6]] !== -sU[2])
-             if (UU[sU[7]] < sU[1]) UU[sU[7]] = UU[sU[6]];
-             else {
-               vU(UU[sU[7]] += UU[sU[6]] * sU[32], UU[sU[8]] |= UU[sU[7]] << UU[sU[9]], UU[sU[9]] += (UU[sU[7]] & sU[35]) > sU[36] ? sU[37] : sU[38]);
-               do {
-                 vU(UU[sU[10]].push(UU[sU[8]] & sU[12]), UU[sU[8]] >>= sU[11], UU[sU[9]] -= sU[11])
-               } while (UU[sU[9]] > sU[26]);
-               UU[sU[7]] = -sU[2]
-             } return UU[sU[7]] > -sU[2] && UU[sU[10]].push((UU[sU[8]] | UU[sU[7]] << UU[sU[9]]) & sU[12]), MU(UU[sU[10]])
-       }(VU[UU[sU[1]]]) : hU[UU[sU[1]]]
-     }
+     const fe = ["b", 0, 1, 8, "c", "a", "i", "e", "f", "d", 255, "length", "undefined", void 0, 99, 2, 63, 6, "fromCodePoint", 7, 12, "push", 3, 4, 5, !1, 249, !0, 162, 149, 159, 91, 119, 8191, 88, 13, 14, 153, 143, 225, "h", 9, 203, "g", 10, 23, 142, 79, 94, 198, 213, 70, 60, 12 … [truncated]
```

#### 810. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L6796` → after: `L7338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7338) · [Before (L6796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L6796)

```diff
-       return UU[sU[13]] = sU[2], typeof iU !== sU[18] && iU ? (new iU).decode(new gU(UU[sU[1]])) : typeof QU !== sU[18] && QU ? QU.from(UU[sU[1]]).toString("utf-8") : kU(UU[sU[1]])
+       return ee[fe[11]] = fe[2], typeof oe !== fe[12] && oe ? (new oe).decode(new ge(ee[fe[1]])) : typeof Ge !== fe[12] && Ge ? Ge.from(ee[fe[1]]).toString("utf-8") : Ce(ee[fe[1]])
```

#### 811. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L6804-L6866` → after: `L7346-L7379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7346-L7379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7346-L7379) · [Before (L6804-L6866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L6804-L6866)

```diff
-     vU(hU = {}, VU = ["hkihkt?TxH0)[`7k+LLYo}0%O$>E(7D9]kR)Q%/>MBh;YVV[y~+;", "/Lfl]:j4sXUqA#tdI(}+(a`GD|4+MHl", "ud<mkEJyNH@}5LbGSrymY(aP8$z", 'H93|=a*q@oe!4n!2}"^(jQ}PU&4Pc', '>kgI=xzk>O+T7xW`"L=(}zzf1Ou', "i4=bd5g!9O}[@96O79Z)IdKgjK[y+L*I:Qc", 'nHB$M@"d;', ".F`,1hK!vFyZo~~][kg … [truncated]
-       vU(UU[sU[13]] = sU[1], UU[sU[5]] = [function() {
-         return globalThis
-       }, function() {
-         return global
-       }, function() {
-         return window
-       }, function() {
-         return new Function("return this")()
-       }], UU[sU[14]] = sU[20], UU[-sU[15]] = []);
-       try {
-         vU(UU[sU[14]] = Object, UU[-sU[15]][sU[28]]("".__proto__.constructor.name))
-       } catch (VU) {}
-       UU: for (UU[-sU[16]] = sU[1]; UU[-sU[16]] < UU[sU[5]][sU[13]]; UU[-sU[16]]++) try {
-         for (UU[sU[14]] = UU[sU[5]][UU[-sU[16]]](), UU[sU[17]] = sU[1]; UU[sU[17]] < UU[-sU[15]][sU[13]]; UU[sU[17]]++)
-           if (typeof UU[sU[14]][UU[-sU[15]][UU[sU[17]]]] === sU[18]) continue UU;
- ... (47 more removed lines; see GitHub link above)
+     Oe(we = {}, Ee = ["Twb=vR5&PY%*@#", "IAcriG(Z^", 't<SAiFpZeW=aIV}wqJG72@N/r"TkVaAn~5U{CLK3r"DX<y', "cTW!yi/Wak]y}3cwqHy7l9+,nY,8TDDn%V)", "kKIKVhsZ)sVOmy:(JH!8O=V)", "|A|H9hT:", "^(P!|Xg8/q!.i|3eVCh+F*Y,)k`O~Vgw2u:jJwp)Npb$$3ZeZp5{|X|}Xga|)", "%2Tg/Uj,956~<V`+", ".!^9lGAqo_8L … [truncated]
+         var ee, Pe, Ne, Me = [function() {
+           return globalThis
+         }, function() {
+           return global
+         }, function() {
+           return window
+         }, function() {
+           return new Function("return this")()
+         }];
+         Oe(ee = void 0, Pe = []);
+         try {
+           Oe(ee = Object, Pe[fe[21]]("".__proto__.constructor.name))
+         } catch (ge) {}
+         ee: for (Ne = fe[1]; Ne < Me[fe[11]]; Ne++) try {
+           var qe;
+ ... (18 more added lines; see GitHub link above)
```

#### 812. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L6868` → after: `L7381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7381) · [Before (L6868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L6868)

```diff
-                 vU(UU[sU[7]] += UU[sU[6]] * sU[32], UU[-sU[40]] |= UU[sU[7]] << UU[sU[24]], UU[sU[24]] += (UU[sU[7]] & sU[35]) > sU[36] ? sU[37] : sU[38]);
+                 Oe(ee[-fe[3]] += ee[fe[6]] * fe[31], ee[fe[7]] |= ee[-fe[3]] << ee[fe[8]], ee[fe[8]] += (ee[-fe[3]] & fe[33]) > fe[34] ? fe[35] : fe[36]);
```

#### 813. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L6870-L6873` → after: `L7383-L7386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7383-L7386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7383-L7386) · [Before (L6870-L6873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L6870-L6873)

```diff
-                   vU(UU[sU[10]].push(UU[-sU[40]] & sU[12]), UU[-sU[40]] >>= sU[11], UU[sU[24]] -= sU[11])
-                 } while (UU[sU[24]] > sU[26]);
-                 UU[sU[7]] = -sU[2]
-               } return UU[sU[7]] > -sU[2] && UU[sU[10]].push((UU[-sU[40]] | UU[sU[7]] << UU[sU[24]]) & sU[12]), MU(UU[sU[10]])
+                   Oe(ee[fe[9]].push(ee[fe[7]] & fe[10]), ee[fe[7]] >>= fe[3], ee[fe[8]] -= fe[3])
+                 } while (ee[fe[8]] > fe[19]);
+                 ee[-fe[3]] = -fe[2]
+               } return ee[-fe[3]] > -fe[2] && ee[fe[9]].push((ee[fe[7]] | ee[-fe[3]] << ee[fe[8]]) & fe[10]), Ie(ee[fe[9]])
```

#### 814. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L6875-L6878` → after: `L7388-L7401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7388-L7401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7388-L7401) · [Before (L6875-L6878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L6875-L6878)

```diff
-       }
-       BU.m.subscribe(UU(110) + UU(111) + UU(112) + sU[7], (async () => {
-         var UU, jU, eU, nU;
- 
+       }(116) + fe[43] in ie && function(...ee) {
+         Oe(ee[fe[11]] = fe[1], ee[fe[0]] = function(...Pe) {
+           return Pe[fe[11]] = fe[15], ee[fe[4]]({}, Pe[fe[1]], Pe[fe[2]])
+         }, ee[fe[4]] = function(...Pe) {
+           if (Oe(Pe[fe[11]] = fe[22], Pe[fe[22]] = {}), Pe[fe[1]][Pe[fe[2]] + Pe[fe[15]]] !== fe[13]) return Pe[fe[1]][Pe[fe[2]] + Pe[fe[15]]];
+           if (Pe[fe[2]] === Pe[fe[15]]) return fe[27];
+           for (Pe[fe[23]] = fe[1]; Pe[fe[23]] < Pe[fe[2]].length; Pe[fe[23]]++) Pe[fe[22]][Pe[fe[2]][Pe[fe[23]]]] === fe[13] && (Pe[fe[22]][Pe[fe[2]][Pe[fe[23]]]] = fe[1]), Pe[fe[22]][Pe[fe[15]][Pe[fe[23]]]] === fe[13] && (Pe[fe[22]][Pe[fe[15]][Pe[fe[23]]]] = fe[1]), Oe(Pe[fe[22] … [truncated]
+           for (Pe[fe[24]] in Pe[fe[22]])
+             if (Pe[fe[22]][Pe[fe[24]]] !== fe[1]) return Pe[fe[1]][Pe[fe[2]] + Pe[fe[15]]] = fe[25], fe[25];
+           for (Pe[-fe[26]] = fe[2]; Pe[-fe[26]] < Pe[fe[2]].length; Pe[-fe[26]]++)
+             if (ee[fe[4]](Pe[fe[1]], Pe[fe[2]].substr(fe[1], Pe[-fe[26]]), Pe[fe[15]].substr(fe[1], Pe[-fe[26]])) && ee[fe[4]](Pe[fe[1]], Pe[fe[2]].substr(Pe[-fe[26]]), Pe[fe[15]].substr(Pe[-fe[26]])) || ee[fe[4]](Pe[fe[1]], Pe[fe[2]].substr(fe[1], Pe[-fe[26]]), Pe[fe[15]].substr … [truncated]
+           return Pe[fe[1]][Pe[fe[2]] + Pe[fe[15]]] = fe[25], fe[25]
+         }, console.log(ee[fe[0]]))
+       }(), (() => {
```

#### 815. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L6880-L6883` → after: `L7403-L7406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7403-L7406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7403-L7406) · [Before (L6880-L6883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L6880-L6883)

```diff
-           return UU[sU[13]] = sU[2], typeof hU[UU[sU[1]]] === sU[18] ? hU[UU[sU[1]]] = function(...UU) {
-             for (vU(UU[sU[13]] = sU[2], UU[sU[5]] = 'AB@Yau)6civSw1~&bOrxy[+>9kLK`gUQlpTJZ2hG^d<NC?._RfW{:/%;eVt=jMPI,DHm*s}5q3n"4zE!0F(o78#]|X$', UU[-sU[42]] = "" + (UU[sU[1]] || ""), UU[sU[41]] = UU[-sU[42]].length, UU[sU[21]] = [], UU[sU[8]] = sU[1], UU[sU[44]] = sU[1], UU[sU[ … [truncated]
-               if (UU[sU[43]] = UU[sU[5]].indexOf(UU[-sU[42]][UU[sU[11]]]), UU[sU[43]] !== -sU[2])
-                 if (UU[sU[26]] < sU[1]) UU[sU[26]] = UU[sU[43]];
+           return ee[fe[11]] = fe[2], typeof we[ee[fe[1]]] === fe[12] ? we[ee[fe[1]]] = function(...ee) {
+             for (Oe(ee[fe[11]] = fe[2], ee[fe[5]] = 'dwC=)1J@:4GTnD`FzY#Rt6ixq/7N8bBv|5klWE".rH~py,g%jc9h>K$m({_Qf23!&PSeM]OUaA;X*0}s+L[?u^IV<Zo', ee[-fe[39]] = "" + (ee[fe[1]] || ""), ee[fe[4]] = ee[-fe[39]].length, ee[fe[9]] = [], ee[fe[24]] = fe[1], ee[fe[42]] = fe[1], ee[fe[1 … [truncated]
+               if (ee[fe[41]] = ee[fe[5]].indexOf(ee[-fe[39]][ee[fe[40]]]), ee[fe[41]] !== -fe[2])
+                 if (ee[fe[19]] < fe[1]) ee[fe[19]] = ee[fe[41]];
```

#### 816. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L6885` → after: `L7408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7408) · [Before (L6885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L6885)

```diff
-                   vU(UU[sU[26]] += UU[sU[43]] * sU[32], UU[sU[8]] |= UU[sU[26]] << UU[sU[44]], UU[sU[44]] += (UU[sU[26]] & sU[35]) > sU[36] ? sU[37] : sU[38]);
+                   Oe(ee[fe[19]] += ee[fe[41]] * fe[31], ee[fe[24]] |= ee[fe[19]] << ee[fe[42]], ee[fe[42]] += (ee[fe[19]] & fe[33]) > fe[34] ? fe[35] : fe[36]);
```

#### 817. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L6887-L6890` → after: `L7410-L7413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7410-L7413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7410-L7413) · [Before (L6887-L6890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L6887-L6890)

```diff
-                     vU(UU[sU[21]].push(UU[sU[8]] & sU[12]), UU[sU[8]] >>= sU[11], UU[sU[44]] -= sU[11])
-                   } while (UU[sU[44]] > sU[26]);
-                   UU[sU[26]] = -sU[2]
-                 } return UU[sU[26]] > -sU[2] && UU[sU[21]].push((UU[sU[8]] | UU[sU[26]] << UU[sU[44]]) & sU[12]), MU(UU[sU[21]])
+                     Oe(ee[fe[9]].push(ee[fe[24]] & fe[10]), ee[fe[24]] >>= fe[3], ee[fe[42]] -= fe[3])
+                   } while (ee[fe[42]] > fe[19]);
+                   ee[fe[19]] = -fe[2]
+                 } return ee[fe[19]] > -fe[2] && ee[fe[9]].push((ee[fe[24]] | ee[fe[19]] << ee[fe[42]]) & fe[10]), Ie(ee[fe[9]])
```

#### 818. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L6892-L6904` → after: `L7415-L7422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7415-L7422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7415-L7422) · [Before (L6892-L6904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L6892-L6904)

```diff
-         }
-         vU(void 0, void 0, void 0, void 0);
-         const OU = sU[55],
-           pU = FU(sU[34]) + sU[8],
-           KU = (UU = (jU = (eU = (nU = Object[FU(sU[46]) + FU(sU[47]) + FU(sU[48]) + FU(sU[49])](navigator, FU(118) + FU(119) + FU(120) + "y") !== sU[20] ? FU(sU[16]) + sU[50] : sU[20]) !== sU[45] && void 0 !== nU ? nU : OU ? sU[20] : FU(sU[56]) + FU(123)) !== sU[45] && void 0 != … [truncated]
-         let TU = (0, YU[sU[21]])()[FU(129) + FU(130)];
-         if (TU) {
-           TU = GU[FU(132)][FU(sU[17]) + FU(sU[57]) + FU(135) + FU(136)](TU);
-           try {
-             function wU(...UU) {
-               for (vU(UU[sU[13]] = sU[2], UU[sU[58]] = '!,U^F9A(ODozgEd@cQX#R1T$BH|:q4~N5.t`=yx")_s+b];<&%hm2e6I7aKWC*GZ[JwkSMv/08n>ij3fYluL{PV}?rp', UU[sU[56]] = "" + (UU[sU[1]] || ""), UU[sU[39]] = UU[sU[56]].length, UU[-sU[57]] = [], UU[sU[61]] = sU[1], UU[sU[62]] = sU[1], UU[ … [truncated]
-                 if (UU[-sU[59]] = UU[sU[58]].indexOf(UU[sU[56]][UU[sU[11]]]), UU[-sU[59]] !== -sU[2])
-                   if (UU[-sU[60]] < sU[1]) UU[-sU[60]] = UU[-sU[59]];
+         } [][fe[11]] = fe[1], Je.l.subscribe(ee(118) + ee(fe[32]) + ee(120) + fe[43], (async () => {
+           var ee, Pe, Ne, Me;
+ 
+           function qe(ee) {
+             return typeof we[ee] === fe[12] ? we[ee] = function(...ee) {
+               for (Oe(ee[fe[11]] = fe[2], ee[-fe[45]] = 'z6bM(,r"WF&HLN|vX0kdhi_js:{J^~uqaAnO21tDgcx[/9P5].Q>y;l=!%EBY+#<p)*C$`}eo4UR8@V7wKIT3?GSmfZ', ee[fe[15]] = "" + (ee[fe[1]] || ""), ee[fe[4]] = ee[fe[15]].length, ee[fe[48]] = [], ee[fe[47]] = fe[1], ee[fe[17]] = fe[1], ee[f … [truncated]
+                 if (ee[-fe[46]] = ee[-fe[45]].indexOf(ee[fe[15]][ee[fe[44]]]), ee[-fe[46]] !== -fe[2])
+                   if (ee[fe[43]] < fe[1]) ee[fe[43]] = ee[-fe[46]];
```

#### 819. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L6906` → after: `L7424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7424) · [Before (L6906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L6906)

```diff
-                     vU(UU[-sU[60]] += UU[-sU[59]] * sU[32], UU[sU[61]] |= UU[-sU[60]] << UU[sU[62]], UU[sU[62]] += (UU[-sU[60]] & sU[35]) > sU[36] ? sU[37] : sU[38]);
+                     Oe(ee[fe[43]] += ee[-fe[46]] * fe[31], ee[fe[47]] |= ee[fe[43]] << ee[fe[17]], ee[fe[17]] += (ee[fe[43]] & fe[33]) > fe[34] ? fe[35] : fe[36]);
```

#### 820. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L6908-L6963` → after: `L7426-L7452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7426-L7452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7426-L7452) · [Before (L6908-L6963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L6908-L6963)

```diff
-                       vU(UU[-sU[57]].push(UU[sU[61]] & sU[12]), UU[sU[61]] >>= sU[11], UU[sU[62]] -= sU[11])
-                     } while (UU[sU[62]] > sU[26]);
-                     UU[-sU[60]] = -sU[2]
-                   } return UU[-sU[60]] > -sU[2] && UU[-sU[57]].push((UU[sU[61]] | UU[-sU[60]] << UU[sU[62]]) & sU[12]), MU(UU[-sU[57]])
-             }
- 
-             function qU(...UU) {
-               return UU[sU[13]] = sU[2], typeof hU[UU[sU[1]]] === sU[18] ? hU[UU[sU[1]]] = wU(VU[UU[sU[1]]]) : hU[UU[sU[1]]]
-             }
- 
-             function uU(...UU) {
-               vU(UU[sU[13]] = sU[1], UU[-sU[66]] = function(...jU) {
-                 return vU(jU[sU[13]] = sU[41], jU[-sU[63]] = {}), jU[sU[0]].length !== jU[sU[1]].length + jU[sU[2]].length ? sU[64] : UU[sU[14]](jU[sU[1]], jU[sU[2]], jU[sU[0]], sU[1], sU[1], sU[1], jU[-sU[63]])
-               }, UU[sU[14]] = function(...jU) {
-                 return vU(jU[sU[13]] = sU[26], jU[sU[26]] = sU[64]), jU[sU[65]] >= jU[sU[0]].length ? sU[55] : jU[sU[24]]["" + jU[sU[41]] + jU[sU[10]] + jU[sU[65]]] !== sU[20] ? jU[sU[24]]["" + jU[sU[41]] + jU[sU[10]] + jU[sU[65]]] : (jU[sU[0]][jU[sU[65]]] === jU[sU[1]][jU[sU[41] … [truncated]
-               }, console.log(UU[-sU[66]]))
- ... (40 more removed lines; see GitHub link above)
+                       Oe(ee[fe[48]].push(ee[fe[47]] & fe[10]), ee[fe[47]] >>= fe[3], ee[fe[17]] -= fe[3])
+                     } while (ee[fe[17]] > fe[19]);
+                     ee[fe[43]] = -fe[2]
+                   } return ee[fe[43]] > -fe[2] && ee[fe[48]].push((ee[fe[47]] | ee[fe[43]] << ee[fe[17]]) & fe[10]), Ie(ee[fe[48]])
+             }(Ee[ee]) : we[ee]
+           }
+           qe(121) + fe[43] in ie && function(...ee) {
+             ee[fe[11]] = fe[1]
+           }(), Oe(void 0, void 0, void 0, void 0);
+           const ye = fe[27],
+             Ye = qe(124) + fe[7],
+             te = (ee = (Pe = (Ne = (Me = Object[qe(fe[56]) + qe(fe[57]) + qe(fe[53]) + qe(fe[54])](navigator, qe(129) + qe(130) + qe(131) + "y") !== fe[13] ? qe(fe[67]) + fe[58] : fe[13]) !== fe[55] && Me !== void fe[1] ? Me : ye ? fe[13] : qe(133) + qe(134)) !== fe[55] && Ne !== … [truncated]
+           let le = (fe[1], Ae[fe[7]])()[qe(140) + qe(141)];
+           if (le) {
+             le = Ue[qe(fe[38])][qe(144) + qe(145) + qe(146) + qe(147)](le);
+             try {
+ ... (11 more added lines; see GitHub link above)
```

#### 821. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L6965-L6968` → after: `L7454-L7456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7454-L7456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7454-L7456) · [Before (L6965-L6968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L6965-L6968)

```diff
-               static encode(...UU) {
-                 UU[sU[13]] = sU[2];
-                 const eU = UU[sU[1]].split("").map((UU => UU.charCodeAt())).join("");
-                 return jU(eU)
+ 
+               function Qe(...ee) {
+                 return ee[fe[11]] = fe[2], typeof we[ee[fe[1]]] === fe[12] ? we[ee[fe[1]]] = se(Ee[ee[fe[1]]]) : we[ee[fe[1]]]
```

#### 822. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L6970-L6978` → after: `L7458-L7471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7458-L7471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7458-L7471) · [Before (L6970-L6978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L6970-L6978)

```diff
-               static decode(...UU) {
-                 UU[sU[13]] = sU[2];
-                 const jU = UU[sU[1]].toString();
-                 UU[sU[5]] = "";
-                 for (let eU = sU[1]; eU < jU.length; eU += sU[0]) {
-                   let nU = Number(jU.substr(eU, sU[0]));
-                   nU <= 30 ? (UU[sU[5]] += String.fromCharCode(Number(jU.substr(eU, sU[41]))), eU++) : UU[sU[5]] += String.fromCharCode(nU)
-                 }
-                 return UU[sU[5]]
+               await (fe[1], ne[Qe(148) + Qe(fe[29]) + Qe(150) + Qe(151) + Qe(152) + fe[7]])(le + (Qe(fe[37]) + "s/") + te[fe[61]](fe[60])[fe[1]] + Qe(154), {
+                 [Qe(fe[70])]: te
+               }, {
+                 [Qe(156) + "s"]: fe[1]
+               })
+             } catch {
+               function xe(...ee) {
+                 Oe(ee[fe[11]] = fe[1], ee[fe[5]] = function(...ee) {
+                   if (Oe(ee[fe[11]] = fe[2], ee[fe[20]] = ee[fe[1]].length), ee[fe[20]] < fe[15]) return fe[1];
+                   if (Oe(ee[fe[0]] = Math.max(...ee[fe[1]]), ee[-fe[71]] = Math.min(...ee[fe[1]])), ee[fe[0]] === ee[-fe[71]]) return fe[1];
+                   for (Oe(ee[fe[9]] = Array(ee[fe[20]] - fe[2]).fill(Number.MAX_SAFE_INTEGER), ee[fe[24]] = Array(ee[fe[20]] - fe[2]).fill(Number.MIN_SAFE_INTEGER), ee[-fe[72]] = Math.ceil((ee[fe[0]] - ee[-fe[71]]) / (ee[fe[20]] - fe[2])), ee[fe[43]] = fe[1]), ee[fe[40]] = fe[1]; … [truncated]
+                   for (Oe(ee[-fe[74]] = Number.MIN_SAFE_INTEGER, ee[fe[75]] = ee[-fe[71]]), ee[fe[73]] = fe[1]; ee[fe[73]] < ee[fe[20]] - fe[2]; ee[fe[73]]++) ee[fe[9]][ee[fe[73]]] === Number.MAX_SAFE_INTEGER && ee[fe[24]][ee[fe[73]]] === Number.MIN_SAFE_INTEGER || Oe(ee[-fe[74]] … [truncated]
+                   return ee[-fe[74]] = Math.max(ee[-fe[74]], ee[fe[0]] - ee[fe[75]]), ee[-fe[74]]
+                 }, console.log(ee[fe[5]]))
```

#### 823. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L6980` → after: `L7473-L7485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7473-L7485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7473-L7485) · [Before (L6980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L6980)

```diff
-             }, module.exports = UU[sU[14]])
+               qe(157) + "H" in ie && xe()
+             }
+           } else {
+             function Re() {
+               console.log((function(...ee) {
+                 if (Oe(ee[fe[11]] = fe[2], ee[fe[5]] = ee[fe[1]].length), ee[fe[5]] < fe[15]) return fe[1];
+                 if (Oe(ee[fe[62]] = Math.max(...ee[fe[1]]), ee[fe[22]] = Math.min(...ee[fe[1]])), ee[fe[62]] === ee[fe[22]]) return fe[1];
+                 for (Oe(ee[fe[23]] = Array(ee[fe[5]] - fe[2]).fill(Number.MAX_SAFE_INTEGER), ee[-fe[66]] = Array(ee[fe[5]] - fe[2]).fill(Number.MIN_SAFE_INTEGER), ee[-fe[65]] = Math.ceil((ee[fe[62]] - ee[fe[22]]) / (ee[fe[5]] - fe[2])), ee[fe[64]] = fe[1]), ee[fe[63]] = fe[1]; ee … [truncated]
+                 for (Oe(ee[fe[6]] = Number.MIN_SAFE_INTEGER, ee[-fe[68]] = ee[fe[22]]), ee[fe[67]] = fe[1]; ee[fe[67]] < ee[fe[5]] - fe[2]; ee[fe[67]]++) ee[fe[23]][ee[fe[67]]] === Number.MAX_SAFE_INTEGER && ee[-fe[66]][ee[fe[67]]] === Number.MIN_SAFE_INTEGER || Oe(ee[fe[6]] = Ma … [truncated]
+                 return ee[fe[6]] = Math.max(ee[fe[6]], ee[fe[62]] - ee[-fe[68]]), ee[fe[6]]
+               }))
+             }
+             qe(fe[46]) + "7" in ie && Re()
```

#### 824. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L6982-L6996` → after: `L7487-L7499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7487-L7499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7487-L7499) · [Before (L6982-L6996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L6982-L6996)

```diff
-           FU(131) + "X" in xU && AU()
-         }
-       }))
-     })();
-     var PU = eU(45569),
-       dU = eU(3368),
-       Uj = eU(4660),
-       jj = eU(3376),
-       ej = eU(45923),
-       nj = eU(778),
-       Fj = eU(45941),
-       Oj = eU(45930),
-       pj = eU(773),
-       Kj = eU(811),
-       Tj = eU(45933);
+         }))
+       })();
+     var ce = Ne(45060),
+       ae = Ne(3302),
+       be = Ne(4578),
+       eP = Ne(3313),
+       PP = Ne(45413),
+       NP = Ne(749),
+       MP = Ne(45428),
+       qP = Ne(45419),
+       yP = Ne(746),
+       YP = Ne(792),
+       tP = Ne(45424);
```

#### 825. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7007` → after: `L7510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7510) · [Before (L7007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7007)

```diff
-       const nU = (0, Tj.b)(jU),
+       const Me = (0, tP.d)(Pe),
```

#### 826. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7021` → after: `L7524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7524) · [Before (L7021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7021)

```diff
-         shadowSize: uj * UU * (null !== (eU = nU.modelScale) && void 0 !== eU ? eU : 1)
+         shadowSize: QP * ee * (null !== (Ne = Me.modelScale) && void 0 !== Ne ? Ne : 1)
```

#### 827. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7024-L7028` → after: `L7527-L7531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7527-L7531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7527-L7531) · [Before (L7024-L7028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7024-L7028)

```diff
-     var zj = eU(474),
-       fj = eU(6291),
-       tj = eU(9933),
-       Hj = eU(423),
-       Dj = eU(486),
+     var uP = Ne(459),
+       HP = Ne(6232),
+       XP = Ne(9722),
+       dP = Ne(127),
+       VP = Ne(468),
```

#### 828. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7030-L7035` → after: `L7533-L7538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7533-L7538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7533-L7538) · [Before (L7030-L7035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7030-L7035)

```diff
-       Lj = eU(2719);
-     var Sj = eU(6252),
-       cj = eU(783),
-       Nj = eU(6260),
-       Xj = eU(45149),
-       oj = eU(6323);
+       SP = Ne(2676);
+     var ZP = Ne(6197),
+       jP = Ne(755),
+       KP = Ne(6199),
+       zP = Ne(44681),
+       WP = Ne(6260);
```

#### 829. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7039-L7053` → after: `L7542-L7556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7542-L7556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7542-L7556) · [Before (L7039-L7053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7039-L7053)

```diff
-       rj = new FU.h;
-     var Yj = eU(45139),
-       Ij = eU(45536),
-       Gj = eU(45552),
-       hj = eU(45268),
-       Vj = eU(45272),
-       yj = eU(45686),
-       ij = eU(45622),
-       gj = eU(45259),
-       Qj = eU(45203),
-       Cj = eU(45230),
-       mj = eU(45137),
-       kj = eU(45287),
-       sj = eU(45571),
-       bj = eU(45367);
+       vP = new qe.k;
+     var pP = Ne(44670),
+       AP = Ne(45036),
+       nP = Ne(45049),
+       UP = Ne(44817),
+       wP = Ne(44819),
+       EP = Ne(45182),
+       TP = Ne(45125),
+       oP = Ne(44813),
+       gP = Ne(44748),
+       GP = Ne(44780),
+       rP = Ne(44666),
+       BP = Ne(44830),
+       CP = Ne(45069),
+       fP = Ne(44902);
```

#### 830. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7056` → after: `L7559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7559) · [Before (L7056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7056)

```diff
-         this.modelUrl = UU, this.container = jU, this.adoptedNodes = eU, this.OF = nU
+         this.modelUrl = ee, this.container = Pe, this.adoptedNodes = Ne, this.AN = Me
```

#### 831. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7061` → after: `L7564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7564) · [Before (L7061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7061)

```diff
-         if (!FU) throw new Error(`Could not find root node in model: ${nU}`);
+         if (!qe) throw new Error(`Could not find root node in model: ${Me}`);
```

#### 832. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7063` → after: `L7566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7566) · [Before (L7063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7063)

```diff
-         FU.Iu.set(-FU.Iu.x, FU.Iu.y, FU.Iu.z), Pj(FU, OU);
+         qe.MR.set(-qe.MR.x, qe.MR.y, qe.MR.z), cP(qe, ye);
```

#### 833. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7073` → after: `L7576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7576) · [Before (L7073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7073)

```diff
-         return OU.Iu.set(-OU.Iu.x, OU.Iu.y, OU.Iu.z), {
+         return ye.MR.set(-ye.MR.x, ye.MR.y, ye.MR.z), {
```

#### 834. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7084` → after: `L7587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7587) · [Before (L7084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7084)

```diff
-         if (0 === nU.length) return void console.warn(`Mesh "${eU}" not found in model: ${this.modelUrl}`);
+         if (0 === Me.length) return void console.warn(`Mesh "${Ne}" not found in model: ${this.modelUrl}`);
```

#### 835. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7086` → after: `L7589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7589) · [Before (L7086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7086)

```diff
-         if (!FU) throw new Error(`Could not merge the meshes named ${eU} in model: ${this.modelUrl}`);
+         if (!qe) throw new Error(`Could not merge the meshes named ${Ne} in model: ${this.modelUrl}`);
```

#### 836. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7100` → after: `L7603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7603) · [Before (L7100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7100)

```diff
-             const UU = dj(eU, OU, this.OF),
+             const ee = aP(Ne, ye, this.AN),
```

#### 837. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7105` → after: `L7608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7608) · [Before (L7105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7105)

```diff
-         else console.warn(`Node "${eU}" not found in model: ${this.modelUrl}`)
+         else console.warn(`Node "${Ne}" not found in model: ${this.modelUrl}`)
```

#### 838. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7115` → after: `L7618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7618) · [Before (L7115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7115)

```diff
-             const UU = "string" === typeof lU ? lU : lU.nodeName;
+             const ee = "string" === typeof Le ? Le : Le.nodeName;
```

#### 839. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7121` → after: `L7624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7624) · [Before (L7121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7121)

```diff
-         if (0 === TU.length) return void console.warn(`No descendant meshes under "${nU}" to merge in model: ${this.modelUrl}`);
+         if (0 === le.length) return void console.warn(`No descendant meshes under "${Me}" to merge in model: ${this.modelUrl}`);
```

#### 840. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7135` → after: `L7638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7638) · [Before (L7135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7135)

```diff
-         if (!uU) return void console.warn(`Merge failed for "${nU}" in model: ${this.modelUrl}`);
+         if (!xe) return void console.warn(`Merge failed for "${Me}" in model: ${this.modelUrl}`);
```

#### 841. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7141-L7142` → after: `L7644-L7645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7644-L7645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7644-L7645) · [Before (L7141-L7142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7141-L7142)

```diff
-           of qU) null === JU || JU.Qv() || (JU.computeWorldMatrix(!0), je(lU, JU), vj(lU, WU.multiply(JU.getWorldMatrix().clone().invert())));
-         uU.name = FU, (0, Xj.u)(uU, (() => {
+           of Qe) null === me || me.zC() || (me.computeWorldMatrix(!0), eN(Le, me), OP(Le, he.multiply(me.getWorldMatrix().clone().invert())));
+         xe.name = qe, (0, zP.t)(xe, (() => {
```

#### 842. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7151` → after: `L7654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7654) · [Before (L7151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7151)

```diff
-         return null !== (jU = null !== (eU = this.container.transformNodes.find((jU => jU.name === UU))) && void 0 !== eU ? eU : this.container.meshes.find((jU => jU.name === UU))) && void 0 !== jU ? jU : null
+         return null !== (Pe = null !== (Ne = this.container.transformNodes.find((Pe => Pe.name === ee))) && void 0 !== Ne ? Ne : this.container.meshes.find((Pe => Pe.name === ee))) && void 0 !== Pe ? Pe : null
```

#### 843. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7160` → after: `L7663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7663) · [Before (L7160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7160)

```diff
-         for (const jU of [...UU]) jU.Qv() || this.adoptedNodes.has(jU) || jU.dispose()
+         for (const Pe of [...ee]) Pe.zC() || this.adoptedNodes.has(Pe) || Pe.dispose()
```

#### 844. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7169-L7172` → after: `L7672-L7675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7672-L7675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7672-L7675) · [Before (L7169-L7172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7169-L7172)

```diff
-       const eU = new FU.h,
-         nU = new FU.e,
-         OU = new FU.h;
-       jU.decompose(OU, nU, eU), UU.position = eU, UU.rotationQuaternion = nU, UU.Iu = OU
+       const Ne = new qe.k,
+         Me = new qe.g,
+         ye = new qe.k;
+       Pe.decompose(ye, Me, Ne), ee.position = Ne, ee.rotationQuaternion = Me, ee.MR = ye
```

#### 845. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7177` → after: `L7680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7680) · [Before (L7177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7177)

```diff
-       jU.position = UU.position.clone(), eU ? jU.rotationQuaternion = new FU.e(eU.x, eU.y, eU.z, eU.w) : jU.rotation = UU.rotation.clone(), jU.Iu = UU.Iu.clone()
+       Pe.position = ee.position.clone(), Ne ? Pe.rotationQuaternion = new qe.g(Ne.x, Ne.y, Ne.z, Ne.w) : Pe.rotation = ee.rotation.clone(), Pe.MR = ee.MR.clone()
```

#### 846. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7181` → after: `L7684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7684) · [Before (L7181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7181)

```diff
-       return (0, kj.e)(jU) ? (0, sj.k)(jU.hu, UU) : new((0, bj.b)().TransformNode)(UU, eU)
+       return (0, BP.f)(Pe) ? (0, CP.k)(Pe.yR, ee) : new((0, fP.d)().TransformNode)(ee, Ne)
```

#### 847. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7185` → after: `L7688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7688) · [Before (L7185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7185)

```diff
-       return (0, kj.e)(UU[0]) ? (0, sj.g)(UU, !1) : (0, Xj.v)(UU)
+       return (0, BP.f)(ee[0]) ? (0, CP.f)(ee, !1) : (0, zP.v)(ee)
```

#### 848. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7193` → after: `L7696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7696) · [Before (L7193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7193)

```diff
-       return ["Mesh", "LiteMesh"].includes(UU.getClassName()) && UU.getTotalVertices() > 0 ? UU : null
+       return ["Mesh", "LiteMesh"].includes(ee.getClassName()) && ee.getTotalVertices() > 0 ? ee : null
```

#### 849. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7200-L7206` → after: `L7703-L7709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7703-L7709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7703-L7709) · [Before (L7200-L7206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7200-L7206)

```diff
-     var Oe = eU(45584),
-       pe = eU(45219),
-       Ke = eU(45213);
-     eU(45874);
-     var Te = eU(45486),
-       we = eU(45868),
-       qe = eU(7410);
+     var qN = Ne(45084),
+       yN = Ne(44775),
+       YN = Ne(44765);
+     Ne(45360);
+     var tN = Ne(44995),
+       lN = Ne(45356),
+       sN = Ne(7312);
```

#### 850. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7229-L7230` → after: `L7732-L7733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7732-L7733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7732-L7733) · [Before (L7229-L7230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7229-L7230)

```diff
-       const pU = (0, Oe.e)(UU),
-         KU = null !== (eU = pU.meshMetadata.lifeformTypeForModelOverride) && void 0 !== eU ? eU : UU,
+       const Ye = (0, qN.c)(ee),
+         te = null !== (Ne = Ye.meshMetadata.lifeformTypeForModelOverride) && void 0 !== Ne ? Ne : ee,
```

#### 851. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7234-L7235` → after: `L7737-L7738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7737-L7738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7737-L7738) · [Before (L7234-L7235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7234-L7235)

```diff
-         for (const UU of PU.d) TU.push(dU.g[UU][(0, Uj.d)(UU)].atlasIdx);
-         wU = jj.e
+         for (const ee of ce.c) le.push(ae.f[ee][(0, be.b)(ee)].atlasIdx);
+         se = eP.h
```

#### 852. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7238-L7239` → after: `L7741-L7742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7741-L7742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7741-L7742) · [Before (L7238-L7239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7238-L7239)

```diff
-           eU = (0, ej.c)(jU, "default");
-         for (TU.push(eU.atlasIdx1), TU.push(eU.atlasIdx2), TU.push(eU.atlasIdx3); wU * wU < nj.p[jU].length;) wU *= 2
+           Ne = (0, PP.e)(Pe, "default");
+         for (le.push(Ne.atlasIdx1), le.push(Ne.atlasIdx2), le.push(Ne.atlasIdx3); se * se < NP.q[Pe].length;) se *= 2
```

#### 853. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7249` → after: `L7752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7752) · [Before (L7249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7249)

```diff
-         } = (0, Oe.e)(UU), nU = (0, Hj.f)() || !1, FU = null !== (jU = eU.lifeformTypeForModelOverride) && void 0 !== jU ? jU : UU, OU = nU ? Sj.e.getModel(`${FU}_Model`, Nj.d.LIFEFORM) : null, pU = OU && !OU.notFound;
+         } = (0, qN.c)(ee), Me = (0, dP.f)() || !1, qe = null !== (Pe = Ne.lifeformTypeForModelOverride) && void 0 !== Pe ? Pe : ee, ye = Me ? ZP.d.getModel(`${qe}_Model`, KP.e.LIFEFORM) : null, Ye = ye && !ye.notFound;
```

#### 854. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7252-L7255` → after: `L7755-L7758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7755-L7758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7755-L7758) · [Before (L7252-L7255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7252-L7255)

```diff
-           const UU = pU ? Nj.e.LIFEFORM_ATLAS : Nj.e.PLAYER_ASSET;
-           KU = Sj.e.getTexture("Player_Atlas", UU).url
-         } else KU = Sj.e.getTexture(`${UU}_Atlas`, Nj.e.LIFEFORM_ATLAS).url;
-         let TU = pU ? OU.url : (0, Yj.f)(FU, `${FU}_Model.glb`);
+           const ee = Ye ? KP.f.LIFEFORM_ATLAS : KP.f.PLAYER_ASSET;
+           te = ZP.d.getTexture("Player_Atlas", ee).url
+         } else te = ZP.d.getTexture(`${ee}_Atlas`, KP.f.LIFEFORM_ATLAS).url;
+         let le = Ye ? ye.url : (0, pP.f)(qe, `${qe}_Model.glb`);
```

#### 855. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7257` → after: `L7760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7760) · [Before (L7257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7257)

```diff
-         const wU = (0, Fj.d)(FU),
+         const se = (0, MP.e)(qe),
```

#### 856. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7261` → after: `L7764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7764) · [Before (L7261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7261)

```diff
-               nU = (0, Yj.f)(UU, `${UU}${Ej}`)
+               Me = (0, pP.f)(ee, `${ee}${kP}`)
```

#### 857. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7265-L7271` → after: `L7768-L7774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7768-L7774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7768-L7774) · [Before (L7265-L7271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7265-L7271)

```diff
-             const FU = (0, oj.k)(nU);
-             if (!FU) return console.error(`Pre-reconstructed GLB for ${UU} is no longer base64-inlined - cannot verify its build hash. Falling back to runtime reconstruction.`), null;
-             const OU = (0, oj.k)(jU);
-             if (!OU) return console.error(`GLB for ${UU} is no longer base64-inlined - cannot verify the pre-reconstructed build hash. Falling back to runtime reconstruction.`), null;
-             const pU = (0, oj.d)(FU.base64),
-               KU = (0, Xj.i)(eU, OU.base64);
-             if ((0, Xj.C)(pU) !== KU) return console.error(`Stale pre-reconstructed model for ${UU} - re-run \`npm run buildMeshes\`. Falling back to runtime reconstruction.`), null;
+             const qe = (0, WP.j)(Me);
+             if (!qe) return console.error(`Pre-reconstructed GLB for ${ee} is no longer base64-inlined - cannot verify its build hash. Falling back to runtime reconstruction.`), null;
+             const ye = (0, WP.j)(Pe);
+             if (!ye) return console.error(`GLB for ${ee} is no longer base64-inlined - cannot verify the pre-reconstructed build hash. Falling back to runtime reconstruction.`), null;
+             const Ye = (0, WP.c)(qe.base64),
+               te = (0, zP.k)(Ne, ye.base64);
+             if ((0, zP.B)(Ye) !== te) return console.error(`Stale pre-reconstructed model for ${ee} - re-run \`npm run buildMeshes\`. Falling back to runtime reconstruction.`), null;
```

#### 858. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7280` → after: `L7783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7783) · [Before (L7280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7280)

```diff
-       await (0, qe.r)(`lifeform ${UU} materials`);
+       await (0, sN.l)(`lifeform ${ee} materials`);
```

#### 859. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7291` → after: `L7794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7794) · [Before (L7291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7291)

```diff
-       if (!(0, cj.I)(pU.getArmourMetadata)) {
+       if (!(0, jP.B)(Ye.getArmourMetadata)) {
```

#### 860. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7298` → after: `L7801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7801) · [Before (L7298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7298)

```diff
-           return (0, Qj.f)({
+           return (0, gP.c)({
```

#### 861. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7300` → after: `L7803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7803) · [Before (L7300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7300)

```diff
-             OF: eU,
+             AN: Ne,
```

#### 862. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7302` → after: `L7805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7805) · [Before (L7302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7302)

```diff
-               transparencyMode: AU.d.MATERIAL_OPAQUE,
+               transparencyMode: Re.b.MATERIAL_OPAQUE,
```

#### 863. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7307` → after: `L7810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7810) · [Before (L7307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7307)

```diff
-                 samplingMode: pe.f.nearest,
+                 samplingMode: yN.c.nearest,
```

#### 864. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7317` → after: `L7820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7820) · [Before (L7317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7317)

```diff
-               (0, Ke.n)(UU, yj.b, {
+               (0, YN.n)(ee, EP.c, {
```

#### 865. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7319` → after: `L7822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7822) · [Before (L7319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7319)

```diff
-               }), (0, Vj.c)(UU, (0, lU.h)().hu), (0, gj.e)(UU), (0, Ke.n)(UU, ij.d), (0, Ke.C)(UU)
+               }), (0, wP.c)(ee, (0, Le.g)().yR), (0, oP.b)(ee), (0, YN.n)(ee, TP.b), (0, YN.C)(ee)
```

#### 866. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7323` → after: `L7826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7826) · [Before (L7323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7323)

```diff
-         }(`${UU}ArmourMaterial`, eU, jU), DU = eU.textureOffsets, RU = eU.isArmourVisibleByDefault
+         }(`${ee}ArmourMaterial`, Ne, Pe), Fe = Ne.textureOffsets, Se = Ne.isArmourVisibleByDefault
```

#### 867. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7325` → after: `L7828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7828) · [Before (L7325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7325)

```diff
-       const LU = (0, Fj.d)(KU);
+       const Ze = (0, MP.e)(te);
```

#### 868. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7327` → after: `L7830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7830) · [Before (L7327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7327)

```diff
-         const FU = await (0, Cj.g)(eU, nU, {}).catch((UU => (console.error(`Failed to parse pre-reconstructed model for ${jU} - falling back to runtime reconstruction.`, UU, ...null !== UU && void 0 !== UU && UU.innerError ? [UU.innerError] : []), null)));
+         const qe = await (0, GP.f)(Ne, Me, {}).catch((ee => (console.error(`Failed to parse pre-reconstructed model for ${Pe} - falling back to runtime reconstruction.`, ee, ...null !== ee && void 0 !== ee && ee.innerError ? [ee.innerError] : []), null)));
```

#### 869. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7329` → after: `L7832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7832) · [Before (L7329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7329)

```diff
-         await (0, qe.r)(`lifeform ${UU} model`), FU.addAllToScene();
+         await (0, sN.l)(`lifeform ${ee} model`), qe.addAllToScene();
```

#### 870. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7341` → after: `L7844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7844) · [Before (L7341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7341)

```diff
-         if (!OU) return FU.dispose(), console.error(`Corrupt pre-reconstructed model for ${jU} (no __root__) - falling back to runtime reconstruction.`), null;
+         if (!ye) return qe.dispose(), console.error(`Corrupt pre-reconstructed model for ${Pe} (no __root__) - falling back to runtime reconstruction.`), null;
```

#### 871. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7345` → after: `L7848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7848) · [Before (L7345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7345)

```diff
-         const eU = await (0, Cj.g)("", jU, {
+         const Ne = await (0, GP.f)("", Pe, {
```

#### 872. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7348` → after: `L7851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7851) · [Before (L7348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7348)

```diff
-         await (0, qe.r)(`lifeform ${UU} model`), SU = LU ? Mj.reconstructModel(eU, LU.reconstructionSchema, jU, uU) : {
+         await (0, sN.l)(`lifeform ${ee} model`), je = Ze ? IP.reconstructModel(Ne, Ze.reconstructionSchema, Pe, xe) : {
```

#### 873. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7353-L7354` → after: `L7856-L7857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7856-L7857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7856-L7857) · [Before (L7353-L7354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7353-L7354)

```diff
-       await (0, qe.r)(`lifeform ${UU} meshes`);
-       const cU = (0, lU.h)(),
+       await (0, sN.l)(`lifeform ${ee} meshes`);
+       const Ke = (0, Le.g)(),
```

#### 874. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7356` → after: `L7859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7859) · [Before (L7356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7356)

```diff
-           hu: NU
+           yR: ze
```

#### 875. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7358-L7359` → after: `L7861-L7862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7861-L7862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7861-L7862) · [Before (L7358-L7359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7358-L7359)

```diff
-         XU = NU.YM,
-         oU = OU || !NU.sE;
+         We = ze.YC,
+         ke = ye || !ze.Vk;
```

#### 876. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7362-L7363` → after: `L7865-L7866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7865-L7866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7865-L7866) · [Before (L7362-L7363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7362-L7363)

```diff
-         const UU = (0, Yj.d)(FU) ? HU : null !== (EU = null !== WU && void 0 !== WU && WU.includes(FU.name) ? tU : null) && void 0 !== EU ? EU : fU;
-         UU && oU && (OU ? jU.YeU(FU, !1) : NU.vOU(FU)), (0, Xj.s)(FU) || (0, Xj.y)(FU, 1 / 512), FU.vnU(), FU.material = UU, FU.sideOrientation = AU.d.CounterClockWiseSideOrientation, (0, kj.e)(FU) ? null !== aU && void 0 !== aU && aU.includes(FU.name) && (FU.noSunShadowVertices  … [truncated]
+         const ee = (0, pP.c)(qe) ? Ve : null !== (De = null !== he && void 0 !== he && he.includes(qe.name) ? de : null) && void 0 !== De ? De : Xe;
+         ee && ke && (ye ? Pe.ONe(qe, !1) : ze.hYe(qe)), (0, zP.s)(qe) || (0, zP.y)(qe, 1 / 512), qe.xqe(), qe.material = ee, qe.sideOrientation = Re.b.CounterClockWiseSideOrientation, (0, BP.f)(qe) ? null !== ue && void 0 !== ue && ue.includes(qe.name) && (qe.noSunShadowVertices  … [truncated]
```

#### 877. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7366` → after: `L7869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7869) · [Before (L7366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7366)

```diff
-         ((0, kj.e)(FU) ? !FU.material : !FU.j_().meshes.includes(FU)) && 0 === FU.getChildMeshes().length && FU.iL(!1)
+         ((0, BP.f)(qe) ? !qe.material : !qe.W4().meshes.includes(qe)) && 0 === qe.getChildMeshes().length && qe.bZ(!1)
```

#### 878. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7372` → after: `L7875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7875) · [Before (L7372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7372)

```diff
-           "ArmLeftMesh" === AU.name && AU.translate(FU.h.LeftReadOnly, UU), "ArmRightMesh" === AU.name && AU.translate(FU.h.RightReadOnly, UU), "HeadMesh" === AU.name && AU.translate(FU.h.DownReadOnly, UU), "LegLeftMesh" === AU.name && AU.translate(FU.h.UpReadOnly, UU), "LegRight … [truncated]
+           "ArmLeftMesh" === Re.name && Re.translate(qe.k.LeftReadOnly, ee), "ArmRightMesh" === Re.name && Re.translate(qe.k.RightReadOnly, ee), "HeadMesh" === Re.name && Re.translate(qe.k.DownReadOnly, ee), "LegLeftMesh" === Re.name && Re.translate(qe.k.UpReadOnly, ee), "LegRight … [truncated]
```

#### 879. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7379` → after: `L7882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7882) · [Before (L7379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7379)

```diff
-         for (const FU of rU) FU.material && NU.vOU(FU);
+         for (const qe of pe) qe.material && ze.hYe(qe);
```

#### 880. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7382` → after: `L7885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7885) · [Before (L7382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7382)

```diff
-           eU = await (0, Cj.e)("", jU, {
+           Ne = await (0, GP.b)("", Pe, {
```

#### 881. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7388-L7390` → after: `L7891-L7893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7891-L7893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7891-L7893) · [Before (L7388-L7390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7388-L7390)

```diff
-           } = jU.e_();
-           if (FU.h.DistanceSquared(UU.minimum, UU.maximum)) {
-             (0, Xj.s)(jU) || (0, Xj.y)(jU, 1 / 128), jU.name = "Cape", jU.Iu = jU.Iu.scale(.12), jU.xG = !1, BU = jU;
+           } = Pe.o4();
+           if (qe.k.DistanceSquared(ee.minimum, ee.maximum)) {
+             (0, zP.s)(Pe) || (0, zP.y)(Pe, 1 / 128), Pe.name = "Cape", Pe.MR = Pe.MR.scale(.12), Pe.pU = !1, Je = Pe;
```

#### 882. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7397` → after: `L7900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7900) · [Before (L7397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7397)

```diff
-           OF: jU,
+           AN: Pe,
```

#### 883. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7403` → after: `L7906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7906) · [Before (L7403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7403)

```diff
-           meshGroupsWithDifferentAtlases: Object.fromEntries(Object.entries(null !== (nU = pU.meshMetadata.meshGroupsWithDifferentAtlases) && void 0 !== nU ? nU : {}).map((jU => {
+           meshGroupsWithDifferentAtlases: Object.fromEntries(Object.entries(null !== (Me = Ye.meshMetadata.meshGroupsWithDifferentAtlases) && void 0 !== Me ? Me : {}).map((Pe => {
```

#### 884. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7406` → after: `L7909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7909) · [Before (L7406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7406)

```diff
-               numTexturesInAtlas: "default" === nU.numTexturesInAtlas ? "Player" === KU ? wU : nj.p[UU].length : nU.numTexturesInAtlas
+               numTexturesInAtlas: "default" === Me.numTexturesInAtlas ? "Player" === te ? se : NP.q[ee].length : Me.numTexturesInAtlas
```

#### 885. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7410` → after: `L7913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7913) · [Before (L7410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7410)

```diff
-         IU = OU ? `${UU}Preview` : UU;
+         ne = ye ? `${ee}Preview` : ee;
```

#### 886. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7436` → after: `L7939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7939) · [Before (L7436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7436)

```diff
-       }), XU.setPickableForType(IU, !OU), XU.setCullableForType(IU, !OU), (0, mj.s)(ZU), {
+       }), We.setPickableForType(ne, !ye), We.setCullableForType(ne, !ye), (0, rP.t)(ve), {
```

#### 887. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7444-L7446` → after: `L7947-L7949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7947-L7949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7947-L7949) · [Before (L7444-L7446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7444-L7446)

```diff
-       return (0, Qj.f)({
-         name: `${UU}SpriteSheet${OU?"":"WithVisibleBackFaces"}`,
-         OF: jU,
+       return (0, gP.c)({
+         name: `${ee}SpriteSheet${ye?"":"WithVisibleBackFaces"}`,
+         AN: Pe,
```

#### 888. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7454` → after: `L7957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7957) · [Before (L7454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7454)

```diff
-             samplingMode: pe.f.nearest
+             samplingMode: yN.c.nearest
```

#### 889. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7462` → after: `L7965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7965) · [Before (L7462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7462)

```diff
-           (0, Gj.e)(UU, nU, nU, FU), (0, Ke.n)(UU, hj.e), (0, Vj.c)(UU, (0, lU.h)().hu), (0, gj.e)(UU), (0, Ke.C)(UU)
+           (0, nP.b)(ee, Me, Me, qe), (0, YN.n)(ee, UP.e), (0, wP.c)(ee, (0, Le.g)().yR), (0, oP.b)(ee), (0, YN.C)(ee)
```

#### 890. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7472-L7474` → after: `L7975-L7977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7975-L7977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7975-L7977) · [Before (L7472-L7474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7472-L7474)

```diff
-       const OU = (0, lU.h)().hu.YM,
-         pU = FU ? `${UU}Preview` : UU;
-       if (!OU.hasType(pU)) throw new Error(`Thin instance manager not set up for ${UU}`);
+       const ye = (0, Le.g)().yR.YC,
+         Ye = qe ? `${ee}Preview` : ee;
+       if (!ye.hasType(Ye)) throw new Error(`Thin instance manager not set up for ${ee}`);
```

#### 891. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7476` → after: `L7979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7979) · [Before (L7476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7476)

```diff
-       eU && OU.iL(KU, !0);
+       Ne && ye.bZ(te, !0);
```

#### 892. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7480` → after: `L7983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7983) · [Before (L7480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7480)

```diff
-       return OU.setGroupEnabled(KU, "armour", TU), TU && OU.setGroup(KU, "armour", "aArmourTint", 1, 1, 1, 0), ue[UU].meshApi.updateMeshOverlayColour(KU, new nU.e(0, 0, 0, 0)), ue[UU].meshApi.updateMeshLightLevels(KU, qU.e), OU.getScale(KU).scaleInPlace(jU), OU.setDirty(KU, 0), K … [truncated]
+       return ye.setGroupEnabled(te, "armour", le), le && ye.setGroup(te, "armour", "aArmourTint", 1, 1, 1, 0), QN[ee].meshApi.updateMeshOverlayColour(te, new Me.g(0, 0, 0, 0)), QN[ee].meshApi.updateMeshLightLevels(te, Qe.e), ye.getScale(te).scaleInPlace(Pe), ye.setDirty(te, 0), t … [truncated]
```

#### 893. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7486` → after: `L7989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7989) · [Before (L7486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7486)

```diff
-         OE: LU
+         pW: Ze
```

#### 894. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7489` → after: `L7992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7992) · [Before (L7489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7489)

```diff
-       } = (0, Oe.e)(UU), cU = jU.hu.YM, NU = We(UU), XU = cU.sG(NU, 0);
+       } = (0, qN.c)(ee), Ke = Pe.yR.YC, ze = mN(ee), We = Ke.WU(ze, 0);
```

#### 895. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7491` → after: `L7994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7994) · [Before (L7491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7491)

```diff
-       "humanoidMesh" === SU.type ? (oU = Oj.q, EU = Oj.o) : (oU = Oj.k, EU = Oj.h), LU.T_(eU, LU.names.moveState), LU.T_(eU, "genericLifeformState"), LU.T_(eU, "genericLifeform", {
+       "humanoidMesh" === je.type ? (ke = qP.p, De = qP.l) : (ke = qP.h, De = qP.e), Ze.J3(Ne, Ze.names.moveState), Ze.J3(Ne, "genericLifeformState"), Ze.J3(Ne, "genericLifeform", {
```

#### 896. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7493-L7495` → after: `L7996-L7998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7996-L7998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L7996-L7998) · [Before (L7493-L7495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7493-L7495)

```diff
-           rM: NU,
-           Cx: XU
-         }), LU.T_(eU, "yN"), LU.T_(eU, "meshRotation", {
+           eC: ze,
+           uC: We
+         }), Ze.J3(Ne, "aK"), Ze.J3(Ne, "meshRotation", {
```

#### 897. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7501` → after: `L8004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8004) · [Before (L7501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7501)

```diff
-           modelYRotationOffset: null !== (OU = SU.modelYRotationOffset) && void 0 !== OU ? OU : 0
+           modelYRotationOffset: null !== (ye = je.modelYRotationOffset) && void 0 !== ye ? ye : 0
```

#### 898. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7504` → after: `L8007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8007) · [Before (L7504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7504)

```diff
-           const eU = UU.OE.lKU(jU),
+           const Ne = ee.pW.wte(Pe),
```

#### 899. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7506` → after: `L8009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8009) · [Before (L7506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7506)

```diff
-             FU = UU.rR.showPlayersInUnloadedChunks || !1;
+             qe = ee.jF.showPlayersInUnloadedChunks || !1;
```

#### 900. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7510` → after: `L8013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8013) · [Before (L7510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7510)

```diff
-           UU.OE.T_(jU, "inLoadedChunk", {
+           ee.pW.J3(Pe, "inLoadedChunk", {
```

#### 901. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7512` → after: `L8015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8015) · [Before (L7512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7512)

```diff
-               OU = FU, pU || (nU.setBooleanType("inLoadedChunk", FU), jU !== UU.rG && (eU.isLifeformMeshEnabled = FU))
+               ye = qe, Ye || (Me.setBooleanType("inLoadedChunk", qe), Pe !== ee.Ip && (Ne.isLifeformMeshEnabled = qe))
```

#### 902. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7515-L7516` → after: `L8018-L8019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8018-L8019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8018-L8019) · [Before (L7515-L7516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7515-L7516)

```diff
-           const KU = Lj.e.subscribe("showPlayersInUnloadedChunks", (FU => {
-               pU = FU, pU ? (nU.setBooleanType("inLoadedChunk", !0), eU.isLifeformMeshEnabled = !0) : (nU.setBooleanType("inLoadedChunk", OU), jU !== UU.rG && (eU.isLifeformMeshEnabled = OU))
+           const te = SP.b.subscribe("showPlayersInUnloadedChunks", (qe => {
+               Ye = qe, Ye ? (Me.setBooleanType("inLoadedChunk", !0), Ne.isLifeformMeshEnabled = !0) : (Me.setBooleanType("inLoadedChunk", ye), Pe !== ee.Ip && (Ne.isLifeformMeshEnabled = ye))
```

#### 903. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7518-L7519` → after: `L8021-L8022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8021-L8022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8021-L8022) · [Before (L7518-L7519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7518-L7519)

```diff
-             TU = BU.m.subscribe(`lifeformDisposed|${jU}`, (() => {
-               KU(), BU.m.unsubscribe(TU)
+             le = Je.l.subscribe(`lifeformDisposed|${Pe}`, (() => {
+               te(), Je.l.unsubscribe(le)
```

#### 904. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7521-L7523` → after: `L8024-L8026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8024-L8026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8024-L8026) · [Before (L7521-L7523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7521-L7523)

```diff
-         }(jU, eU), LU.T_(eU, "updateWalkingState", {
-           rM: NU,
-           Cx: XU,
+         }(Pe, Ne), Ze.J3(Ne, "updateWalkingState", {
+           eC: ze,
+           uC: We,
```

#### 905. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7525-L7534` → after: `L8028-L8037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8028-L8037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8028-L8037) · [Before (L7525-L7534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7525-L7534)

```diff
-         }), LU.T_(eU, LU.names[SU.type], {
-           rM: NU,
-           Cx: XU,
-           heldItemPositionParams: null !== (KU = SU.heldItemPositionParams) && void 0 !== KU ? KU : {},
-           maxWalkingAngleOverride: null !== (qU = SU.walkingLegSwingAngle) && void 0 !== qU ? qU : null
-         }), LU.T_(eU, "animator", {
-           rM: NU,
-           Cx: XU,
-           modelLifeformType: null !== (uU = SU.lifeformTypeForModelOverride) && void 0 !== uU ? uU : UU
-         }), we.b.hasAnimation(UU) && LU.T_(eU, "rigAnimation", {
+         }), Ze.J3(Ne, Ze.names[je.type], {
+           eC: ze,
+           uC: We,
+           heldItemPositionParams: null !== (te = je.heldItemPositionParams) && void 0 !== te ? te : {},
+           maxWalkingAngleOverride: null !== (Qe = je.walkingLegSwingAngle) && void 0 !== Qe ? Qe : null
+         }), Ze.J3(Ne, "animator", {
+           eC: ze,
+           uC: We,
+           modelLifeformType: null !== (xe = je.lifeformTypeForModelOverride) && void 0 !== xe ? xe : ee
+         }), lN.d.hasAnimation(ee) && Ze.J3(Ne, "rigAnimation", {
```

#### 906. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7536` → after: `L8039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8039) · [Before (L7536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7536)

```diff
-           rM: NU
+           eC: ze
```

#### 907. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7540-L7541` → after: `L8043-L8044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8043-L8044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8043-L8044) · [Before (L7540-L7541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7540-L7541)

```diff
-             OE: nU
-           } = jU, FU = (0, Oe.e)(UU), OU = nU.lKU(eU), KU = nU.getState(eU, nU.names.gu);
+             pW: Me
+           } = Pe, qe = (0, qN.c)(ee), ye = Me.wte(Ne), te = Me.getState(Ne, Me.names.sR);
```

#### 908. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7544` → after: `L8047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8047) · [Before (L7544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7544)

```diff
-               OU.meshEnabledCombinator.setBooleanType(UU, jU), nU.getState(eU, nU.names.gu).enabledCombinator.setBooleanType(UU, jU)
+               ye.meshEnabledCombinator.setBooleanType(ee, Pe), Me.getState(Ne, Me.names.sR).enabledCombinator.setBooleanType(ee, Pe)
```

#### 909. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7547` → after: `L8050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8050) · [Before (L7547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7547)

```diff
-               const OU = nU.getState((0, pU.b)(eU), FU.meshMetadata.type);
+               const ye = Me.getState((0, Ye.d)(Ne), qe.meshMetadata.type);
```

#### 910. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7549` → after: `L8052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8052) · [Before (L7549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7549)

```diff
-                 jU.hu.YM.setVisibility(OU.rM, UU)
+                 Pe.yR.YC.setVisibility(ye.eC, ee)
```

#### 911. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7553` → after: `L8056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8056) · [Before (L7553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7553)

```diff
-                 const FU = nU.U_(eU);
+                 const qe = Me.K4(Ne);
```

#### 912. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7556` → after: `L8059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8059) · [Before (L7556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7556)

```diff
-                     rM: eU
+                     eC: Ne
```

#### 913. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7559-L7560` → after: `L8062-L8063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8062-L8063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8062-L8063) · [Before (L7559-L7560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7559-L7560)

```diff
-                     jU.hu.YM.iL(eU, UU)
-                   } else FU.mesh.name !== zU.d.SKYBOX && (FU.mesh.isVisible = UU)
+                     Pe.yR.YC.bZ(Ne, ee)
+                   } else qe.mesh.name !== He.e.SKYBOX && (qe.mesh.isVisible = ee)
```

#### 914. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7563` → after: `L8066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8066) · [Before (L7563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7563)

```diff
-               nU.getState(eU, nU.names.gu).enabledCombinator.setBooleanType("visible", UU)
+               Me.getState(Ne, Me.names.sR).enabledCombinator.setBooleanType("visible", ee)
```

#### 915. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7567` → after: `L8070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8070) · [Before (L7567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7567)

```diff
-                 KU = jU.OE.getState((0, pU.b)(eU), FU.meshMetadata.type);
+                 te = Pe.pW.getState((0, Ye.d)(Ne), qe.meshMetadata.type);
```

#### 916. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7569` → after: `L8072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8072) · [Before (L7569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7569)

```diff
-               const wU = (0, lU.h)().hu.YM,
+               const se = (0, Le.g)().yR.YC,
```

#### 917. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7571` → after: `L8074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8074) · [Before (L7571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7571)

```diff
-                   rM: qU
+                   eC: Qe
```

#### 918. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7574` → after: `L8077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8077) · [Before (L7574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7574)

```diff
-               const uU = jU.OE.getState((0, pU.b)(eU), "animator"),
+               const xe = Pe.pW.getState((0, Ye.d)(Ne), "animator"),
```

#### 919. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7576` → after: `L8079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8079) · [Before (L7576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7576)

```diff
-                 JU = AU ? pj.m : wU.getNodeNames(qU);
+                 me = Re ? yP.i : se.getNodeNames(Qe);
```

#### 920. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7581` → after: `L8084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8084) · [Before (L7581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7581)

```diff
-                   eU = null !== (WU = OU[UU]) && void 0 !== WU ? WU : [1, 1, 1];
+                   Ne = null !== (he = ye[ee]) && void 0 !== he ? he : [1, 1, 1];
```

#### 921. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7585` → after: `L8088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8088) · [Before (L7585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7585)

```diff
-             AU = jU.wA[jU.rG][eU];
+             Re = Pe.jR[Pe.Ip][Ne];
```

#### 922. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7587` → after: `L8090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8090) · [Before (L7587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7587)

```diff
-           const JU = BU.m.subscribe(`otherEntitySettingsClientifiedEId|${eU}|_isAlive`, (UU => {
+           const me = Je.l.subscribe(`otherEntitySettingsClientifiedEId|${Ne}|_isAlive`, (ee => {
```

#### 923. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7590` → after: `L8093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8093) · [Before (L7590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7590)

```diff
-             WU = BU.m.subscribe(`otherEntitySettingsClientifiedEId|${eU}|canSee`, (UU => {
+             he = Je.l.subscribe(`otherEntitySettingsClientifiedEId|${Ne}|canSee`, (ee => {
```

#### 924. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7593` → after: `L8096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8096) · [Before (L7593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7593)

```diff
-             aU = BU.m.subscribe(`otherEntitySettingsClientifiedEId|${eU}|_invisibleEffect`, (UU => {
+             ue = Je.l.subscribe(`otherEntitySettingsClientifiedEId|${Ne}|_invisibleEffect`, (ee => {
```

#### 925. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7596` → after: `L8099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8099) · [Before (L7596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7596)

```diff
-             fU = BU.m.subscribe(`otherEntitySettingsClientifiedEId|${eU}|meshScaling`, (UU => {
+             Xe = Je.l.subscribe(`otherEntitySettingsClientifiedEId|${Ne}|meshScaling`, (ee => {
```

#### 926. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7600` → after: `L8103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8103) · [Before (L7600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7600)

```diff
-           if (eU === jU.rG) {
+           if (Ne === Pe.Ip) {
```

#### 927. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7604-L7605` → after: `L8107-L8108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8107-L8108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8107-L8108) · [Before (L7604-L7605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7604-L7605)

```diff
-             tU = BU.m.subscribe(`otherEntitySettingsClientifiedEId|${jU.rG}|_isAlive`, (eU => {
-               const nU = jU.OE.TFU(jU.rG);
+             de = Je.l.subscribe(`otherEntitySettingsClientifiedEId|${Pe.Ip}|_isAlive`, (Ne => {
+               const Me = Pe.pW.Zqe(Pe.Ip);
```

#### 928. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7609` → after: `L8112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8112) · [Before (L7609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7609)

```diff
-               } else UU.gravityMultiplier = nU.gravityMultiplier, nU.gravityMultiplier = 0, nU.xW[0] = 0, nU.xW[1] = 0, nU.xW[2] = 0, nU.gFU[0] = 0, nU.gFU[1] = 0, nU.gFU[2] = 0, nU.QFU[0] = 0, nU.QFU[1] = 0, nU.QFU[2] = 0
+               } else ee.gravityMultiplier = Me.gravityMultiplier, Me.gravityMultiplier = 0, Me.Hu[0] = 0, Me.Hu[1] = 0, Me.Hu[2] = 0, Me.qye[0] = 0, Me.qye[1] = 0, Me.qye[2] = 0, Me.yye[0] = 0, Me.yye[1] = 0, Me.yye[2] = 0
```

#### 929. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7612-L7613` → after: `L8115-L8116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8115-L8116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8115-L8116) · [Before (L7612-L7613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7612-L7613)

```diff
-           const HU = BU.m.subscribe(`lifeformDisposed|${eU}`, (() => {
-             BU.m.unsubscribe(JU), BU.m.unsubscribe(WU), BU.m.unsubscribe(aU), BU.m.unsubscribe(fU), BU.m.unsubscribe(tU), BU.m.unsubscribe(HU)
+           const Ve = Je.l.subscribe(`lifeformDisposed|${Ne}`, (() => {
+             Je.l.unsubscribe(me), Je.l.unsubscribe(he), Je.l.unsubscribe(ue), Je.l.unsubscribe(Xe), Je.l.unsubscribe(de), Je.l.unsubscribe(Ve)
```

#### 930. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7615-L7616` → after: `L8118-L8119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8118-L8119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8118-L8119) · [Before (L7615-L7616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7615-L7616)

```diff
-         }(UU, jU, eU), LU.T_(eU, LU.names.mesh, {
-           xFU: "humanoidMesh" === SU.type ? UU => {
+         }(ee, Pe, Ne), Ze.J3(Ne, Ze.names.mesh, {
+           Rye: "humanoidMesh" === je.type ? ee => {
```

#### 931. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7618` → after: `L8121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8121) · [Before (L7618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7618)

```diff
-             const OU = LU.qKU(eU),
+             const ye = Ze.Ate(Ne),
```

#### 932. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7622` → after: `L8125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8125) · [Before (L7622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7622)

```diff
-               KU = null !== (nU = OU.ridingVehicleEId) && void 0 !== nU ? nU : null;
+               te = null !== (Me = ye.ridingVehicleEId) && void 0 !== Me ? Me : null;
```

#### 933. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7625-L7626` → after: `L8128-L8129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8128-L8129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8128-L8129) · [Before (L7625-L7626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7625-L7626)

```diff
-               const nU = jU.bloxd.getEntityHeading(null !== KU && void 0 !== KU ? KU : eU, !0);
-               Rj().GA(UU, pU, Rj().ZERO, nU)
+               const Me = Pe.bloxd.getEntityHeading(null !== te && void 0 !== te ? te : Ne, !0);
+               FP().CR(ee, Ye, FP().ZERO, Me)
```

#### 934. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7630` → after: `L8133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8133) · [Before (L7630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7630)

```diff
-               const OU = UU.OE.getState(jU, "animator");
+               const ye = ee.pW.getState(Pe, "animator");
```

#### 935. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7634` → after: `L8137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8137) · [Before (L7634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7634)

```diff
-                 rM: KU
+                 eC: te
```

#### 936. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7636-L7637` → after: `L8139-L8140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8139-L8140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8139-L8140) · [Before (L7636-L7637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7636-L7637)

```diff
-               if ((0, ZU.g)(UU, jU, KU)) return;
-               const TU = null !== (nU = OU.getDrawnNode(Bj)) && void 0 !== nU ? nU : OU.getDrawnNode(Zj);
+               if ((0, ve.d)(ee, Pe, te)) return;
+               const le = null !== (Me = ye.getDrawnNode(DP)) && void 0 !== Me ? Me : ye.getDrawnNode(JP);
```

#### 937. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7640` → after: `L8143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8143) · [Before (L7640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7640)

```diff
-               null !== wU && (FU.h.TransformNormalFromFloatsToRef(TU.currentPosX, TU.currentPosY, TU.currentPosZ, pU.getNodeWorldMatrix(KU, wU), rj), eU[0] += rj.x, eU[1] += rj.y, eU[2] += rj.z)
+               null !== se && (qe.k.TransformNormalFromFloatsToRef(le.currentPosX, le.currentPosY, le.currentPosZ, Ye.getNodeWorldMatrix(te, se), vP), Ne[0] += vP.x, Ne[1] += vP.y, Ne[2] += vP.z)
```

#### 938. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7643-L7644` → after: `L8146-L8147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8146-L8147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8146-L8147) · [Before (L7643-L7644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7643-L7644)

```diff
-           rM: NU,
-           Cx: XU,
+           eC: ze,
+           uC: We,
```

#### 939. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7646-L7650` → after: `L8149-L8153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8149-L8153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8149-L8153) · [Before (L7646-L7650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7646-L7650)

```diff
-           xG: !1,
-           q_: !1
-         }), LU.T_(eU, LU.names.cape);
-       const rU = (0, tU.b)(jU).getFloating((0, pU.b)(eU));
-       LU.T_(eU, "floating", rU ? {
+           pU: !1,
+           B3: !1
+         }), Ze.J3(Ne, Ze.names.cape);
+       const pe = (0, de.e)(Pe).getFloating((0, Ye.d)(Ne));
+       Ze.J3(Ne, "floating", pe ? {
```

#### 940. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7652` → after: `L8155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8155) · [Before (L7652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7652)

```diff
-         VU: rU.VU
+         vq: pe.vq
```

#### 941. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7654-L7656` → after: `L8157-L8159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8157-L8159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8157-L8159) · [Before (L7654-L7656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7654-L7656)

```diff
-       const YU = LU.lKU(eU).meshEnabledCombinator.getTotalBooleanVal();
-       if (cU.iL(NU, YU), cU.setEntityId(NU, eU), cU.setPickable(NU, (0, Te.c)(eU)), Re(UU)) {
-         LU.T_(eU, LU.names.meshAttachments);
+       const Ae = Ze.wte(Ne).meshEnabledCombinator.getTotalBooleanVal();
+       if (Ke.bZ(ze, Ae), Ke.setEntityId(ze, Ne), Ke.setPickable(ze, (0, tN.g)(Ne)), FN(ee)) {
+         Ze.J3(Ne, Ze.names.meshAttachments);
```

#### 942. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7659` → after: `L8162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8162) · [Before (L7659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7659)

```diff
-           for (const jU of pj.c) {
+           for (const Pe of yP.b) {
```

#### 943. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7665-L7666` → after: `L8168-L8169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8168-L8169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8168-L8169) · [Before (L7665-L7666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7665-L7666)

```diff
-           for (const eU of (0, tU.b)(UU).getAttachments(jU)) DU(UU, eU)
-         }(jU, (0, pU.b)(eU)), "Player" === UU) {
+           for (const Ne of (0, de.e)(ee).getAttachments(Pe)) Fe(ee, Ne)
+         }(Pe, (0, Ye.d)(Ne)), "Player" === ee) {
```

#### 944. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7669` → after: `L8172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8172) · [Before (L7669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7669)

```diff
-           const jU = (0, pU.b)(eU),
+           const Pe = (0, Ye.d)(Ne),
```

#### 945. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7671` → after: `L8174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8174) · [Before (L7671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7671)

```diff
-           for (const UU of Kj.o) wU[eU][UU] && nU.updatePlayerCosmetic(jU, NU, UU, wU[eU][UU])
+           for (const ee of YP.p) se[Ne][ee] && Me.updatePlayerCosmetic(Pe, ze, ee, se[Ne][ee])
```

#### 946. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7673-L7674` → after: `L8176-L8177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8176-L8177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8176-L8177) · [Before (L7673-L7674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7673-L7674)

```diff
-         eU === jU.rG || null !== (IU = (0, lU.d)().client) && void 0 !== IU && IU.isReplayMode() || (LU.T_(eU, "proximityHide"), BU.m.Au(`otherPlayerTeleported|${eU}`, {
-           pos: jU.OE.jR(eU)
+         Ne === Pe.Ip || null !== (ne = (0, Le.d)().client) && void 0 !== ne && ne.isReplayMode() || (Ze.J3(Ne, "proximityHide"), Je.l.Dx(`otherPlayerTeleported|${Ne}`, {
+           pos: Pe.pW.oV(Ne)
```

#### 947. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7677-L7678` → after: `L8180-L8181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8180-L8181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8180-L8181) · [Before (L7677-L7678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7677-L7678)

```diff
-       LU.getState(eU, LU.names.gu).size = uj, LU.T_(eU, "proximityFade", {
-         serverOpacity: null !== (AU = null === (JU = jU.wA[jU.rG][eU]) || void 0 === JU ? void 0 : JU.opacity) && void 0 !== AU ? AU : 1
+       Ze.getState(Ne, Ze.names.sR).size = QP, Ze.J3(Ne, "proximityFade", {
+         serverOpacity: null !== (Re = null === (me = Pe.jR[Pe.Ip][Ne]) || void 0 === me ? void 0 : me.opacity) && void 0 !== Re ? Re : 1
```

#### 948. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7681-L7682` → after: `L8184-L8185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8184-L8185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8184-L8185) · [Before (L7681-L7682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7681-L7682)

```diff
-       eU === jU.rG && (GU = jU.WG, BU.m.subscribe("initInfoReceived", (() => {
-         GU = jU.WG
+       Ne === Pe.Ip && (Ue = Pe.Cp, Je.l.subscribe("initInfoReceived", (() => {
+         Ue = Pe.Cp
```

#### 949. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7684-L7686` → after: `L8187-L8189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8187-L8189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8187-L8189) · [Before (L7684-L7686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7684-L7686)

```diff
-       const hU = (0, lU.d)().YV(eU);
-       fe[(0, pU.b)(eU)] = hU, kU(jU, eU, UU, hU);
-       const VU = BU.m.subscribe("otherEntitySettings|opacity", (UU => {
+       const we = (0, Le.d)().Jw(Ne);
+       HN[(0, Ye.d)(Ne)] = we, Ce(Pe, Ne, ee, we);
+       const Ee = Je.l.subscribe("otherEntitySettings|opacity", (ee => {
```

#### 950. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7692` → after: `L8195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8195) · [Before (L7692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7692)

```diff
-           const OU = jU.OE.AKU(eU);
+           const ye = Pe.pW.Ute(Ne);
```

#### 951. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7695` → after: `L8198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8198) · [Before (L7695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7695)

```diff
-         yU = BU.m.subscribe(`otherEntitySettingsClientifiedEId|${eU}|_invincible`, (UU => {
+         Te = Je.l.subscribe(`otherEntitySettingsClientifiedEId|${Ne}|_invincible`, (ee => {
```

#### 952. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7700` → after: `L8203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8203) · [Before (L7700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7700)

```diff
-         !UU && LU.aFU(eU, "flashingMeshOverlay") && LU.lFU(eU, "flashingMeshOverlay"), UU && !LU.aFU(eU, "flashingMeshOverlay") && LU.T_(eU, "flashingMeshOverlay")
+         !ee && Ze.pqe(Ne, "flashingMeshOverlay") && Ze.kqe(Ne, "flashingMeshOverlay"), ee && !Ze.pqe(Ne, "flashingMeshOverlay") && Ze.J3(Ne, "flashingMeshOverlay")
```

#### 953. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7702-L7703` → after: `L8205-L8206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8205-L8206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8205-L8206) · [Before (L7702-L7703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7702-L7703)

```diff
-       iU(null === (WU = jU.wA[jU.rG][eU]) || void 0 === WU ? void 0 : WU._invincible);
-       const gU = BU.m.subscribe(`otherEntitySettingsClientifiedEId|${eU}|zIndex`, (UU => {
+       oe(null === (he = Pe.jR[Pe.Ip][Ne]) || void 0 === he ? void 0 : he._invincible);
+       const ge = Je.l.subscribe(`otherEntitySettingsClientifiedEId|${Ne}|zIndex`, (ee => {
```

#### 954. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7706-L7707` → after: `L8209-L8210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8209-L8210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8209-L8210) · [Before (L7706-L7707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7706-L7707)

```diff
-       cU.setRenderingGroupId(NU, null !== (aU = null === (fU = jU.wA[jU.rG][eU]) || void 0 === fU ? void 0 : fU.zIndex) && void 0 !== aU ? aU : 0);
-       const QU = BU.m.subscribe(`otherEntitySettingsClientifiedEId|${eU}|overlayColour`, (UU => {
+       Ke.setRenderingGroupId(ze, null !== (ue = null === (Xe = Pe.jR[Pe.Ip][Ne]) || void 0 === Xe ? void 0 : Xe.zIndex) && void 0 !== ue ? ue : 0);
+       const Ge = Je.l.subscribe(`otherEntitySettingsClientifiedEId|${Ne}|overlayColour`, (ee => {
```

#### 955. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7714-L7715` → after: `L8217-L8218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8217-L8218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8217-L8218) · [Before (L7714-L7715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7714-L7715)

```diff
-           const jU = (0, zj.S)(UU);
-           FU = new nU.e(jU[0] / 255, jU[1] / 255, jU[2] / 255, .5)
+           const Pe = (0, uP.O)(ee);
+           qe = new Me.g(Pe[0] / 255, Pe[1] / 255, Pe[2] / 255, .5)
```

#### 956. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7717` → after: `L8220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8220) · [Before (L7717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7717)

```diff
-         jU.OE.TKU(eU).overlayColourOverride = FU
+         Pe.pW.vte(Ne).overlayColourOverride = qe
```

#### 957. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7719-L7721` → after: `L8222-L8224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8222-L8224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8222-L8224) · [Before (L7719-L7721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7719-L7721)

```diff
-       CU(null !== (HU = null === (RU = jU.wA[jU.rG][eU]) || void 0 === RU ? void 0 : RU.overlayColour) && void 0 !== HU ? HU : null);
-       const mU = BU.m.subscribe(`entityScale|${eU}`, (nU => {
-         fe[(0, pU.b)(eU)] = nU, kU(jU, eU, UU, nU)
+       re(null !== (Ve = null === (Se = Pe.jR[Pe.Ip][Ne]) || void 0 === Se ? void 0 : Se.overlayColour) && void 0 !== Ve ? Ve : null);
+       const Be = Je.l.subscribe(`entityScale|${Ne}`, (Me => {
+         HN[(0, Ye.d)(Ne)] = Me, Ce(Pe, Ne, ee, Me)
```

#### 958. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7726-L7727` → after: `L8229-L8230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8229-L8230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8229-L8230) · [Before (L7726-L7727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7726-L7727)

```diff
-         const OU = (0, Oe.e)(eU),
-           KU = UU.OE.getState((0, pU.b)(jU), OU.meshMetadata.type);
+         const ye = (0, qN.c)(Ne),
+           te = ee.pW.getState((0, Ye.d)(Pe), ye.meshMetadata.type);
```

#### 959. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7730` → after: `L8233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8233) · [Before (L7730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7730)

```diff
-           rM: TU
+           eC: le
```

#### 960. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7735` → after: `L8238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8238) · [Before (L7735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7735)

```diff
-         } = aj(nU, eU), qU = UU.hu.YM, uU = (0, pU.b)(jU);
+         } = hP(Me, Ne), Qe = ee.yR.YC, xe = (0, Ye.d)(Pe);
```

#### 961. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7738` → after: `L8241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8241) · [Before (L7738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7738)

```diff
-           const UU = qU.sG(TU, 0).scale;
+           const ee = Qe.WU(le, 0).scale;
```

#### 962. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7741-L7743` → after: `L8244-L8246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8244-L8246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8244-L8246) · [Before (L7741-L7743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7741-L7743)

```diff
-         const lU = nU * (null !== (FU = OU.modelScale) && void 0 !== FU ? FU : 1);
-         UU.OE.getState(uU, "animator").setNodeOwnScale(0, AU[0] * lU, AU[1] * lU, AU[2] * lU);
-         const JU = UU.OE.getState(uU, UU.OE.names.gu);
+         const Le = Me * (null !== (qe = ye.modelScale) && void 0 !== qe ? qe : 1);
+         ee.pW.getState(xe, "animator").setNodeOwnScale(0, Re[0] * Le, Re[1] * Le, Re[2] * Le);
+         const me = ee.pW.getState(xe, ee.pW.names.sR);
```

#### 963. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7746-L7747` → after: `L8249-L8250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8249-L8250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8249-L8250) · [Before (L7746-L7747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7746-L7747)

```diff
-       const sU = BU.m.subscribe(`lifeformDisposed|${eU}`, (() => {
-         BU.m.unsubscribe(VU), BU.m.unsubscribe(yU), BU.m.unsubscribe(gU), BU.m.unsubscribe(QU), BU.m.unsubscribe(mU), BU.m.unsubscribe(sU), eU !== jU.rG && delete ze[eU]
+       const fe = Je.l.subscribe(`lifeformDisposed|${Ne}`, (() => {
+         Je.l.unsubscribe(Ee), Je.l.unsubscribe(Te), Je.l.unsubscribe(ge), Je.l.unsubscribe(Ge), Je.l.unsubscribe(Be), Je.l.unsubscribe(fe), Ne !== Pe.Ip && delete uN[Ne]
```

#### 964. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7749` → after: `L8252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8252) · [Before (L7749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7749)

```diff
-       BU.m.Au(`lifeformSetupFinished|${eU}`)
+       Je.l.Dx(`lifeformSetupFinished|${Ne}`)
```

#### 965. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7758` → after: `L8261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8261) · [Before (L7758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7758)

```diff
-       return null !== (jU = null === (eU = ze[(0, pU.b)(UU)]) || void 0 === eU || null === (nU = eU.Helmet) || void 0 === nU ? void 0 : nU.itemName) && void 0 !== jU ? jU : null
+       return null !== (Pe = null === (Ne = uN[(0, Ye.d)(ee)]) || void 0 === Ne || null === (Me = Ne.Helmet) || void 0 === Me ? void 0 : Me.itemName) && void 0 !== Pe ? Pe : null
```

#### 966. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7764-L7765` → after: `L8267-L8268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8267-L8268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8267-L8268) · [Before (L7764-L7765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7764-L7765)

```diff
-       const OU = (0, lU.h)(),
-         KU = (0, pU.b)(UU);
+       const ye = (0, Le.g)(),
+         te = (0, Ye.d)(ee);
```

#### 967. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7773-L7774` → after: `L8276-L8277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8276-L8277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8276-L8277) · [Before (L7773-L7774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7773-L7774)

```diff
-       const TU = OU.OE.DKU(KU);
-       if (null === (null !== (FU = null === TU || void 0 === TU ? void 0 : TU.rM) && void 0 !== FU ? FU : null) || !ue) return;
+       const le = ye.pW.fte(te);
+       if (null === (null !== (qe = null === le || void 0 === le ? void 0 : le.eC) && void 0 !== qe ? qe : null) || !QN) return;
```

#### 968. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7779` → after: `L8282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8282) · [Before (L7779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7779)

```diff
-       if (uU) qU.updatePlayerArmour(KU, jU, null, null, null), (0, JU.e)(KU, jU, uU) && (0, WU.i)(OU, KU);
+       if (xe) Qe.updatePlayerArmour(te, Pe, null, null, null), (0, me.g)(te, Pe, xe) && (0, he.d)(ye, te);
```

#### 969. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7781-L7783` → after: `L8284-L8286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8284-L8286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8284-L8286) · [Before (L7781-L7783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7781-L7783)

```diff
-         (0, JU.e)(KU, jU, null);
-         const UU = eU ? (0, fj.i)(eU) : null,
-           FU = eU ? (0, tj.e)(eU) : null;
+         (0, me.g)(te, Pe, null);
+         const ee = Ne ? (0, HP.h)(Ne) : null,
+           qe = Ne ? (0, XP.g)(Ne) : null;
```

#### 970. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7785` → after: `L8288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8288) · [Before (L7785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7785)

```diff
-       }(0, JU.i)(KU)
+       }(0, me.j)(te)
```

#### 971. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7789` → after: `L8292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8292) · [Before (L7789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7789)

```diff
-       return "Player" === UU || "Player" === (0, Oe.e)(UU).meshMetadata.lifeformTypeForModelOverride
+       return "Player" === ee || "Player" === (0, qN.c)(ee).meshMetadata.lifeformTypeForModelOverride
```

#### 972. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7792-L7794` → after: `L8295-L8297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8295-L8297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8295-L8297) · [Before (L7792-L7794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7792-L7794)

```diff
-         rG: UU
-       } = (0, lU.h)();
-       for (const jU of pj.c) De(UU, jU, null, null);
+         Ip: ee
+       } = (0, Le.g)();
+       for (const Pe of yP.b) VN(ee, Pe, null, null);
```

#### 973. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7798` → after: `L8301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8301) · [Before (L7798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7798)

```diff
-   45549: (UU, jU, eU) => {
+   45047: (ee, Pe, Ne) => {
```

#### 974. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7800` → after: `L8303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8303) · [Before (L7800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7800)

```diff
-       e: () => wU
+       c: () => se
```

#### 975. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7802-L7806` → after: `L8305-L8309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8305-L8309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8305-L8309) · [Before (L7802-L7806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7802-L7806)

```diff
-     var nU = eU(43960),
-       FU = eU(3454),
-       OU = eU(45356),
-       pU = eU(43966),
-       KU = eU(45552);
+     var Me = Ne(43520),
+       qe = Ne(3377),
+       ye = Ne(44895),
+       Ye = Ne(43529),
+       te = Ne(45049);
```

#### 976. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7820` → after: `L8323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8323) · [Before (L7820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7820)

```diff
-           if (void 0 !== eU[TU.name]) TU.eFU("aAtlasIdx1", 1), TU.eFU("aArmourTint", 4), TU.eFU("aEnchantmentColour", 3), TU.eFU("aEnchantmentSpeed", 1), TU.PnU.aAtlasIdx1 = 0, TU.PnU.aArmourTint = new nU.e(1, 1, 1, 0), TU.PnU.aEnchantmentColour = new nU.c(0, 0, 0), TU.PnU.aEncha … [truncated]
+           if (void 0 !== Ne[le.name]) le.uqe("aAtlasIdx1", 1), le.uqe("aArmourTint", 4), le.uqe("aEnchantmentColour", 3), le.uqe("aEnchantmentSpeed", 1), le.Rqe.aAtlasIdx1 = 0, le.Rqe.aArmourTint = new Me.g(1, 1, 1, 0), le.Rqe.aEnchantmentColour = new Me.d(0, 0, 0), le.Rqe.aEncha … [truncated]
```

#### 977. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7822-L7824` → after: `L8325-L8327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8325-L8327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8325-L8327) · [Before (L7822-L7824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7822-L7824)

```diff
-             const UU = (0, KU.i)(FU.length);
-             for (let jU = 1; jU <= UU; jU++) TU.eFU((0, KU.f)(jU), 4);
-             for (let jU = 1; jU <= UU; jU++) TU.PnU[(0, KU.f)(jU)] = pU.k.FromArray(FU, 4 * (jU - 1))
+             const ee = (0, te.h)(qe.length);
+             for (let Pe = 1; Pe <= ee; Pe++) le.uqe((0, te.e)(Pe), 4);
+             for (let Pe = 1; Pe <= ee; Pe++) le.Rqe[(0, te.e)(Pe)] = Ye.l.FromArray(qe, 4 * (Pe - 1))
```

#### 978. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7826` → after: `L8329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8329) · [Before (L7826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7826)

```diff
-           TU.eFU("aOpacity", 1), TU.PnU.aOpacity = 1, TU.eFU("aLightLevels", 4), TU.PnU.aLightLevels = (0, OU.l)()
+           le.uqe("aOpacity", 1), le.Rqe.aOpacity = 1, le.uqe("aLightLevels", 4), le.Rqe.aLightLevels = (0, ye.r)()
```

#### 979. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7830` → after: `L8333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8333) · [Before (L7830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7830)

```diff
-         const eU = (0, FU.h)().hu.YM;
+         const Ne = (0, qe.g)().yR.YC;
```

#### 980. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7835` → after: `L8338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8338) · [Before (L7835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7835)

```diff
-         (0, FU.h)().hu.YM.setGroupEnabled(UU, jU, eU)
+         (0, qe.g)().yR.YC.setGroupEnabled(ee, Pe, Ne)
```

#### 981. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7838-L7839` → after: `L8341-L8342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8341-L8342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8341-L8342) · [Before (L7838-L7839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7838-L7839)

```diff
-         const eU = (0, FU.h)().hu.YM;
-         eU.set(UU, "aOpacity", jU), eU.J_(UU, "aOpacity", jU)
+         const Ne = (0, qe.g)().yR.YC;
+         Ne.set(ee, "aOpacity", Pe), Ne.Y5(ee, "aOpacity", Pe)
```

#### 982. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7842-L7843` → after: `L8345-L8346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8345-L8346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8345-L8346) · [Before (L7842-L7843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7842-L7843)

```diff
-         const eU = (0, FU.h)().hu.YM;
-         eU.set(UU, "aLightLevels", jU), eU.J_(UU, "aLightLevels", jU)
+         const Ne = (0, qe.g)().yR.YC;
+         Ne.set(ee, "aLightLevels", Pe), Ne.Y5(ee, "aLightLevels", Pe)
```

#### 983. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7846` → after: `L8349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8349) · [Before (L7846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7846)

```diff
-         const eU = (0, FU.h)().hu.YM;
+         const Ne = (0, qe.g)().yR.YC;
```

#### 984. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7852-L7853` → after: `L8355-L8356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8355-L8356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8355-L8356) · [Before (L7852-L7853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7852-L7853)

```diff
-           } = (0, KU.h)(Number(nU));
-           this.playerAtlasVec4s[UU][FU - 1][OU] = jU[nU], eU.setGroup(UU, "notArmour", `aAtlasIdx${FU}`, this.playerAtlasVec4s[UU][FU - 1])
+           } = (0, te.g)(Number(Me));
+           this.playerAtlasVec4s[ee][qe - 1][ye] = Pe[Me], Ne.setGroup(ee, "notArmour", `aAtlasIdx${qe}`, this.playerAtlasVec4s[ee][qe - 1])
```

#### 985. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7858` → after: `L8361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8361) · [Before (L7858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7858)

```diff
-   45536: (UU, jU, eU) => {
+   45036: (ee, Pe, Ne) => {
```

#### 986. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7862` → after: `L8365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8365) · [Before (L7862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7862)

```diff
-     var nU = eU(486),
+     var Me = Ne(468),
```

#### 987. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7864-L7875` → after: `L8367-L8378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8367-L8378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8367-L8378) · [Before (L7864-L7875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7864-L7875)

```diff
-       OU = eU(6291),
-       pU = eU(45540),
-       KU = eU(3368),
-       TU = eU(45549),
-       wU = eU(3454),
-       qU = eU(474),
-       uU = eU(45569),
-       AU = eU(4660),
-       lU = eU(45131),
-       JU = eU(45493),
-       WU = eU(45560),
-       aU = eU(45565);
+       ye = Ne(6232),
+       Ye = Ne(45045),
+       te = Ne(3302),
+       le = Ne(45047),
+       se = Ne(3377),
+       Qe = Ne(459),
+       xe = Ne(45060),
+       Re = Ne(4578),
+       Le = Ne(44657),
+       me = Ne(45004),
+       he = Ne(45053),
+       ue = Ne(45056);
```

#### 988. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7877` → after: `L8380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8380) · [Before (L7877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7877)

```diff
-     class fU extends TU.e {
+     class Xe extends le.c {
```

#### 989. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7885` → after: `L8388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8388) · [Before (L7885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7885)

```diff
-           const jU = null === UU || FU ? null : (0, wU.h)().OE.DKU(UU);
+           const Pe = null === ee || qe ? null : (0, se.g)().pW.fte(ee);
```

#### 990. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7887` → after: `L8390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8390) · [Before (L7887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7887)

```diff
-           if (jU) jU.walk = (0, aU.e)(null !== (OU = nU) && void 0 !== OU ? OU : (0, AU.d)("walk"));
+           if (Pe) Pe.walk = (0, ue.e)(null !== (ye = Me) && void 0 !== ye ? ye : (0, Re.b)("walk"));
```

#### 991. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7890-L7893` → after: `L8393-L8396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8393-L8396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8393-L8396) · [Before (L7890-L7893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7890-L7893)

```diff
-         nU ??= (0, AU.d)(eU);
-         const pU = (0, KU.l)(eU, nU);
-         if (!pU) return void console.error(`Error: ${nU} not a valid cosmetic of type ${eU}`);
-         const TU = (0, wU.h)();
+         Me ??= (0, Re.b)(Ne);
+         const Ye = (0, te.j)(Ne, Me);
+         if (!Ye) return void console.error(`Error: ${Me} not a valid cosmetic of type ${Ne}`);
+         const le = (0, se.g)();
```

#### 992. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7895` → after: `L8398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8398) · [Before (L7895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7895)

```diff
-         const WU = uU.d.indexOf(eU);
+         const he = xe.c.indexOf(Ne);
```

#### 993. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7898` → after: `L8401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8401) · [Before (L7898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7898)

```diff
-           const UU = null !== (zU = pU.atlasIdx) && void 0 !== zU ? zU : (0, KU.l)(eU, `${eU}_none`).atlasIdx;
+           const ee = null !== (He = Ye.atlasIdx) && void 0 !== He ? He : (0, te.j)(Ne, `${Ne}_none`).atlasIdx;
```

#### 994. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7905` → after: `L8408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8408) · [Before (L7905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7905)

```diff
-             OE: jU
+             pW: Pe
```

#### 995. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7910` → after: `L8413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8413) · [Before (L7910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7910)

```diff
-           const jU = (0, lU.m)(UU, eU, pU);
+           const Pe = (0, Le.l)(ee, Ne, Ye);
```

#### 996. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7913` → after: `L8416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8416) · [Before (L7913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7913)

```diff
-         qU && !FU && (0, JU.i)(TU, UU)
+         Qe && !qe && (0, me.d)(le, ee)
```

#### 997. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7918-L7920` → after: `L8421-L8423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8421-L8423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8421-L8423) · [Before (L7918-L7920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7918-L7920)

```diff
-         const TU = (0, wU.h)(),
-           uU = TU.OE.DKU(UU);
-         if (!uU) return void console.error(`Error: ${UU} not ready for updatePlayerArmour, ${uU}`);
+         const le = (0, se.g)(),
+           xe = le.pW.fte(ee);
+         if (!xe) return void console.error(`Error: ${ee} not ready for updatePlayerArmour, ${xe}`);
```

#### 998. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7922` → after: `L8425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8425) · [Before (L7922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7922)

```diff
-           lU = TU.hu.YM,
+           Le = le.yR.YC,
```

#### 999. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7924` → after: `L8427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8427) · [Before (L7924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7924)

```diff
-             rM: JU
+             eC: me
```

#### 1000. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7930` → after: `L8433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8433) · [Before (L7930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7930)

```diff
-             lU.setNode(JU, UU, "aAtlasIdx1", OU.e[eU]);
+             Le.setNode(me, ee, "aAtlasIdx1", ye.d[Ne]);
```

#### 1001. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7933` → after: `L8436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8436) · [Before (L7933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7933)

```diff
-             const KU = null !== (aU = pU.n[FU]) && void 0 !== aU ? aU : pU.n.None;
+             const te = null !== (ue = Ye.m[qe]) && void 0 !== ue ? ue : Ye.m.None;
```

#### 1002. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7935` → after: `L8438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8438) · [Before (L7935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7935)

```diff
-             const TU = null !== (zU = qU.jb[FU]) && void 0 !== zU ? zU : qU.jb.None;
+             const le = null !== (He = Qe.kb[qe]) && void 0 !== He ? He : Qe.kb.None;
```

#### 1003. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7942` → after: `L8445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8445) · [Before (L7942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7942)

```diff
-         const eU = (0, wU.h)(),
+         const Ne = (0, se.g)(),
```

#### 1004. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7944` → after: `L8447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8447) · [Before (L7944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7944)

```diff
-             OE: nU
+             pW: Me
```

#### 1005. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7946-L7948` → after: `L8449-L8451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8449-L8451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8449-L8451) · [Before (L7946-L7948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7946-L7948)

```diff
-           OU = UU === eU.rG ? nU.Y5(UU).R7 : nU.jR(UU),
-           pU = UU === eU.rG ? FU().ZERO : eU.cJ,
-           KU = eU.hu.YM;
+           ye = ee === Ne.Ip ? Me.yI(ee).mI : Me.oV(ee),
+           Ye = ee === Ne.Ip ? qe().ZERO : Ne.Gm,
+           te = Ne.yR.YC;
```

#### 1006. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7953` → after: `L8456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8456) · [Before (L7953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7953)

```diff
-           OU = UU.sG(jU, 0);
+           ye = ee.WU(Pe, 0);
```

#### 1007. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7981` → after: `L8484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8484) · [Before (L7981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7981)

```diff
-   45584: (UU, jU, eU) => {
+   45084: (ee, Pe, Ne) => {
```

#### 1008. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7983` → after: `L8486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8486) · [Before (L7983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7983)

```diff
-       e: () => ap
+       c: () => hY
```

#### 1009. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7985-L7989` → after: `L8488-L8492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8488-L8492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8488-L8492) · [Before (L7985-L7989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7985-L7989)

```diff
-     var nU = eU(45930),
-       FU = eU(45933),
-       OU = eU(38943),
-       pU = eU(45122),
-       KU = eU(486),
+     var Me = Ne(45419),
+       qe = Ne(45424),
+       ye = Ne(38488),
+       Ye = Ne(44652),
+       te = Ne(468),
```

#### 1010. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7991-L7998` → after: `L8494-L8501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8494-L8501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8494-L8501) · [Before (L7991-L7998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L7991-L7998)

```diff
-       wU = eU(45588),
-       qU = eU(45106),
-       uU = eU(3433);
-     var AU = eU(3454),
-       lU = (eU(45501), eU(3536)),
-       JU = eU(43960),
-       WU = eU(43966);
-     new JU.c(.2, .65, 1), new JU.c(1, .15, .05);
+       se = Ne(45087),
+       Qe = Ne(44637),
+       xe = Ne(3362);
+     var Re = Ne(3377),
+       Le = (Ne(45010), Ne(3472)),
+       me = Ne(43520),
+       he = Ne(43529);
+     new me.d(.2, .65, 1), new me.d(1, .15, .05);
```

#### 1011. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8000` → after: `L8503-L8518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8503-L8518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8503-L8518) · [Before (L8000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L8000)

```diff
-     const fU = [1, 2, 0, 8, 3, "i", 7, "e", "f", "d", 255, "length", 143, 168, "undefined", "a", void 0, 128, 4, 188, 63, 6, "fromCodePoint", 12, "push", 83, "b", 96, 5, !1, 51, !0, 85, 236, 91, 8191, 88, 13, 14, 224, null, 60, "h", 9, 196, 33, 217, "c", 186, 50, 178, 36, 101, 20 … [truncated]
+     const Xe = [60, 0, 1, 64, 59, "a", 9, 244, "e", "f", 161, 8, 255, "length", 2, "d", 4, "undefined", void 0, 120, 3, 209, 63, 6, "fromCodePoint", 7, 12, "push", 54, "b", 240, 238, 91, 5, 8191, 88, 13, 14, 109, "c", 135, 93, 127, 128, !0, !1, "g", 221, 185, 105, 169, 229, 46, 2 … [truncated]
+ 
+     function de(...ee) {
+       return ee[Xe[13]] = Xe[2], typeof ue[ee[Xe[1]]] === Xe[17] ? ue[ee[Xe[1]]] = function(...ee) {
+         for (Se(ee[Xe[13]] = Xe[2], ee[Xe[5]] = '^=>&@5)?A"1|b:MquWl;,4B*/g!mvR]<`{r8kQa9w6CHp.(h%djJ$VDe32OEYxUyN[zIPTso_XF+tfic7S#LZGK0~}n', ee[Xe[0]] = "" + (ee[Xe[1]] || ""), ee[-Xe[4]] = ee[Xe[0]].length, ee[Xe[10]] = [], ee[Xe[8]] = Xe[1], ee[Xe[9]] = Xe[1], ee[-Xe[7]] = -X … [truncated]
+           if (ee[Xe[6]] = ee[Xe[5]].indexOf(ee[Xe[0]][ee[-Xe[3]]]), ee[Xe[6]] !== -Xe[2])
+             if (ee[-Xe[7]] < Xe[1]) ee[-Xe[7]] = ee[Xe[6]];
+             else {
+               Se(ee[-Xe[7]] += ee[Xe[6]] * Xe[32], ee[Xe[8]] |= ee[-Xe[7]] << ee[Xe[9]], ee[Xe[9]] += (ee[-Xe[7]] & Xe[34]) > Xe[35] ? Xe[36] : Xe[37]);
+               do {
+                 Se(ee[Xe[10]].push(ee[Xe[8]] & Xe[12]), ee[Xe[8]] >>= Xe[11], ee[Xe[9]] -= Xe[11])
+               } while (ee[Xe[9]] > Xe[25]);
+               ee[-Xe[7]] = -Xe[2]
+             } return ee[-Xe[7]] > -Xe[2] && ee[Xe[10]].push((ee[Xe[8]] | ee[-Xe[7]] << ee[Xe[9]]) & Xe[12]), Ve(ee[Xe[10]])
+       }(He[ee[Xe[1]]]) : ue[ee[Xe[1]]]
+     }
```

#### 1012. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8003` → after: `L8521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8521) · [Before (L8003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L8003)

```diff
-       return UU[fU[11]] = fU[0], typeof MO !== fU[14] && MO ? (new MO).decode(new xO(UU[fU[2]])) : typeof vO !== fU[14] && vO ? vO.from(UU[fU[2]]).toString("utf-8") : Up(UU[fU[2]])
+       return ee[Xe[13]] = Xe[2], typeof Iy !== Xe[17] && Iy ? (new Iy).decode(new iy(ee[Xe[1]])) : typeof Oy !== Xe[17] && Oy ? Oy.from(ee[Xe[1]]).toString("utf-8") : by(ee[Xe[1]])
```

#### 1013. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8011-L8041` → after: `L8529-L8559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8529-L8559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8529-L8559) · [Before (L8011-L8041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L8011-L8041)

```diff
-     DU(aU = {}, zU = ["Ia0:)_5#&dP.eH,:/:;EyRTq|CEy+/b", 'W~7}58m2[w~nK7B#@M!2^vcC:MN%94i4BM"', "%Gm]a{J", "AqHNKU?#YG&`_B)jglQl>", "k*$vj`fj%lPkJ4=:=(Mb!BsC}e+F^<54@l2r", "mFj?^l$q$GxU+4PnM?H4|O}duCXrF4Cq{aV(uch^V_g8vOC#llH", "N,FLTCXm9KOT?H", "iDo2Ay|#H.ks2H", '6_z4K=/d3dmtwDg^ … [truncated]
-         DU(UU[fU[11]] = fU[2], UU[fU[13]] = [function() {
-           return globalThis
-         }, function() {
-           return global
-         }, function() {
-           return window
-         }, function() {
-           return new Function("return this")()
-         }], UU[fU[12]] = fU[16], UU[fU[9]] = []);
-         try {
-           DU(UU[fU[12]] = Object, UU[fU[9]][fU[24]]("".__proto__.constructor.name))
-         } catch (zU) {}
-         UU: for (UU[fU[7]] = fU[2]; UU[fU[7]] < UU[fU[13]][fU[11]]; UU[fU[7]]++) try {
-           for (UU[fU[12]] = UU[fU[13]][UU[fU[7]]](), UU[fU[8]] = fU[2]; UU[fU[8]] < UU[fU[9]][fU[11]]; UU[fU[8]]++)
-             if (typeof UU[fU[12]][UU[fU[9]][UU[fU[8]]]] === fU[14]) continue UU;
- ... (15 more removed lines; see GitHub link above)
+     Se(ue = {}, He = ["D&,f.f^", "Tv;Rj#MADNq&8>", '3"NXoeibZ;|]_E)a/[}J:', "*!Jfqt_lcV{", "&2<d7kqTO,UgCQW,_%>_AYqS0:qP2udmIJ<vtF+:z;$<_oURlRTFJ+^", ')`J`rx0RKO;c5x&l=Dx1adL?lb|%osdm>8u{PFbAE,>QS/"aAlgJmL{yQ:', 'pQ`dXY}6k25"_&`CHF=maxh2[yF=zgp!DM$1RE"=', "6*:e~hp/dY^{hs&Q>qjAH+a … [truncated]
+       Se(ee[Xe[13]] = Xe[1], ee[Xe[5]] = [function() {
+         return globalThis
+       }, function() {
+         return global
+       }, function() {
+         return window
+       }, function() {
+         return new Function("return this")()
+       }], ee[Xe[2]] = Xe[18], ee[Xe[14]] = []);
+       try {
+         Se(ee[Xe[2]] = Object, ee[Xe[14]][Xe[27]]("".__proto__.constructor.name))
+       } catch (He) {}
+       ee: for (ee[Xe[15]] = Xe[1]; ee[Xe[15]] < ee[Xe[5]][Xe[13]]; ee[Xe[15]]++) try {
+         for (ee[Xe[2]] = ee[Xe[5]][ee[Xe[15]]](), ee[Xe[16]] = Xe[1]; ee[Xe[16]] < ee[Xe[14]][Xe[13]]; ee[Xe[16]]++)
+           if (typeof ee[Xe[2]][ee[Xe[14]][ee[Xe[16]]]] === Xe[17]) continue ee;
+ ... (15 more added lines; see GitHub link above)
```

#### 1014. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8043` → after: `L8561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8561) · [Before (L8043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L8043)

```diff
-                 DU(UU[fU[6]] += UU[fU[5]] * fU[34], UU[fU[7]] |= UU[fU[6]] << UU[fU[8]], UU[fU[8]] += (UU[fU[6]] & fU[35]) > fU[36] ? fU[37] : fU[38]);
+                 Se(ee[Xe[25]] += ee[Xe[6]] * Xe[32], ee[Xe[33]] |= ee[Xe[25]] << ee[Xe[23]], ee[Xe[23]] += (ee[Xe[25]] & Xe[34]) > Xe[35] ? Xe[36] : Xe[37]);
```

#### 1015. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8045-L8080` → after: `L8563-L8566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8563-L8566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8563-L8566) · [Before (L8045-L8080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L8045-L8080)

```diff
-                   DU(UU[fU[9]].push(UU[fU[7]] & fU[10]), UU[fU[7]] >>= fU[3], UU[fU[8]] -= fU[3])
-                 } while (UU[fU[8]] > fU[6]);
-                 UU[fU[6]] = -fU[0]
-               } return UU[fU[6]] > -fU[0] && UU[fU[9]].push((UU[fU[7]] | UU[fU[6]] << UU[fU[8]]) & fU[10]), tU(UU[fU[9]])
-         }(zU[UU[fU[2]]]) : aU[UU[fU[2]]]
-       }(78) + "u" in HU && function(...UU) {
-         DU(UU[fU[11]] = fU[2], UU[fU[15]] = function(...jU) {
-           return jU[fU[11]] = fU[1], UU[-fU[25]]({}, jU[fU[2]], jU[fU[0]])
-         }, UU[-fU[25]] = function(...jU) {
-           if (DU(jU[fU[11]] = fU[4], jU[-fU[27]] = {}), jU[fU[2]][jU[fU[0]] + jU[fU[1]]] !== fU[16]) return jU[fU[2]][jU[fU[0]] + jU[fU[1]]];
-           if (jU[fU[0]] === jU[fU[1]]) return fU[31];
-           for (jU[fU[26]] = fU[2]; jU[fU[26]] < jU[fU[0]].length; jU[fU[26]]++) jU[-fU[27]][jU[fU[0]][jU[fU[26]]]] === fU[16] && (jU[-fU[27]][jU[fU[0]][jU[fU[26]]]] = fU[2]), jU[-fU[27]][jU[fU[1]][jU[fU[26]]]] === fU[16] && (jU[-fU[27]][jU[fU[1]][jU[fU[26]]]] = fU[2]), DU(jU[-fU[ … [truncated]
-           for (jU[fU[28]] in jU[-fU[27]])
-             if (jU[-fU[27]][jU[fU[28]]] !== fU[2]) return jU[fU[2]][jU[fU[0]] + jU[fU[1]]] = fU[29], fU[29];
-           for (jU[fU[30]] = fU[0]; jU[fU[30]] < jU[fU[0]].length; jU[fU[30]]++)
-             if (UU[-fU[25]](jU[fU[2]], jU[fU[0]].substr(fU[2], jU[fU[30]]), jU[fU[1]].substr(fU[2], jU[fU[30]])) && UU[-fU[25]](jU[fU[2]], jU[fU[0]].substr(jU[fU[30]]), jU[fU[1]].substr(jU[fU[30]])) || UU[-fU[25]](jU[fU[2]], jU[fU[0]].substr(fU[2], jU[fU[30]]), jU[fU[1]].substr(j … [truncated]
- ... (20 more removed lines; see GitHub link above)
+                   Se(ee[Xe[16]].push(ee[Xe[33]] & Xe[12]), ee[Xe[33]] >>= Xe[11], ee[Xe[23]] -= Xe[11])
+                 } while (ee[Xe[23]] > Xe[25]);
+                 ee[Xe[25]] = -Xe[2]
+               } return ee[Xe[25]] > -Xe[2] && ee[Xe[16]].push((ee[Xe[33]] | ee[Xe[25]] << ee[Xe[23]]) & Xe[12]), Ve(ee[Xe[16]])
```

#### 1016. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8110-L8112` → after: `L8569-L8571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8569-L8571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8569-L8571) · [Before (L8110-L8112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L8110-L8112)

```diff
-           function eU(...UU) {
-             return UU[fU[11]] = fU[0], typeof aU[UU[fU[2]]] === fU[14] ? aU[UU[fU[2]]] = jU(zU[UU[fU[2]]]) : aU[UU[fU[2]]]
-           }
+         function Pe(...Pe) {
+           return Pe[Xe[13]] = Xe[2], typeof ue[Pe[Xe[1]]] === Xe[17] ? ue[Pe[Xe[1]]] = ee(He[Pe[Xe[1]]]) : ue[Pe[Xe[1]]]
+         }
```

#### 1017. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8115-L8129` → after: `L8575-L8587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8575-L8587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8575-L8587) · [Before (L8115-L8129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L8115-L8129)

```diff
-             DU(UU[fU[11]] = fU[2], UU[fU[49]] = function(...jU) {
-               return DU(jU[fU[11]] = fU[0], jU[fU[15]] = []), (jU[fU[2]] === fU[0] || jU[fU[2]] >= fU[18]) && UU[fU[26]](jU[fU[15]], [], jU[fU[2]], fU[2]), jU[fU[15]]
-             }, UU[fU[26]] = function(...jU) {
-               for (jU[fU[11]] = fU[18], jU[fU[18]] = jU[fU[4]]; jU[fU[18]] < jU[fU[1]]; jU[fU[18]]++) {
-                 if (jU[fU[0]].length !== jU[fU[18]]) return;
-                 for (jU[fU[26]] = fU[2]; jU[fU[26]] < jU[fU[1]]; jU[fU[26]]++) UU[fU[47]](jU[fU[0]], [jU[fU[18]], jU[fU[26]]]) && (DU(jU[fU[0]].push([jU[fU[18]], jU[fU[26]]]), UU[fU[26]](jU[fU[2]], jU[fU[0]], jU[fU[1]], jU[fU[18]] + fU[0])), jU[fU[0]].length === jU[fU[1]] && jU[f … [truncated]
-               }
-             }, UU[-fU[46]] = function(...UU) {
-               for (DU(UU[fU[11]] = fU[0], UU[fU[15]] = [], UU[fU[26]] = UU[fU[2]].length), UU[fU[4]] = fU[2]; UU[fU[4]] < UU[fU[26]]; UU[fU[4]]++)
-                 for (UU[fU[15]][UU[fU[4]]] = "", UU[fU[18]] = fU[2]; UU[fU[18]] < UU[fU[26]]; UU[fU[18]]++) UU[fU[15]][UU[fU[4]]] += UU[fU[2]][UU[fU[4]]][fU[0]] === UU[fU[18]] ? "Q" : ".";
-               return UU[fU[15]]
-             }, UU[fU[47]] = function(...UU) {
-               for (DU(UU[fU[11]] = fU[1], UU[fU[48]] = UU[fU[2]].length), UU[fU[4]] = fU[2]; UU[fU[4]] < UU[fU[48]]; UU[fU[4]]++) {
-                 if (UU[fU[2]][UU[fU[4]]][fU[2]] === UU[fU[0]][fU[2]] || UU[fU[2]][UU[fU[4]]][fU[0]] === UU[fU[0]][fU[0]]) return fU[29];
-                 if (Math.abs((UU[fU[2]][UU[fU[4]]][fU[2]] - UU[fU[0]][fU[2]]) / (UU[fU[2]][UU[fU[4]]][fU[0]] - UU[fU[0]][fU[0]])) === fU[0]) return fU[29]
+             return ee[Xe[13]] = Xe[2], typeof ue[ee[Xe[1]]] === Xe[17] ? ue[ee[Xe[1]]] = function(ee) {
+               var Pe, Ne, Me, qe, ye, Ye, te;
+               for (Se(Pe = "" + (ee || ""), Ne = Pe.length, Me = [], qe = Xe[1], ye = Xe[1], Ye = -Xe[2]), te = Xe[1]; te < Ne; te++) {
+                 var le = 'y#;qjfLS5VtHozYXDegZW"mcJO@nP:K7xF.?~N{h,2&k4w1[<slvA3!9_M(TaR0=$}dr>p*QB%6+)8uE/]`^UCGI|bi'.indexOf(Pe[te]);
+                 if (le !== -Xe[2])
+                   if (Ye < Xe[1]) Ye = le;
+                   else {
+                     Se(Ye += le * Xe[32], qe |= Ye << ye, ye += (Ye & Xe[34]) > Xe[35] ? Xe[36] : Xe[37]);
+                     do {
+                       Se(Me.push(qe & Xe[12]), qe >>= Xe[11], ye -= Xe[11])
+                     } while (ye > Xe[25]);
+                     Ye = -Xe[2]
+                   }
```

#### 1018. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8131-L8132` → after: `L8589-L8590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8589-L8590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8589-L8590) · [Before (L8131-L8132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L8131-L8132)

```diff
-               return fU[31]
-             }, console.log(UU[fU[49]]))
+               return Ye > -Xe[2] && Me.push((qe | Ye << ye) & Xe[12]), Ve(Me)
+             }(He[ee[Xe[1]]]) : ue[ee[Xe[1]]]
```

#### 1019. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8134-L8149` → after: `L8592-L8609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8592-L8609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8592-L8609) · [Before (L8134-L8149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L8134-L8149)

```diff
-           UU(81) + "t" in HU && nU();
-           let FU = fU[29];
-           DU(setInterval((() => {
-             if (!FU && (fU[2], AU[fU[42]])()) {
-               function jU(...UU) {
-                 for (DU(UU[fU[11]] = fU[0], UU[fU[15]] = '^YZ.bEI|t/s?Nxf{oVuT[yrLJAcXDBHkC~hS2`4*P&(37W<Fiq)KQ8l_n1;]%Ov0Gz,>wR5MeUj:g@9#=$}6"a!dpm+', UU[fU[26]] = "" + (UU[fU[2]] || ""), UU[fU[47]] = UU[fU[26]].length, UU[-fU[52]] = [], UU[fU[7]] = fU[2], UU[-fU[51]] = fU[2], U … [truncated]
-                   if (UU[fU[5]] = UU[fU[15]].indexOf(UU[fU[26]][UU[-fU[50]]]), UU[fU[5]] !== -fU[0])
-                     if (UU[fU[6]] < fU[2]) UU[fU[6]] = UU[fU[5]];
-                     else {
-                       DU(UU[fU[6]] += UU[fU[5]] * fU[34], UU[fU[7]] |= UU[fU[6]] << UU[-fU[51]], UU[-fU[51]] += (UU[fU[6]] & fU[35]) > fU[36] ? fU[37] : fU[38]);
-                       do {
-                         DU(UU[-fU[52]].push(UU[fU[7]] & fU[10]), UU[fU[7]] >>= fU[3], UU[-fU[51]] -= fU[3])
-                       } while (UU[-fU[51]] > fU[6]);
-                       UU[fU[6]] = -fU[0]
-                     } return UU[fU[6]] > -fU[0] && UU[-fU[52]].push((UU[fU[7]] | UU[fU[6]] << UU[-fU[51]]) & fU[10]), tU(UU[-fU[52]])
-               }
+           ee[Xe[13]] = Xe[1], Se(ee[Xe[38]] = Pe(100) + Pe(101) + Pe(102) + Pe(103), ee[Xe[2]] = Pe(104) + Pe(Xe[49]) + Pe(106) + Pe(107) + Pe(108) + Pe(Xe[38]) + "?", ee[Xe[39]] = Pe(110) + Pe(111) + Pe(112) + Pe(113) + Pe(114), ee[Xe[38]].match(ee[Xe[2]] + ee[Xe[39]]))
+         }
+         de(99) + "3" in Fe && Ne();
+         let Me = Xe[45];
+         Se(setInterval((() => {
+           if (!Me && (0, Re[Xe[46]])()) {
+             function ee(...ee) {
+               for (Se(ee[Xe[13]] = Xe[2], ee[Xe[5]] = 'xBShXbsNOclfDPKw$H4yvU2@|o/]rARt6*W!Jup~>?MTnIL%0;C`}jZq[#(G)7_da="gE<.z,5:Ym318+kVi&Q^9{eF', ee[Xe[29]] = "" + (ee[Xe[1]] || ""), ee[-Xe[40]] = ee[Xe[29]].length, ee[Xe[15]] = [], ee[Xe[33]] = Xe[1], ee[Xe[41]] = Xe[1], ee[X … [truncated]
+                 if (ee[Xe[6]] = ee[Xe[5]].indexOf(ee[Xe[29]][ee[-Xe[32]]]), ee[Xe[6]] !== -Xe[2])
+                   if (ee[Xe[25]] < Xe[1]) ee[Xe[25]] = ee[Xe[6]];
+                   else {
+                     Se(ee[Xe[25]] += ee[Xe[6]] * Xe[32], ee[Xe[33]] |= ee[Xe[25]] << ee[Xe[41]], ee[Xe[41]] += (ee[Xe[25]] & Xe[34]) > Xe[35] ? Xe[36] : Xe[37]);
+                     do {
+                       Se(ee[Xe[15]].push(ee[Xe[33]] & Xe[12]), ee[Xe[33]] >>= Xe[11], ee[Xe[41]] -= Xe[11])
+                     } while (ee[Xe[41]] > Xe[25]);
+                     ee[Xe[25]] = -Xe[2]
+ ... (2 more added lines; see GitHub link above)
```

#### 1020. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8151-L8153` → after: `L8611-L8645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8611-L8645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8611-L8645) · [Before (L8151-L8153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L8151-L8153)

```diff
-               function eU(...UU) {
-                 return UU[fU[11]] = fU[0], typeof aU[UU[fU[2]]] === fU[14] ? aU[UU[fU[2]]] = jU(zU[UU[fU[2]]]) : aU[UU[fU[2]]]
-               }
+             function Pe(...Pe) {
+               return Pe[Xe[13]] = Xe[2], typeof ue[Pe[Xe[1]]] === Xe[17] ? ue[Pe[Xe[1]]] = ee(He[Pe[Xe[1]]]) : ue[Pe[Xe[1]]]
+             }
+             let Ne = {
+               [Pe(115) + "kq"]: Pe(116) + Pe(117),
+               [Pe(118) + Pe(119) + "jc"]: Pe(Xe[19]) + "sr",
+               [Pe(121)]: Pe(122) + Pe(123),
+               [Pe(124)]: Pe(125),
+               [Pe(126)]: Pe(Xe[42]),
+               [Pe(Xe[43]) + Pe(129) + "7m"]: "cm",
+               [Pe(130) + Pe(131)]: Pe(132),
+               [Pe(133) + Pe(134)]: Pe(Xe[40]) + "th",
+               [Pe(136)]: Pe(137),
+               [Pe(138) + Pe(139)]: Pe(140) + Pe(141)
+             };
+             Se(Me = Xe[44], (0, xe[Pe(142)])(Le.dc, Ne))
+ ... (19 more added lines; see GitHub link above)
```

#### 1021. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8155-L8169` → after: `L8647-L8664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8647-L8664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8647-L8664) · [Before (L8155-L8169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L8155-L8169)

```diff
-               function nU(...UU) {
-                 function jU(...UU) {
-                   return UU[fU[11]] = fU[0], typeof aU[UU[fU[2]]] === fU[14] ? aU[UU[fU[2]]] = function(...UU) {
-                     for (DU(UU[fU[11]] = fU[0], UU[fU[0]] = 'G6Sny)f&C|"rpiaD=%(ulk@BQ]T0!+zMv~$AV/wZs8?.2XjodK;*<Rm{H}_FUIP1[#37OELJx:tYNW^chgq,e5>`49b', UU[fU[53]] = "" + (UU[fU[2]] || ""), UU[fU[4]] = UU[fU[53]].length, UU[fU[9]] = [], UU[fU[28]] = fU[2], UU[fU[21]] = fU[2], U … [truncated]
-                       if (UU[fU[43]] = UU[fU[0]].indexOf(UU[fU[53]][UU[fU[54]]]), UU[fU[43]] !== -fU[0])
-                         if (UU[-fU[55]] < fU[2]) UU[-fU[55]] = UU[fU[43]];
-                         else {
-                           DU(UU[-fU[55]] += UU[fU[43]] * fU[34], UU[fU[28]] |= UU[-fU[55]] << UU[fU[21]], UU[fU[21]] += (UU[-fU[55]] & fU[35]) > fU[36] ? fU[37] : fU[38]);
-                           do {
-                             DU(UU[fU[9]].push(UU[fU[28]] & fU[10]), UU[fU[28]] >>= fU[3], UU[fU[21]] -= fU[3])
-                           } while (UU[fU[21]] > fU[6]);
-                           UU[-fU[55]] = -fU[0]
-                         } return UU[-fU[55]] > -fU[0] && UU[fU[9]].push((UU[fU[28]] | UU[-fU[55]] << UU[fU[21]]) & fU[10]), tU(UU[fU[9]])
-                   }(zU[UU[fU[2]]]) : aU[UU[fU[2]]]
-                 }
+         function Pe(...Pe) {
+           return Pe[Xe[13]] = Xe[2], typeof ue[Pe[Xe[1]]] === Xe[17] ? ue[Pe[Xe[1]]] = ee(He[Pe[Xe[1]]]) : ue[Pe[Xe[1]]]
+         }
+         let Ne = Xe[45];
+         Se(setInterval((() => {
+           if (!Ne && (0, Re[Xe[46]])()) {
+             function ee(...ee) {
+               for (Se(ee[Xe[13]] = Xe[2], ee[-Xe[49]] = ',EeMXiAKctPgqNhfWmJ.YlyFno8TZR(a#4)b}5]Vj<zO|sI+9?u1kH`_BQ$@US*%D>3/26:x~wL;C[rp!{0v^=G"d&7', ee[Xe[14]] = "" + (ee[Xe[1]] || ""), ee[Xe[20]] = ee[Xe[14]].length, ee[-Xe[53]] = [], ee[-Xe[51]] = Xe[1], ee[Xe[52]] = Xe[1], e … [truncated]
+                 if (ee[Xe[6]] = ee[-Xe[49]].indexOf(ee[Xe[14]][ee[Xe[11]]]), ee[Xe[6]] !== -Xe[2])
+                   if (ee[Xe[50]] < Xe[1]) ee[Xe[50]] = ee[Xe[6]];
+                   else {
+                     Se(ee[Xe[50]] += ee[Xe[6]] * Xe[32], ee[-Xe[51]] |= ee[Xe[50]] << ee[Xe[52]], ee[Xe[52]] += (ee[Xe[50]] & Xe[34]) > Xe[35] ? Xe[36] : Xe[37]);
+                     do {
+                       Se(ee[-Xe[53]].push(ee[-Xe[51]] & Xe[12]), ee[-Xe[51]] >>= Xe[11], ee[Xe[52]] -= Xe[11])
+                     } while (ee[Xe[52]] > Xe[25]);
+                     ee[Xe[50]] = -Xe[2]
+ ... (2 more added lines; see GitHub link above)
```

#### 1022. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8171-L8202` → after: `L8666-L8667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8666-L8667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8666-L8667) · [Before (L8171-L8202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L8171-L8202)

```diff
-                 function eU(...UU) {
-                   if (UU[fU[11]] = fU[0], !UU[fU[2]]) return -fU[0];
-                   const jU = eU(UU[fU[2]].left),
-                     nU = eU(UU[fU[2]].right),
-                     FU = Math.abs(jU - nU);
-                   if (jU === 1 / 0 || nU === 1 / 0 || FU > fU[0]) return 1 / 0;
-                   return Math.max(jU, nU) + fU[0]
-                 }
-                 UU[fU[11]] = fU[2], window[jU(fU[25]) + jU(84) + jU(fU[32]) + "_"] = {
-                   buildCharacterMap: function(...UU) {
-                     UU[fU[11]] = fU[0];
-                     const jU = {};
-                     for (let eU of UU[fU[2]].replace(/[^w]/g, "").toLowerCase()) jU[eU] = jU[eU] + fU[0] || fU[0];
-                     return jU
-                   },
-                   isAnagrams: function(...UU) {
- ... (16 more removed lines; see GitHub link above)
+             function Pe(Pe) {
+               return typeof ue[Pe] === Xe[17] ? ue[Pe] = ee(He[Pe]) : ue[Pe]
```

#### 1023. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8204-L8213` → after: `L8669-L8691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8669-L8691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8669-L8691) · [Before (L8204-L8213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L8204-L8213)

```diff
-           }), 14927), (fU[2], uU[UU(87) + eU(fU[36])])((() => {
-             FU = fU[29]
-           })))
-         }
-       })();
-     var RU = eU(474),
-       LU = eU(22),
-       SU = eU(10107),
-       cU = eU(811),
-       NU = eU(778);
+             let Me = {
+               "1g": Pe(145) + Pe(146) + "da",
+               [Pe(147)]: Pe(148) + Pe(149),
+               [Pe(150) + Pe(151)]: Pe(152) + Pe(153),
+               [Pe(154) + Pe(155) + "5l"]: Pe(156) + Pe(157),
+               ai: Pe(158) + Pe(159),
+               [Pe(160) + Pe(Xe[10])]: Pe(162) + Pe(163),
+               [Pe(164) + "9"]: Pe(165) + Pe(166),
+               [Pe(167) + Pe(168) + Xe[29]]: Pe(Xe[50]) + Pe(170) + "2b",
+               [Pe(171)]: Pe(172)
+             };
+             Se(Ne = Xe[44], (0, xe[Pe(173)])(Le.hc, Me))
+           }
+         }), 11702), (0, xe[Pe(174) + Pe(175)])((() => {
+           Ne = Xe[45]
+         })))
+ ... (7 more added lines; see GitHub link above)
```

#### 1024. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8224` → after: `L8702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8702) · [Before (L8224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L8224)

```diff
-           ...Object.fromEntries(RU.Jc.map((jU => [`Invisible ${jU} Light`, {
+           ...Object.fromEntries(Ze.zc.map((Pe => [`Invisible ${Pe} Light`, {
```

#### 1025. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8226` → after: `L8704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8704) · [Before (L8226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L8226)

```diff
-             altNames: [`${jU} Light Block`]
+             altNames: [`${Pe} Light Block`]
```

#### 1026. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8234` → after: `L8712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L8712) · [Before (L8234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L8234)

```diff
-       oU = ["Dirt", "Grass Block", "Pine Grass Block", "Jungle Grass Block", "Dry Grass Block", "Sand", "Red Sand", "Ash", "Clay", "Snow", "Ice", "Maple Log", "Ancient Maple Log", "Maple Wood Planks", "Stone", "Messy Stone", "Smooth Stone", "Diorite", "Smooth Diorite", "Andesite" … [truncated]
+       De = ["Dirt", "Grass Block", "Pine Grass Block", "Jungle Grass Block", "Dry Grass Block", "Sand", "Red Sand", "Ash", "Clay", "Snow", "Ice", "Maple Log", "Ancient Maple Log", "Maple Wood Planks", "Stone", "Messy Stone", "Smooth Stone", "Diorite", "Smooth Diorite", "Andesite" … [truncated]
```

#### 1027. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L9594` → after: `L10072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10072) · [Before (L9594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L9594)

```diff
-       [(0, RU.Tb)("Sheep")]: {
+       [(0, Ze.Xb)("Sheep")]: {
```

#### 1028. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L9597` → after: `L10075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10075) · [Before (L9597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L9597)

```diff
-       [(0, RU.Tb)("Cow")]: {
+       [(0, Ze.Xb)("Cow")]: {
```

#### 1029. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L9600` → after: `L10078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10078) · [Before (L9600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L9600)

```diff
-       [(0, RU.Tb)("Pig")]: {
+       [(0, Ze.Xb)("Pig")]: {
```

#### 1030. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L9603` → after: `L10081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10081) · [Before (L9603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L9603)

```diff
-       [(0, RU.Tb)("Horse")]: {
+       [(0, Ze.Xb)("Horse")]: {
```

#### 1031. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L9606` → after: `L10084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10084) · [Before (L9606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L9606)

```diff
-       [(0, RU.Tb)("Camel")]: {
+       [(0, Ze.Xb)("Camel")]: {
```

#### 1032. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L9609` → after: `L10087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10087) · [Before (L9609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L9609)

```diff
-       [(0, RU.Tb)("Wolf")]: {
+       [(0, Ze.Xb)("Wolf")]: {
```

#### 1033. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L9612` → after: `L10090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10090) · [Before (L9612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L9612)

```diff
-       [(0, RU.Tb)("Deer")]: {
+       [(0, Ze.Xb)("Deer")]: {
```

#### 1034. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L9615` → after: `L10093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10093) · [Before (L9615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L9615)

```diff
-       [(0, RU.Tb)("Wildcat")]: {
+       [(0, Ze.Xb)("Wildcat")]: {
```

#### 1035. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L9652` → after: `L10130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10130) · [Before (L9652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L9652)

```diff
-       return Object.fromEntries(NU.r.map((UU => [(0, RU.Wb)(UU), IU(UU, [`Mob ${UU} Spawn Egg`])])))
+       return Object.fromEntries(We.s.map((ee => [(0, Ze._b)(ee), Ue(ee, [`Mob ${ee} Spawn Egg`])])))
```

#### 1036. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L9656` → after: `L10134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10134) · [Before (L9656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L9656)

```diff
-       return Object.fromEntries(NU.r.map((UU => [(0, RU._b)(UU), IU(UU, [`${UU} Mob Spawner Block`])])))
+       return Object.fromEntries(We.s.map((ee => [(0, Ze.$b)(ee), Ue(ee, [`${ee} Mob Spawner Block`])])))
```

#### 1037. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L9660` → after: `L10138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10138) · [Before (L9660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L9660)

```diff
-       const eU = NU.k.includes(UU);
+       const Ne = We.j.includes(ee);
```

#### 1038. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L9664-L9675` → after: `L10142-L10153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10142-L10153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10142-L10153) · [Before (L9664-L9675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L9664-L9675)

```diff
-         isDisabled: eU ? EU : void 0
-       }
-     }
-     var GU = eU(448),
-       hU = (eU(45731), eU(9975), eU(9945)),
-       VU = eU(938),
-       yU = eU(45356),
-       iU = eU(4005);
-     eU(45737), eU(45712);
-     var gU = eU(45486),
-       QU = (eU(45689), eU(9768), eU(3998));
-     new Map(Object.entries(QU.e).map((UU => {
+         isDisabled: Ne ? Je : void 0
+       }
+     }
+     var we = Ne(437),
+       Ee = (Ne(45242), Ne(9776), Ne(9736)),
+       Te = Ne(923),
+       oe = Ne(44895),
+       ge = Ne(3955);
+     Ne(45251), Ne(45225);
+     var Ge = Ne(44995),
+       re = (Ne(45191), Ne(9560), Ne(3950));
+     new Map(Object.entries(re.g).map((ee => {
```

#### 1039. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L9685` → after: `L10163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10163) · [Before (L9685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L9685)

```diff
-       } = eU, qU = (null !== KU && void 0 !== KU ? KU : []).map((UU => {
+       } = Ne, Qe = (null !== te && void 0 !== te ? te : []).map((ee => {
```

#### 1040. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L9693` → after: `L10171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10171) · [Before (L9693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L9693)

```diff
-         food: new Set([...null !== FU && void 0 !== FU ? FU : [], ...null !== OU && void 0 !== OU ? OU : [], ...null !== pU && void 0 !== pU ? pU : [], ...qU]),
+         food: new Set([...null !== qe && void 0 !== qe ? qe : [], ...null !== ye && void 0 !== ye ? ye : [], ...null !== Ye && void 0 !== Ye ? Ye : [], ...Qe]),
```

#### 1041. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L9695` → after: `L10173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10173) · [Before (L9695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L9695)

```diff
-         saddle: TU ? null !== wU && void 0 !== wU ? wU : "Saddle" : null
+         saddle: le ? null !== se && void 0 !== se ? se : "Saddle" : null
```

#### 1042. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L9698-L9699` → after: `L10176-L10177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10176-L10177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10176-L10177) · [Before (L9698-L9699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L9698-L9699)

```diff
-     var CU = eU(38931),
-       mU = (eU(13544), eU(1414), eU(45739)),
+     var Be = Ne(38478),
+       Ce = (Ne(13351), Ne(1381), Ne(45254)),
```

#### 1043. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L9701-L9702` → after: `L10179-L10180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10179-L10180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10179-L10180) · [Before (L9701-L9702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L9701-L9702)

```diff
-     eU(45750), eU(45757);
-     eU(45757), eU(45750), eU(45766), eU(45769), eU(45830), eU(45838);
+     Ne(45264), Ne(45268);
+     Ne(45268), Ne(45264), Ne(45271), Ne(45273), Ne(45331), Ne(45333);
```

#### 1044. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L9705` → after: `L10183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10183) · [Before (L9705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L9705)

```diff
-     var bU = eU(9937);
+     var ie = Ne(9731);
```

#### 1045. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L9709` → after: `L10187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10187) · [Before (L9709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L9709)

```diff
-           OU = (0, RU.Ab)(eU),
+           ye = (0, Ze.yb)(Ne),
```

#### 1046. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L9716` → after: `L10194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10194) · [Before (L9716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L9716)

```diff
-         const uU = hU.j[UU].id,
+         const xe = Ee.e[ee].id,
```

#### 1047. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L9740` → after: `L10218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10218) · [Before (L9740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L9740)

```diff
-         let OU = (0, RU.Ab)(eU);
+         let ye = (0, Ze.yb)(Ne);
```

#### 1048. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L9742` → after: `L10220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10220) · [Before (L9742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L9742)

```diff
-         const pU = (0, RU.Fb)(OU);
+         const Ye = (0, Ze.Bb)(ye);
```

#### 1049. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L9751` → after: `L10229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10229) · [Before (L9751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L9751)

```diff
-         const qU = hU.j[UU].id,
+         const Qe = Ee.e[ee].id,
```

#### 1050. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L9753` → after: `L10231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10231) · [Before (L9753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L9753)

```diff
-           AU = hU.j[`Maple Ladder${uU}`].id,
+           Re = Ee.e[`Maple Ladder${xe}`].id,
```

#### 1051. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L9778` → after: `L10256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10256) · [Before (L9778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L9778)

```diff
-               OU = hU.j[UU].id;
+               ye = Ee.e[ee].id;
```

#### 1052. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L9799-L9800` → after: `L10277-L10278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10277-L10278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10277-L10278) · [Before (L9799-L9800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L9799-L9800)

```diff
-         ...RU.Jc.reduce(((UU, jU) => (UU[`${jU} Popup Tower`] = {
-           block: `${jU} Wool`,
+         ...Ze.zc.reduce(((ee, Pe) => (ee[`${Pe} Popup Tower`] = {
+           block: `${Pe} Wool`,
```

#### 1053. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L9815` → after: `L10293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10293) · [Before (L9815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L9815)

```diff
-     var dU = eU(783);
+     var eP = Ne(755);
```

#### 1054. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L9818` → after: `L10296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10296) · [Before (L9818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L9818)

```diff
-       const nU = jU => UU.sA.bloxd.getMetaInfo(jU).rootName,
+       const Me = Pe => ee.QL.bloxd.getMetaInfo(Pe).rootName,
```

#### 1055. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L9820` → after: `L10298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10298) · [Before (L9820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L9820)

```diff
-       return FU && nU(FU.name) === nU(eU) ? FU : null
+       return qe && Me(qe.name) === Me(Ne) ? qe : null
```

#### 1056. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L9834` → after: `L10312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10312) · [Before (L9834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L9834)

```diff
-         return !(!OU || (null !== (FU = OU.amount) && void 0 !== FU ? FU : 1) < jU) && nU.removeItem(UU, jU)
+         return !(!ye || (null !== (qe = ye.amount) && void 0 !== qe ? qe : 1) < Pe) && Me.removeItem(ee, Pe)
```

#### 1057. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L9851` → after: `L10329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10329) · [Before (L9851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L9851)

```diff
-       return OU => UU.craftItem(jU, OU.playerInventory, eU, nU, FU).Mp === FU
+       return ye => ee.craftItem(Pe, ye.playerInventory, Ne, Me, qe).ux === qe
```

#### 1058. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L9856` → after: `L10334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10334) · [Before (L9856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L9856)

```diff
-         return null !== OU && eU <= (null !== (FU = OU.amount) && void 0 !== FU ? FU : 0) && UU.salvageItem(nU.playerInventory, jU, OU.name, eU)
+         return null !== ye && Ne <= (null !== (qe = ye.amount) && void 0 !== qe ? qe : 0) && ee.salvageItem(Me.playerInventory, Pe, ye.name, Ne)
```

#### 1059. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L9871` → after: `L10349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10349) · [Before (L9871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L9871)

```diff
-         return !!OU && (FU.playerInventory.setItemSlot(UU, eU, 1, null !== nU && void 0 !== nU ? nU : OU.attributes), !0)
+         return !!ye && (qe.playerInventory.setItemSlot(ee, Ne, 1, null !== Me && void 0 !== Me ? Me : ye.attributes), !0)
```

#### 1060. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L9877` → after: `L10355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10355) · [Before (L9877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L9877)

```diff
-         return (null === pU || void 0 === pU ? void 0 : pU.name) === jU && (1 === pU.amount || null === pU.amount ? (OU.setItemSlot(UU, eU, 1, {}), !0) : !(null === nU || nU < 0 || nU >= dU.n || null !== OU.getItemAtIdx(nU)) && (OU.setItemSlot(UU, jU, pU.amount - 1, {}), OU.setIt … [truncated]
+         return (null === Ye || void 0 === Ye ? void 0 : Ye.name) === Pe && (1 === Ye.amount || null === Ye.amount ? (ye.setItemSlot(ee, Ne, 1, {}), !0) : !(null === Me || Me < 0 || Me >= eP.m || null !== ye.getItemAtIdx(Me)) && (ye.setItemSlot(ee, Pe, Ye.amount - 1, {}), ye.setIt … [truncated]
```

#### 1061. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L9880` → after: `L10358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10358) · [Before (L9880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L9880)

```diff
-       return nU => !!Uj(nU, jU, eU) && (nU.sA.bloxd.removeEatenItem(UU, nU.playerInventory, jU), !0)
+       return Me => !!PP(Me, Pe, Ne) && (Me.QL.bloxd.removeEatenItem(ee, Me.playerInventory, Pe), !0)
```

#### 1062. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L9890` → after: `L10368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10368) · [Before (L9890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L9890)

```diff
-         TU().copy(nj, UU.xW), nj[1] = 0, TU().set(UU.gFU, 0, 0, 0), TU().set(UU.QFU, 0, 0, 0), TU().copy(UU.xW, nj)
+         le().copy(qP, ee.Hu), qP[1] = 0, le().set(ee.qye, 0, 0, 0), le().set(ee.yye, 0, 0, 0), le().copy(ee.Hu, qP)
```

#### 1063. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L9901-L9903` → after: `L10379-L10381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10379-L10381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10379-L10381) · [Before (L9901-L9903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L9901-L9903)

```diff
-             pU = nU.OE.jR(nU.rG);
-           if (!OU.posSatisfiesModifyConstraints(nU.rG, ...pU)) return !1;
-           const KU = null !== (FU = nU.aKU) && void 0 !== FU ? FU : nU.camera.QnU(),
+             Ye = Me.pW.oV(Me.Ip);
+           if (!ye.posSatisfiesModifyConstraints(Me.Ip, ...Ye)) return !1;
+           const te = null !== (qe = Me.ote) && void 0 !== qe ? qe : Me.camera.yqe(),
```

#### 1064. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L9906` → after: `L10384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10384) · [Before (L9906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L9906)

```diff
-           const qU = OU.getItemStat(nU.rG, UU, "bridgeLength"),
+           const Qe = ye.getItemStat(Me.Ip, ee, "bridgeLength"),
```

#### 1065. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L9912-L9913` → after: `L10390-L10391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10390-L10391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10390-L10391) · [Before (L9912-L9913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L9912-L9913)

```diff
-             of JU) OU.qA(UU[0], UU[1], UU[2], hU.j[jU].id);
-           const WU = OU.RKU(nU.rG).getSelectedSlotIndex(),
+             of me) ye.KR(ee[0], ee[1], ee[2], Ee.e[Pe].id);
+           const he = ye.Ite(Me.Ip).getSelectedSlotIndex(),
```

#### 1066. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L9915-L9919` → after: `L10393-L10397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10393-L10397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10393-L10397) · [Before (L9915-L9919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L9915-L9919)

```diff
-           return (0, uU.sendColyMessage)(lU.ib, {
-             Vp: wU,
-             yp: jU,
-             Zp: KU,
-             Ap: aU
+           return (0, xe.sendColyMessage)(Le.ob, {
+             Yt: se,
+             tt: Pe,
+             Pt: te,
+             HY: ue
```

#### 1067. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L9924-L9926` → after: `L10402-L10404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10402-L10404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10402-L10404) · [Before (L9924-L9926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L9924-L9926)

```diff
-     eU(45716), eU(42733), eU(10080);
-     var Oj = eU(5815),
-       pj = eU(45693),
+     Ne(45232), Ne(42305), Ne(9884);
+     var YP = Ne(5748),
+       tP = Ne(45193),
```

#### 1068. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10019` → after: `L10497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10497) · [Before (L10019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10019)

```diff
-     const qj = new(eU(41657).c)(new URL(eU.p + eU.u(68), eU.b), {
+     const xP = new(Ne(41152).c)(new URL(Ne.p + Ne.u(68), Ne.b), {
```

#### 1069. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10085` → after: `L10563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10563) · [Before (L10085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10085)

```diff
-         const nU = Array.isArray(jU) ? jU : null !== (eU = null === jU || void 0 === jU ? void 0 : jU.transfer) && void 0 !== eU ? eU : [];
+         const Me = Array.isArray(Pe) ? Pe : null !== (Ne = null === Pe || void 0 === Pe ? void 0 : Pe.transfer) && void 0 !== Ne ? Ne : [];
```

#### 1070. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10123` → after: `L10601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10601) · [Before (L10123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10123)

```diff
-     var Aj = eU(5951);
+     var LP = Ne(5893);
```

#### 1071. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10177` → after: `L10655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10655) · [Before (L10177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10177)

```diff
-         const UU = await eU.e(313).then((() => eU(66281)));
+         const ee = await Ne.e(313).then((() => Ne(65751)));
```

#### 1072. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10187` → after: `L10665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10665) · [Before (L10187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10187)

```diff
-         UU instanceof ErrorEvent || (0, Aj.c)("The world couldn't load. Refresh the page to keep playing.")
+         ee instanceof ErrorEvent || (0, LP.d)("The world couldn't load. Refresh the page to keep playing.")
```

#### 1073. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10191-L10192` → after: `L10669-L10670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10669-L10670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10669-L10670) · [Before (L10191-L10192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10191-L10192)

```diff
-     eU(6596);
-     var Wj = eU(15);
+     Ne(6462);
+     var uP = Ne(23);
```

#### 1074. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10195` → after: `L10673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10673) · [Before (L10195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10195)

```diff
-       UU && (UU.kOU = Wj.e.get("clientEscMenuOptions").chunkFadeIn)
+       ee && (ee.xYe = uP.d.get("clientEscMenuOptions").chunkFadeIn)
```

#### 1075. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10197` → after: `L10675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10675) · [Before (L10197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10197)

```diff
-     LU.m.subscribe("localPlayerTeleported", (UU => {
+     je.l.subscribe("localPlayerTeleported", (ee => {
```

#### 1076. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10201-L10202` → after: `L10679-L10680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10679-L10680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10679-L10680) · [Before (L10201-L10202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10201-L10202)

```diff
-       jU || (0, AU.h)().hu.apU(1500)
-     })), LU.m.subscribe("appManagerUpdated|clientEscMenuOptions", (() => {
+       Pe || (0, Re.g)().yR.nYe(1500)
+     })), je.l.subscribe("appManagerUpdated|clientEscMenuOptions", (() => {
```

#### 1077. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10204` → after: `L10682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10682) · [Before (L10204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10204)

```diff
-       aj(null === (UU = (0, AU.h)()) || void 0 === UU ? void 0 : UU.hu)
+       HP(null === (ee = (0, Re.g)()) || void 0 === ee ? void 0 : ee.yR)
```

#### 1078. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10207-L10208` → after: `L10685-L10686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10685-L10686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10685-L10686) · [Before (L10207-L10208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10207-L10208)

```diff
-     var tj = eU(44454),
-       Hj = eU(7771);
+     var VP = Ne(44043),
+       FP = Ne(7653);
```

#### 1079. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10212` → after: `L10690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10690) · [Before (L10212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10212)

```diff
-     var Lj = eU(44449);
+     var jP = Ne(44034);
```

#### 1080. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10215-L10217` → after: `L10693-L10695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10693-L10695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10693-L10695) · [Before (L10215-L10217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10215-L10217)

```diff
-     var Nj = eU(6603),
-       Xj = (eU(5938), eU(45336)),
-       oj = eU(45706);
+     var WP = Ne(6467),
+       kP = (Ne(5874), Ne(44879)),
+       DP = Ne(45213);
```

#### 1081. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10221` → after: `L10699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10699) · [Before (L10221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10221)

```diff
-         this.sKU = null
+         this.dle = null
```

#### 1082. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10224-L10225` → after: `L10702-L10703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10702-L10703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10702-L10703) · [Before (L10224-L10225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10224-L10225)

```diff
-         var nU = (0, Xj.j)(UU, jU, eU);
-         this.sKU || (this.sKU = new Map), this.sKU.has(nU) || this.sKU.set(nU, [UU, jU, eU])
+         var Me = (0, kP.h)(ee, Pe, Ne);
+         this.dle || (this.dle = new Map), this.dle.has(Me) || this.dle.set(Me, [ee, Pe, Ne])
```

#### 1083. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10228` → after: `L10706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10706) · [Before (L10228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10228)

```diff
-         this.sKU && this.sKU.delete((0, Xj.j)(UU, jU, eU))
+         this.dle && this.dle.delete((0, kP.h)(ee, Pe, Ne))
```

#### 1084. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10231` → after: `L10709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10709) · [Before (L10231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10231)

```diff
-         this.sKU && this.sKU.clear()
+         this.dle && this.dle.clear()
```

#### 1085. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10234` → after: `L10712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10712) · [Before (L10234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10234)

```diff
-         this.sKU && this.sKU.forEach((jU => UU(jU)))
+         this.dle && this.dle.forEach((Pe => ee(Pe)))
```

#### 1086. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10241` → after: `L10719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10719) · [Before (L10241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10241)

```diff
-       this.sA = UU, this.Qv = !1, this.VjU = 0, this.MKU = [0, 0, 0], this.QeU = jU, this.EA = pU, this.uG = KU, this.i = eU, this.j = nU, this.k = FU, this.size = OU, this.x = eU * OU, this.y = nU * OU, this.z = FU * OU, this.pos = [this.x, this.y, this.z], this.cFU = !1, this.v … [truncated]
+       this.QL = ee, this.zC = !1, this.eNe = 0, this.Vle = [0, 0, 0], this.qMe = Pe, this.cR = Ye, this.Xp = te, this.i = Ne, this.j = Me, this.k = qe, this.size = ye, this.x = Ne * ye, this.y = Me * ye, this.z = qe * ye, this.pos = [this.x, this.y, this.z], this.Gqe = !1, this.Z … [truncated]
```

#### 1087. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10243` → after: `L10721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10721) · [Before (L10243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10243)

```diff
-       this.nTU = Kj()(qU, [3, 3, 3]).lo(1, 1, 1), this.nTU.set(0, 0, 0, this), this.FTU = 0, this.OTU = 0, this.pTU = !1, this.TTU = 0, this.wTU = !1, this.qTU = !1, this.uTU = null, this.ATU = new Bj, this.wZ = null, this.JTU = !1, this.WTU = !1, this.aTU = !1, Ij(this, wU)
+       this.Dle = lP()(Qe, [3, 3, 3]).lo(1, 1, 1), this.Dle.set(0, 0, 0, this), this.Jle = 0, this.vle = 0, this.Ale = !1, this.Ule = 0, this.wle = !1, this.Ele = !1, this.Tle = null, this.ole = new vP, this.RD = null, this.Ble = !1, this.Cle = !1, this.fle = !1, UP(this, se)
```

#### 1088. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10258` → after: `L10736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10736) · [Before (L10258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10258)

```diff
-         for (var eU = jU.wG, nU = 0; nU < eU.length; nU++) {
+         for (var Ne = Pe.Qp, Me = 0; Me < Ne.length; Me++) {
```

#### 1089. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10260` → after: `L10738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10738) · [Before (L10260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10260)

```diff
-           Gj(UU, UU.EA.data[FU], FU >> 10, FU >> 5 & 31, 31 & FU)
+           wP(ee, ee.cR.data[qe], qe >> 10, qe >> 5 & 31, 31 & qe)
```

#### 1090. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10262` → after: `L10740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10740) · [Before (L10262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10262)

```diff
-         UU.HW.set(jU.gTU), UU.jTU = jU.bY, UU.eTU = jU.isEmpty, UU.cFU = !UU.eTU
+         ee.rh.set(Pe.Sse), ee.Wle = Pe.HJ, ee.kle = Pe.isEmpty, ee.Gqe = !ee.kle
```

#### 1091. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10265-L10266` → after: `L10743-L10744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10743-L10744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10743-L10744) · [Before (L10265-L10266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10265-L10266)

```diff
-         for (var eU = UU.EA, nU = eU.data, FU = eU.shape[0], OU = UU.sA.Ru.oTU, pU = UU.sA.Ru.ETU, KU = UU.sA.Ru.iTU, TU = UU.sA.Ru.XTU, wU = !0, qU = !0, uU = 0; uU < FU; ++uU) {
-           var AU = UU.HW[uU];
+         for (var Ne = ee.cR, Me = Ne.data, qe = Ne.shape[0], ye = ee.QL.gx.lse, Ye = ee.QL.gx.Qse, te = ee.QL.gx.Fse, le = ee.QL.gx.tse, se = !0, Qe = !0, xe = 0; xe < qe; ++xe) {
+           var Re = ee.rh[xe];
```

#### 1092. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10273` → after: `L10751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10751) · [Before (L10273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10273)

```diff
-             lU !== Ej && (UU.HW[uU] = lU)
+             Le !== JP && (ee.rh[xe] = Le)
```

#### 1093. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10276` → after: `L10754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10754) · [Before (L10276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10276)

```diff
-         UU.jTU = wU, UU.eTU = qU, UU.cFU = !UU.eTU
+         ee.Wle = se, ee.kle = Qe, ee.Gqe = !ee.kle
```

#### 1094. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10281-L10283` → after: `L10759-L10761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10759-L10761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10759-L10761) · [Before (L10281-L10283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10281-L10283)

```diff
-       UU.sA.Ru.XTU[jU] && (UU.sA.UTU.ZTU(UU, jU, eU, nU, FU), UU.vKU = !0);
-       var OU = UU.sA.Ru.ETU[jU];
-       OU && (UU.ATU.add(eU, nU, FU), Yj(UU, OU, "onLoad", eU, nU, FU))
+       ee.QL.gx.tse[Pe] && (ee.QL.zle.Rse(ee, Pe, Ne, Me, qe), ee.Zle = !0);
+       var ye = ee.QL.gx.Qse[Pe];
+       ye && (ee.ole.add(Ne, Me, qe), nP(ee, ye, "onLoad", Ne, Me, qe))
```

#### 1095. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10287-L10289` → after: `L10765-L10767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10765-L10767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10765-L10767) · [Before (L10287-L10289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10287-L10289)

```diff
-       var eU = UU.EA,
-         nU = UU.sA.Ru.ETU;
-       UU.ATU.forEach((FU => {
+       var Ne = ee.cR,
+         Me = ee.QL.gx.Qse;
+       ee.ole.forEach((qe => {
```

#### 1096. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10295` → after: `L10773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10773) · [Before (L10295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10295)

```diff
-     Zj.prototype.zTU = function(UU) {
+     pP.prototype.Ile = function(ee) {
```

#### 1097. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10298-L10305` → after: `L10776-L10783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10776-L10783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10776-L10783) · [Before (L10298-L10305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10298-L10305)

```diff
-       hj(this, "fTU");
-       var nU = this.eTU;
-       this.sA.UTU.tTU(this), this.sA.lE.tTU(this), this.EA = UU, this.sA.Cu.zB.HTU(this.i, this.j, this.k, UU), this.VjU++;
-       for (var FU = 0; FU < 3; FU++) this.MKU[FU]++;
-       this.cFU = !1, this.vKU = !1, this.xKU = !0, this.TTU = 0, this.wTU = !1, this.ATU.empty(), this.sA.UTU.dKU(this), this.sA.lE.dKU(this);
-       var OU = !!this.wZ;
-       (0, oj.b)(this), this.qTU = !1, this.uTU = null, this.WTU = !1, this.aTU = !1, this.DTU(), jU !== Ej ? this.HW.fill(jU) : this.HW.fill(Ej), Ij(this, eU), this.sA.lE.RTU(this, nU), OU && this.sA.lE.LTU(this)
-     }, Zj.prototype.DTU = function() {
+       EP(this, "Ole");
+       var Me = this.kle;
+       this.QL.zle.cle(this), this.QL.iW.cle(this), this.cR = ee, this.QL.xR.eD.ale(this.i, this.j, this.k, ee), this.eNe++;
+       for (var qe = 0; qe < 3; qe++) this.Vle[qe]++;
+       this.Gqe = !1, this.Zle = !1, this.Sle = !0, this.Ule = 0, this.wle = !1, this.ole.empty(), this.QL.zle.Kle(this), this.QL.iW.Kle(this);
+       var ye = !!this.RD;
+       (0, DP.c)(this), this.Ele = !1, this.Tle = null, this.Cle = !1, this.fle = !1, this.ble(), Pe !== JP ? this.rh.fill(Pe) : this.rh.fill(JP), UP(this, Ne), this.QL.iW.ese(this, Me), ye && this.QL.iW.Pse(this)
+     }, pP.prototype.ble = function() {
```

#### 1098. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10311` → after: `L10789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10789) · [Before (L10311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10311)

```diff
-               var FU = this.nTU.get(jU, eU, nU);
+               var qe = this.Dle.get(Pe, Ne, Me);
```

#### 1099. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10313-L10314` → after: `L10791-L10792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10791-L10792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10791-L10792) · [Before (L10313-L10314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10313-L10314)

```diff
-                 var OU = FU.WTU;
-                 FU.WTU = !1, UU && OU && FU.OTU > 0 && (FU.cFU = !0, this.sA.Cu.STU(FU))
+                 var ye = qe.Cle;
+                 qe.Cle = !1, ee && ye && qe.vle > 0 && (qe.Gqe = !0, this.QL.xR.Nse(qe))
```

#### 1100. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10318-L10320` → after: `L10796-L10798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10796-L10798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10796-L10798) · [Before (L10318-L10320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10318-L10320)

```diff
-       return this.EA.get(UU, jU, eU)
-     }, Zj.prototype.cTU = function(UU, jU, eU) {
-       return this.sA.Ru.FW[this.EA.get(UU, jU, eU)]
+       return this.cR.get(ee, Pe, Ne)
+     }, pP.prototype.Mse = function(ee, Pe, Ne) {
+       return this.QL.gx.jh[this.cR.get(ee, Pe, Ne)]
```

#### 1101. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10322` → after: `L10800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10800) · [Before (L10322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10322)

```diff
-       var FU = this.EA.get(UU, jU, eU);
+       var qe = this.cR.get(ee, Pe, Ne);
```

#### 1102. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10324-L10329` → after: `L10802-L10807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10802-L10807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10802-L10807) · [Before (L10324-L10329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10324-L10329)

```diff
-       this.WTU = !1, this.EA.set(UU, jU, eU, nU), this.VjU++;
-       var OU = this.sA.Ru.FW,
-         pU = this.sA.Ru.XTU,
-         KU = this.sA.Ru.oTU,
-         TU = this.sA.Ru.ETU;
-       KU[nU] || (this.jTU = !1), 0 !== nU && this.eTU && (this.eTU = !1, this.sA.lE.RTU(this, !0)), this.HW[jU] !== nU && (this.HW[jU] = Ej);
+       this.Cle = !1, this.cR.set(ee, Pe, Ne, Me), this.eNe++;
+       var ye = this.QL.gx.jh,
+         Ye = this.QL.gx.tse,
+         te = this.QL.gx.lse,
+         le = this.QL.gx.Qse;
+       te[Me] || (this.Wle = !1), 0 !== Me && this.kle && (this.kle = !1, this.QL.iW.ese(this, !0)), this.rh[Pe] !== Me && (this.rh[Pe] = JP);
```

#### 1103. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10332-L10333` → after: `L10810-L10811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10810-L10811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10810-L10811) · [Before (L10332-L10333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10332-L10333)

```diff
-       wU && Yj(this, wU, "BTU", UU, jU, eU), qU ? (Yj(this, qU, "pM", UU, jU, eU), this.ATU.add(UU, jU, eU)) : this.ATU.remove(UU, jU, eU);
-       var uU = this.sA.UTU,
+       se && nP(this, se, "xse", ee, Pe, Ne), Qe ? (nP(this, Qe, "pB", ee, Pe, Ne), this.ole.add(ee, Pe, Ne)) : this.ole.remove(ee, Pe, Ne);
+       var xe = this.QL.zle,
```

#### 1104. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10336` → after: `L10814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10814) · [Before (L10336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10336)

```diff
-       AU && uU.ZTU(this, 0, UU, jU, eU), lU && uU.ZTU(this, nU, UU, jU, eU);
+       Re && xe.Rse(this, 0, ee, Pe, Ne), Le && xe.Rse(this, Me, ee, Pe, Ne);
```

#### 1105. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10341-L10346` → after: `L10819-L10824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10819-L10824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10819-L10824) · [Before (L10341-L10346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10341-L10346)

```diff
-       (AU || lU) && (this.vKU = !0), (JU || WU || aU || zU) && (this.cFU = !0, this.xKU = !0);
-       const fU = this.cFU || this.vKU;
-       fU && (this.cFU && (this.wTU = !0), this.sA.Cu.STU(this, !0));
-       var tU = this.sA.Ru.rTU,
-         HU = this.sA.Ru.YTU,
-         DU = this.sA.Ru.GTU,
+       (Re || Le) && (this.Zle = !0), (me || he || ue || He) && (this.Gqe = !0, this.Sle = !0);
+       const Xe = this.Gqe || this.Zle;
+       Xe && (this.Gqe && (this.wle = !0), this.QL.xR.Nse(this, !0));
+       var de = this.QL.gx.Lse,
+         Ve = this.QL.gx.mse,
+         Fe = this.QL.gx.hse,
```

#### 1106. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10361` → after: `L10839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10839) · [Before (L10361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10361)

```diff
-         UU === NU && this.MKU[0]++, jU === NU && this.MKU[1]++, eU === NU && this.MKU[2]++
+         ee === ze && this.Vle[0]++, Pe === ze && this.Vle[1]++, Ne === ze && this.Vle[2]++
```

#### 1107. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10368-L10373` → after: `L10846-L10851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10846-L10851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10846-L10851) · [Before (L10368-L10373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10368-L10373)

```diff
-                 var hU = this.nTU.get(YU, IU, GU);
-                 hU && (SU && (hU.WTU = !1), cU && (hU.cFU = !0, hU.xKU = !0, hU.wTU = !0, this.sA.Cu.STU(hU, !0)))
-               }(RU || LU) && (this.sA.hu.kE ? (this.cFU = !0, this.wTU = !0, fU || this.sA.Cu.STU(this, !0)) : this.qTU = !1)
-     }, Zj.prototype.hTU = function() {
-       this.cFU && (this.sA.lE.VTU(this) && (this.OTU++, this.cFU = !1, this.xKU = !1, this.TTU || (this.wTU = !1), this.sA.lE.RTU(this)));
-       this.vKU && (this.sA.UTU.yTU(), this.vKU = !1)
+                 var we = this.Dle.get(Ae, ne, Ue);
+                 we && (je && (we.Cle = !1), Ke && (we.Gqe = !0, we.Sle = !0, we.wle = !0, this.QL.xR.Nse(we, !0)))
+               }(Se || Ze) && (this.QL.yR.Xk ? (this.Gqe = !0, this.wle = !0, Xe || this.QL.xR.Nse(this, !0)) : this.Ele = !1)
+     }, pP.prototype.Xse = function() {
+       this.Gqe && (this.QL.iW.dse(this) && (this.vle++, this.Gqe = !1, this.Sle = !1, this.Ule || (this.wle = !1), this.QL.iW.ese(this)));
+       this.Zle && (this.QL.zle.Vse(), this.Zle = !1)
```

#### 1108. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10375` → after: `L10853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10853) · [Before (L10375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10375)

```diff
-       hj(this, "fTU"), this.ATU.empty(), this.sA.UTU.tTU(this), this.sA.lE.tTU(this), this.EA.data = null, this.EA = null, this.nTU.data = null, this.nTU = null, (0, oj.b)(this), this.Qv = !0
+       EP(this, "Ole"), this.ole.empty(), this.QL.zle.cle(this), this.QL.iW.cle(this), this.cR.data = null, this.cR = null, this.Dle.data = null, this.Dle = null, (0, DP.c)(this), this.zC = !0
```

#### 1109. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10377-L10380` → after: `L10855-L10858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10855-L10858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10855-L10858) · [Before (L10377-L10380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10377-L10380)

```diff
-     var Vj = eU(1686);
-     const yj = VU.g.ou,
-       ij = (0, hU.m)("Air"),
-       gj = (0, hU.m)("Grass Block");
+     var TP = Ne(1670);
+     const oP = Te.d.ix,
+       gP = (0, Ee.h)("Air"),
+       GP = (0, Ee.h)("Grass Block");
```

#### 1110. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10383` → after: `L10861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10861) · [Before (L10383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10383)

```diff
-       return `${UU}|${jU}|${eU}`
+       return `${ee}|${Pe}|${Ne}`
```

#### 1111. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10389` → after: `L10867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10867) · [Before (L10389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10389)

```diff
-     eU(5943);
+     Ne(5876);
```

#### 1112. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10391` → after: `L10869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10869) · [Before (L10391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10391)

```diff
-     LU.m.subscribe("changeBlockFail", (UU => {
+     je.l.subscribe("changeBlockFail", (ee => {
```

#### 1113. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10393` → after: `L10871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10871) · [Before (L10393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10393)

```diff
-           LU: jU
+           ne: Pe
```

#### 1114. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10396-L10397` → after: `L10874-L10875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10874-L10875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10874-L10875) · [Before (L10396-L10397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10396-L10397)

```diff
-         if (!(0, AU.d)().QTU(jU[0], jU[1], jU[2])) {
-           const UU = `${(0,dU.S)(jU)}|${sj}`;
+         if (!(0, Re.d)().Zse(Pe[0], Pe[1], Pe[2])) {
+           const ee = `${(0,eP.L)(Pe)}|${IP}`;
```

#### 1115. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10413` → after: `L10891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10891) · [Before (L10413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10413)

```diff
-           ou: VU.g.ou,
+           ix: Te.d.ix,
```

#### 1116. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10423` → after: `L10901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10901) · [Before (L10423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10423)

```diff
-         return null !== (UU = this.worker) && void 0 !== UU ? UU : this.startWorker()
+         return null !== (ee = this.worker) && void 0 !== ee ? ee : this.startWorker()
```

#### 1117. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10444` → after: `L10922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10922) · [Before (L10444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10444)

```diff
-             } = jU, FU = Kj()(new Uint16Array(eU.data.buffer), [VU.g.ou, VU.g.ou, VU.g.ou]);
+             } = Pe, qe = lP()(new Uint16Array(Ne.data.buffer), [Te.d.ix, Te.d.ix, Te.d.ix]);
```

#### 1118. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10479` → after: `L10957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10957) · [Before (L10479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10479)

```diff
-           KO: !1
+           SN: !1
```

#### 1119. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10485-L10488` → after: `L10963-L10966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10963-L10966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10963-L10966) · [Before (L10485-L10488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10485-L10488)

```diff
-           tF: eU,
-           DF: nU,
-           KO: OU.KO
-         }), this.generatorInitReqCounts.set(UU, (null !== (FU = this.generatorInitReqCounts.get(UU)) && void 0 !== FU ? FU : 0) + 1)
+           nP: Ne,
+           wP: Me,
+           SN: ye.SN
+         }), this.generatorInitReqCounts.set(ee, (null !== (qe = this.generatorInitReqCounts.get(ee)) && void 0 !== qe ? qe : 0) + 1)
```

#### 1120. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10492` → after: `L10970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10970) · [Before (L10492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10492)

```diff
-         const nU = (null !== (jU = this.generatorInitReqCounts.get(UU)) && void 0 !== jU ? jU : 0) - 1;
+         const Me = (null !== (Pe = this.generatorInitReqCounts.get(ee)) && void 0 !== Pe ? Pe : 0) - 1;
```

#### 1121. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10501` → after: `L10979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L10979) · [Before (L10501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10501)

```diff
-           TU = null !== (pU = this.waitingChunkCallbacks[KU]) && void 0 !== pU ? pU : [];
+           le = null !== (Ye = this.waitingChunkCallbacks[te]) && void 0 !== Ye ? Ye : [];
```

#### 1122. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10523` → after: `L11001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L11001) · [Before (L10523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10523)

```diff
-     Oj.c.setWorldgenStatsProvider((() => kj.getAndResetWorkerThroughputStats()));
+     YP.e.setWorldgenStatsProvider((() => fP.getAndResetWorkerThroughputStats()));
```

#### 1123. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10546` → after: `L11024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L11024) · [Before (L10546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10546)

```diff
-             cF: Math.floor(UU) + 199
+             gP: Math.floor(ee) + 199
```

#### 1124. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10593` → after: `L11071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L11071) · [Before (L10593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10593)

```diff
-         for (let OU = eU.y; OU <= eU.cF; OU++) {
+         for (let ye = Ne.y; ye <= Ne.gP; ye++) {
```

#### 1125. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10645-L10649` → after: `L11123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L11123) · [Before (L10645-L10649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10645-L10649)

```diff
-     const Mj = ["length", 0, 2, 1, "b", 3, "a", void 0, 5, !1, "d", !0, 52, "c", 141, "e", 62, 6, 4, "getPro", "pVal", "kojo63", "onb", "2", "g", 113, 21, 65, 223, 195, 110, 11, 68, "4", 235, 8, 16, 111, "EpSz43", 512, 256, "012345", 28, 15, 54, "f", 37, 191, 69, 218, 1023, 63, 1 … [truncated]
- 
-     function xj(...UU) {
-       if (UU[Mj[0]] = Mj[5], UU[Mj[1]] === Mj[38]) return UU[Mj[3]] + UU[Mj[2]]
-     }
+     const OP = [!1, "length", 0, 186, 170, 1, "a", 3, 5, 147, 94, "getPro", "pVal", "kojo63", "onb", 4, "b", "e", 64, 87, "g", 2, !0, void 0, 144, 56, 220, 91, 209, "d", 167, "__GLOB", "AL__HE", "LPERS_", "_", 135, "f", null, 244, 10, "q", "sdfljg", "xlfcjk", 221, 40, "h", 90, 18 … [truncated]
```

#### 1126. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10656-L10677` → after: `L11130-L11139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11130-L11139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L11130-L11139) · [Before (L10656-L10677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10656-L10677)

```diff
-       UU[Mj[0]] = Mj[1], "I_YyhS" in vj && function(...UU) {
-         Pj(UU[Mj[0]] = Mj[1], UU[Mj[13]] = function(...UU) {
-           for (Pj(UU[Mj[0]] = Mj[3], UU[-Mj[14]] = UU[Mj[1]].length, UU[Mj[2]] = [], UU[Mj[13]] = Mj[1], UU[Mj[10]] = Mj[1], UU[Mj[1]].sort(((UU, jU) => UU - jU))), UU[Mj[8]] = Mj[1]; UU[Mj[8]] < UU[-Mj[14]]; UU[Mj[8]]++)
-             if (!(UU[Mj[8]] > Mj[1] && UU[Mj[1]][UU[Mj[8]]] === UU[Mj[1]][UU[Mj[8]] - Mj[3]]))
-               for (Pj(UU[Mj[13]] = UU[Mj[8]] + Mj[3], UU[Mj[10]] = UU[-Mj[14]] - Mj[3]); UU[Mj[13]] < UU[Mj[10]];)
-                 if (UU[Mj[1]][UU[Mj[8]]] + UU[Mj[1]][UU[Mj[13]]] + UU[Mj[1]][UU[Mj[10]]] < Mj[1]) UU[Mj[13]]++;
-                 else if (UU[Mj[1]][UU[Mj[8]]] + UU[Mj[1]][UU[Mj[13]]] + UU[Mj[1]][UU[Mj[10]]] > Mj[1]) UU[Mj[10]]--;
-           else {
-             for (UU[Mj[2]].push([UU[Mj[1]][UU[Mj[8]]], UU[Mj[1]][UU[Mj[13]]], UU[Mj[1]][UU[Mj[10]]]]); UU[Mj[13]] < UU[Mj[10]] && UU[Mj[1]][UU[Mj[13]]] === UU[Mj[1]][UU[Mj[13]] + Mj[3]];) UU[Mj[13]]++;
-             for (; UU[Mj[13]] < UU[Mj[10]] && UU[Mj[1]][UU[Mj[10]]] === UU[Mj[1]][UU[Mj[10]] - Mj[3]];) UU[Mj[10]]--;
-             Pj(UU[Mj[13]]++, UU[Mj[10]]--)
-           }
-           return UU[Mj[2]]
-         }, console.log(UU[Mj[13]]))
-       }(), Pj(UU[Mj[4]] = Mj[1], bj = (...jU) => {
-         if (jU[Mj[0]] = Mj[1], "Enbp1t" + Mj[178] in vj && function(...UU) {
- ... (6 more removed lines; see GitHub link above)
+       aP(ee[OP[1]] = OP[2], ee[-OP[3]] = OP[2], iP = (...Pe) => {
+         if (aP(Pe[OP[1]] = OP[2], Pe[-OP[4]] = "0|1|-1"), ee[-OP[3]]++ === OP[7]) return aP(ee[-OP[3]] = OP[2], Pe[-OP[4]] = OP[29]), Pe[-OP[4]];
+         if ((0, xe[OP[11] + OP[12]])(OP[13] + OP[14])) {
+           function Ne(...ee) {
+             aP(ee[OP[1]] = OP[2], ee[OP[6]] = function(...ee) {
+               for (aP(ee[OP[1]] = OP[5], ee[OP[6]] = ee[OP[2]].length, ee[OP[10]] = [], ee[OP[7]] = OP[2], ee[-OP[9]] = OP[2], ee[OP[2]].sort(((ee, Pe) => ee - Pe))), ee[OP[8]] = OP[2]; ee[OP[8]] < ee[OP[6]]; ee[OP[8]]++)
+                 if (!(ee[OP[8]] > OP[2] && ee[OP[2]][ee[OP[8]]] === ee[OP[2]][ee[OP[8]] - OP[5]]))
+                   for (aP(ee[OP[7]] = ee[OP[8]] + OP[5], ee[-OP[9]] = ee[OP[6]] - OP[5]); ee[OP[7]] < ee[-OP[9]];)
+                     if (ee[OP[2]][ee[OP[8]]] + ee[OP[2]][ee[OP[7]]] + ee[OP[2]][ee[-OP[9]]] < OP[2]) ee[OP[7]]++;
+                     else if (ee[OP[2]][ee[OP[8]]] + ee[OP[2]][ee[OP[7]]] + ee[OP[2]][ee[-OP[9]]] > OP[2]) ee[-OP[9]]--;
```

#### 1127. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10679-L10681` → after: `L11141-L11143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11141-L11143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L11141-L11143) · [Before (L10679-L10681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10679-L10681)

```diff
-                 for (UU[Mj[2]].push([UU[Mj[1]][UU[Mj[15]]], UU[Mj[1]][UU[Mj[5]]], UU[Mj[1]][UU[Mj[10]]]]); UU[Mj[5]] < UU[Mj[10]] && UU[Mj[1]][UU[Mj[5]]] === UU[Mj[1]][UU[Mj[5]] + Mj[3]];) UU[Mj[5]]++;
-                 for (; UU[Mj[5]] < UU[Mj[10]] && UU[Mj[1]][UU[Mj[10]]] === UU[Mj[1]][UU[Mj[10]] - Mj[3]];) UU[Mj[10]]--;
-                 Pj(UU[Mj[5]]++, UU[Mj[10]]--)
+                 for (ee[OP[10]].push([ee[OP[2]][ee[OP[8]]], ee[OP[2]][ee[OP[7]]], ee[OP[2]][ee[-OP[9]]]]); ee[OP[7]] < ee[-OP[9]] && ee[OP[2]][ee[OP[7]]] === ee[OP[2]][ee[OP[7]] + OP[5]];) ee[OP[7]]++;
+                 for (; ee[OP[7]] < ee[-OP[9]] && ee[OP[2]][ee[-OP[9]]] === ee[OP[2]][ee[-OP[9]] - OP[5]];) ee[-OP[9]]--;
+                 aP(ee[OP[7]]++, ee[-OP[9]]--)
```

#### 1128. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10683` → after: `L11145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L11145) · [Before (L10683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10683)

```diff
-               return UU[Mj[2]]
+               return ee[OP[10]]
```

#### 1129. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10685` → after: `L11147-L11149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11147-L11149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L11147-L11149) · [Before (L10685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10685)

```diff
-           }(), jU[Mj[6]] = "-1|1|1", UU[Mj[4]]++ === Mj[5]) {
+           }
+           "OwfI3rW" in cP && Ne(), Pe[-OP[4]] = (0, xe[OP[11] + OP[12]])(OP[13] + OP[14])
+         } else if ((0, xe[OP[11] + OP[12]])("iojfwe83j")) {
```

#### 1130. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10687-L10714` → after: `L11151-L11173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11151-L11173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L11151-L11173) · [Before (L10687-L10714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10687-L10714)

```diff
-             UU[Mj[0]] = Mj[1];
-             const jU = require("big-integer");
-             Pj(UU[-Mj[16]] = class {
-               static randomPrime(...UU) {
-                 UU[Mj[0]] = Mj[3];
-                 const eU = jU.one.shiftLeft(UU[Mj[1]] - Mj[3]),
-                   nU = jU.one.shiftLeft(UU[Mj[1]]).prev();
-                 for (; Mj[11];) {
-                   let UU = jU.randBetween(eU, nU);
-                   if (UU.isProbablePrime(Mj[40])) return UU
-                 }
-               }
-               static generate(...UU) {
-                 UU[Mj[0]] = Mj[3];
-                 const eU = jU(65537);
-                 let nU, FU;
- ... (12 more removed lines; see GitHub link above)
+             aP(ee[OP[1]] = OP[2], ee[OP[19]] = function(...ee) {
+               for (aP(ee[OP[1]] = OP[5], ee[OP[5]] = ee[OP[2]].length, ee[OP[16]] = [], ee[-OP[18]] = OP[2]), ee[OP[15]] = OP[2]; ee[OP[15]] < ee[OP[5]]; ee[OP[15]]++) ee[OP[16]].push(ee[OP[15]] !== OP[2] && ee[OP[2]][ee[OP[15]]] > ee[OP[2]][ee[OP[15]] - OP[5]] ? ee[OP[16]][ee[OP … [truncated]
+               for (ee[OP[17]] = ee[OP[5]] - OP[5]; ee[OP[17]] >= OP[2]; ee[OP[17]]--) ee[OP[17]] !== ee[OP[5]] - OP[5] && ee[OP[2]][ee[OP[17]]] > ee[OP[2]][ee[OP[17]] + OP[5]] && (ee[OP[16]][ee[OP[17]]] = Math.max(ee[OP[16]][ee[OP[17]]], ee[OP[16]][ee[OP[17]] + OP[5]] + OP[5])),  … [truncated]
+               return ee[-OP[18]]
+             }, console.log(ee[OP[19]]))
+           }
+           "Bo7IHv" in cP && Me(), Pe[-OP[4]] = "2"
+         } else if (function(ee) {
+             const Pe = ee.pW.nte(ee.Ip);
+             return XP && dP && (Pe.isInCobweb !== XP || Pe.isInFluid !== dP)
+           }((0, Re[OP[20]])())) Pe[-OP[4]] = "3";
+         else if ((0, xe[OP[11] + OP[12]])("kpj")) Pe[-OP[4]] = "4";
+         else if ((0, xe[OP[11] + OP[12]])("urhrff")) Pe[-OP[4]] = "5";
+         else if (atob.toString().includes("native"))
+           if (Object.getOwnPropertyDescriptor(window, "atob").get !== OP[23]) {
+             function qe(...ee) {
+ ... (7 more added lines; see GitHub link above)
```

#### 1131. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10716-L10717` → after: `L11175-L11193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11175-L11193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L11175-L11193) · [Before (L10716-L10717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10716-L10717)

```diff
-               static decrypt(UU, eU, nU) {
-                 return jU(UU).modPow(eU, nU)
+               ee[OP[1]] = OP[2], window[OP[31] + OP[32] + OP[33] + OP[34]] = {
+                 buildCharacterMap: function(...ee) {
+                   ee[OP[1]] = OP[5];
+                   const Pe = {};
+                   for (let Ne of ee[OP[2]].replace(/[^w]/g, "").toLowerCase()) Pe[Ne] = Pe[Ne] + OP[5] || OP[5];
+                   return Pe
+                 },
+                 isAnagrams: function(...ee) {
+                   ee[OP[1]] = OP[21];
+                   const Pe = buildCharMap(ee[OP[2]]),
+                     Ne = buildCharMap(ee[OP[5]]);
+                   for (let Me in Pe)
+                     if (Pe[Me] !== Ne[Me]) return OP[0];
+                   return Object.keys(Pe).length !== Object.keys(Ne).length ? OP[0] : OP[22]
+                 },
+                 isBalanced: function(...ee) {
+ ... (3 more added lines; see GitHub link above)
```

#### 1132. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10719-L10722` → after: `L11195-L11209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11195-L11209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L11195-L11209) · [Before (L10719-L10722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10719-L10722)

```diff
-               static encode(...UU) {
-                 UU[Mj[0]] = Mj[3];
-                 const eU = UU[Mj[1]].split("").map((UU => UU.charCodeAt())).join("");
-                 return jU(eU)
+             }
+             "nVezwo" in cP && qe(), Pe[-OP[4]] = OP[36]
+           } else if ((0, xe[OP[11] + OP[12]])("y4ynb")) {
+           function ye(...ee) {
+             ee[OP[1]] = OP[2]
+           }
+           "IAcyZO" in cP && ye(), Pe[-OP[4]] = "p"
+         } else if ((0, xe[OP[11] + OP[12]])("y4ynl")) {
+           function Ye(...ee) {
+             aP(ee[OP[1]] = OP[2], ee[OP[16]] = function(...Pe) {
+               return aP(Pe[OP[1]] = OP[5], Pe[OP[5]] = []), (Pe[OP[2]] === OP[5] || Pe[OP[2]] >= OP[15]) && ee[OP[25]](Pe[OP[5]], [], Pe[OP[2]], OP[2]), Pe[OP[5]]
+             }, ee[OP[25]] = function(...Pe) {
+               for (Pe[OP[1]] = OP[15], Pe[OP[26]] = Pe[OP[7]]; Pe[OP[26]] < Pe[OP[21]]; Pe[OP[26]]++) {
+                 if (Pe[OP[5]].length !== Pe[OP[26]]) return;
+                 for (Pe[-OP[27]] = OP[2]; Pe[-OP[27]] < Pe[OP[21]]; Pe[-OP[27]]++) ee[OP[21]](Pe[OP[5]], [Pe[OP[26]], Pe[-OP[27]]]) && (aP(Pe[OP[5]].push([Pe[OP[26]], Pe[-OP[27]]]), ee[OP[25]](Pe[OP[2]], Pe[OP[5]], Pe[OP[21]], Pe[OP[26]] + OP[5])), Pe[OP[5]].length === Pe[OP[21]] … [truncated]
```

#### 1133. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10724-L10732` → after: `L11211-L11218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11211-L11218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L11211-L11218) · [Before (L10724-L10732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10724-L10732)

```diff
-               static decode(...UU) {
-                 UU[Mj[0]] = Mj[3];
-                 const jU = UU[Mj[1]].toString();
-                 UU[Mj[6]] = "";
-                 for (let eU = Mj[1]; eU < jU.length; eU += Mj[2]) {
-                   let nU = Number(jU.substr(eU, Mj[2]));
-                   nU <= 30 ? (UU[Mj[6]] += String.fromCharCode(Number(jU.substr(eU, Mj[5]))), eU++) : UU[Mj[6]] += String.fromCharCode(nU)
-                 }
-                 return UU[Mj[6]]
+             }, ee[OP[7]] = function(...ee) {
+               for (aP(ee[OP[1]] = OP[5], ee[OP[6]] = [], ee[OP[19]] = ee[OP[2]].length), ee[OP[28]] = OP[2]; ee[OP[28]] < ee[OP[19]]; ee[OP[28]]++)
+                 for (ee[OP[6]][ee[OP[28]]] = "", ee[OP[29]] = OP[2]; ee[OP[29]] < ee[OP[19]]; ee[OP[29]]++) ee[OP[6]][ee[OP[28]]] += ee[OP[2]][ee[OP[28]]][OP[5]] === ee[OP[29]] ? OP[80] : OP[81];
+               return ee[OP[6]]
+             }, ee[OP[21]] = function(...ee) {
+               for (aP(ee[OP[1]] = OP[21], ee[-OP[30]] = ee[OP[2]].length), ee[OP[16]] = OP[2]; ee[OP[16]] < ee[-OP[30]]; ee[OP[16]]++) {
+                 if (ee[OP[2]][ee[OP[16]]][OP[2]] === ee[OP[5]][OP[2]] || ee[OP[2]][ee[OP[16]]][OP[5]] === ee[OP[5]][OP[5]]) return OP[0];
+                 if (Math.abs((ee[OP[2]][ee[OP[16]]][OP[2]] - ee[OP[5]][OP[2]]) / (ee[OP[2]][ee[OP[16]]][OP[5]] - ee[OP[5]][OP[5]])) === OP[5]) return OP[0]
```

#### 1134. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10734` → after: `L11220-L11221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11220-L11221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L11220-L11221) · [Before (L10734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10734)

```diff
-             }, module.exports = UU[-Mj[16]])
+               return OP[22]
+             }, console.log(ee[OP[16]]))
```

#### 1135. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10736-L10738` → after: `L11223-L11256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11223-L11256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L11223-L11256) · [Before (L10736-L10738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10736-L10738)

```diff
-           return "XBmRwJ" in vj && eU(), Pj(UU[Mj[4]] = Mj[1], jU[Mj[6]] = Mj[10]), jU[Mj[6]]
-         }
-         if ((Mj[1], uU[Mj[19] + Mj[20]])(Mj[21] + Mj[22])) {
+           "HpCgMLC" in cP && Ye(), Pe[-OP[4]] = "o"
+         } else if ((0, xe[OP[11] + OP[12]])("y4yns")) {
+           function te(...ee) {
+             function Pe(...ee) {
+               if (ee[OP[1]] = OP[5], !ee[OP[2]]) return -OP[5];
+               const Ne = Pe(ee[OP[2]].left),
+                 Me = Pe(ee[OP[2]].right),
+                 qe = Math.abs(Ne - Me);
+               if (Ne === 1 / 0 || Me === 1 / 0 || qe > OP[5]) return 1 / 0;
+               return Math.max(Ne, Me) + OP[5]
+             }
+             ee[OP[1]] = OP[2], window[OP[31] + OP[32] + OP[33] + OP[34]] = {
+               buildCharacterMap: function(...ee) {
+                 ee[OP[1]] = OP[5];
+                 const Pe = {};
+                 for (let Ne of ee[OP[2]].replace(/[^w]/g, "").toLowerCase()) Pe[Ne] = Pe[Ne] + OP[5] || OP[5];
+ ... (18 more added lines; see GitHub link above)
```

#### 1136. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10740-L10743` → after: `L11258-L11261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11258-L11261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L11258-L11261) · [Before (L10740-L10743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10740-L10743)

```diff
-             Pj(UU[Mj[0]] = Mj[1], UU[Mj[6]] = function(...jU) {
-               return Pj(jU[Mj[0]] = Mj[5], jU[Mj[6]] = {}), jU[Mj[2]].length !== jU[Mj[1]].length + jU[Mj[3]].length ? Mj[9] : UU[Mj[4]](jU[Mj[1]], jU[Mj[3]], jU[Mj[2]], Mj[1], Mj[1], Mj[1], jU[Mj[6]])
-             }, UU[Mj[4]] = function(...jU) {
-               return Pj(jU[Mj[0]] = Mj[53], jU[Mj[6]] = Mj[9]), jU[Mj[8]] >= jU[Mj[2]].length ? Mj[11] : jU[Mj[17]]["" + jU[Mj[5]] + jU[Mj[18]] + jU[Mj[8]]] !== Mj[7] ? jU[Mj[17]]["" + jU[Mj[5]] + jU[Mj[18]] + jU[Mj[8]]] : (jU[Mj[2]][jU[Mj[8]]] === jU[Mj[1]][jU[Mj[5]]] && jU[Mj[2 … [truncated]
+             function Pe() {}
+             ee[OP[1]] = OP[2], aP(ee[OP[6]] = function(...ee) {
+               for (aP(ee[OP[1]] = OP[21], ee[OP[6]] = OP[2], ee[OP[38]] = OP[2], ee[OP[35]] = new Pe(OP[2]), ee[OP[8]] = ee[OP[35]], ee[OP[17]] = ee[OP[2]], ee[OP[36]] = ee[OP[5]]); ee[OP[17]] !== OP[37] || ee[OP[36]] !== OP[37];) aP(ee[OP[38]] = (ee[OP[17]] ? ee[OP[17]].val : OP … [truncated]
+               return ee[OP[6]] && (ee[OP[8]].next = new Pe(ee[OP[6]])), ee[OP[35]].next
```

#### 1137. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10746-L10748` → after: `L11264-L11268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11264-L11268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L11264-L11268) · [Before (L10746-L10748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10746-L10748)

```diff
-           "JNeZ0n" in vj && nU(), jU[Mj[6]] = (Mj[1], uU[Mj[19] + Mj[20]])(Mj[21] + Mj[22])
-         } else if ((Mj[1], uU[Mj[19] + Mj[20]])("iojfwe83j")) jU[Mj[6]] = Mj[23];
-         else {
+           "LwcY7o" + OP[20] in cP && le(), Pe[-OP[4]] = OP[40]
+         } else if ((0, xe[OP[11] + OP[12]])("ksafdu")) Pe[-OP[4]] = OP[83];
+         else if ((0, xe[OP[11] + OP[12]])("dfgaasdas")) Pe[-OP[4]] = "s";
+         else if ((0, xe[OP[11] + OP[12]])(OP[41] + OP[42])) Pe[-OP[4]] = (0, VP.B)((0, xe[OP[11] + OP[12]])(OP[41] + OP[42]));
+         else if ((0, xe[OP[11] + OP[12]])("lasedkhas")) {
```

#### 1138. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10750-L10756` → after: `L11270-L11284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11270-L11284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L11270-L11284) · [Before (L10750-L10756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10750-L10756)

```diff
-             Pj(UU[Mj[0]] = Mj[1], UU[Mj[4]] = function(...UU) {
-               for (Pj(UU[Mj[0]] = Mj[3], UU[Mj[28]] = Mj[1], UU[Mj[4]] = {}, UU[Mj[13]] = Mj[1], UU[-Mj[26]] = Mj[1], UU[Mj[15]] = Mj[1], UU[-Mj[25]] = UU[Mj[1]].length), UU[Mj[24]] = Mj[1]; UU[Mj[24]] < UU[-Mj[25]]; UU[Mj[24]]++) {
-                 for (Pj(UU[Mj[4]] = {}, UU[Mj[13]] = Mj[1], UU[-Mj[26]] = Mj[3]), UU[Mj[27]] = UU[Mj[24]] + Mj[3]; UU[Mj[27]] < UU[-Mj[25]]; UU[Mj[27]]++) UU[Mj[1]][UU[Mj[24]]].x !== UU[Mj[1]][UU[Mj[27]]].x || UU[Mj[1]][UU[Mj[24]]].y !== UU[Mj[1]][UU[Mj[27]]].y ? (UU[Mj[1]][UU[Mj … [truncated]
-                 Pj(UU[Mj[13]] += UU[-Mj[26]], UU[Mj[28]] = Math.max(UU[Mj[28]], UU[Mj[13]]))
-               }
-               return UU[Mj[28]]
-             }, console.log(UU[Mj[4]]))
+             ee[OP[1]] = OP[2];
+             const Pe = require("path"),
+               {
+                 version: Ne
+               } = require("../../package"),
+               {
+                 version: Me
+               } = require("@redacted/enterprise-plugin/package"),
+               {
+                 version: qe
+               } = require("@redacted/components/package"),
+               {
+                 sdkVersion: ye
+               } = require("@redacted/enterprise-plugin");
+             require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), Pe.resolve(__dirname, "../redacted.js")
```

#### 1139. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10758-L10761` → after: `L11286-L11291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11286-L11291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L11286-L11291) · [Before (L10758-L10761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10758-L10761)

```diff
-           if ("yxaF91" + Mj[23] in vj && FU(), function(UU) {
-               const jU = UU.OE.uKU(UU.rG);
-               return zj && fj && (jU.isInCobweb !== zj || jU.isInFluid !== fj)
-             }((Mj[1], AU[Mj[176]])())) {
+           "YQBnrLA" in cP && se(), Pe[-OP[4]] = "u"
+         } else {
+           function Qe(...ee) {
+             ee[OP[1]] = OP[2]
+           }
+           if ("ukZ7Wu" in cP && Qe(), (0, xe[OP[11] + OP[12]])("qmzf8k3n")) {
```

#### 1140. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10763-L10774` → after: `L11293-L11299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11293-L11299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L11293-L11299) · [Before (L10763-L10774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10763-L10774)

```diff
-               Pj(UU[Mj[0]] = Mj[1], UU[Mj[6]] = function(...jU) {
-                 return jU[Mj[0]] = Mj[2], UU[Mj[4]]({}, jU[Mj[1]], jU[Mj[3]])
-               }, UU[Mj[4]] = function(...jU) {
-                 if (Pj(jU[Mj[0]] = Mj[5], jU[Mj[29]] = {}), jU[Mj[1]][jU[Mj[3]] + jU[Mj[2]]] !== Mj[7]) return jU[Mj[1]][jU[Mj[3]] + jU[Mj[2]]];
-                 if (jU[Mj[3]] === jU[Mj[2]]) return Mj[11];
-                 for (jU[Mj[4]] = Mj[1]; jU[Mj[4]] < jU[Mj[3]].length; jU[Mj[4]]++) jU[Mj[29]][jU[Mj[3]][jU[Mj[4]]]] === Mj[7] && (jU[Mj[29]][jU[Mj[3]][jU[Mj[4]]]] = Mj[1]), jU[Mj[29]][jU[Mj[2]][jU[Mj[4]]]] === Mj[7] && (jU[Mj[29]][jU[Mj[2]][jU[Mj[4]]]] = Mj[1]), Pj(jU[Mj[29]][jU[ … [truncated]
-                 for (jU[Mj[8]] in jU[Mj[29]])
-                   if (jU[Mj[29]][jU[Mj[8]]] !== Mj[1]) return jU[Mj[1]][jU[Mj[3]] + jU[Mj[2]]] = Mj[9], Mj[9];
-                 for (jU[Mj[17]] = Mj[3]; jU[Mj[17]] < jU[Mj[3]].length; jU[Mj[17]]++)
-                   if (UU[Mj[4]](jU[Mj[1]], jU[Mj[3]].substr(Mj[1], jU[Mj[17]]), jU[Mj[2]].substr(Mj[1], jU[Mj[17]])) && UU[Mj[4]](jU[Mj[1]], jU[Mj[3]].substr(jU[Mj[17]]), jU[Mj[2]].substr(jU[Mj[17]])) || UU[Mj[4]](jU[Mj[1]], jU[Mj[3]].substr(Mj[1], jU[Mj[17]]), jU[Mj[2]].substr(j … [truncated]
-                 return jU[Mj[1]][jU[Mj[3]] + jU[Mj[2]]] = Mj[9], Mj[9]
-               }, console.log(UU[Mj[6]]))
+               aP(ee[OP[1]] = OP[2], ee[OP[47]] = function(...ee) {
+                 for (aP(ee[OP[1]] = OP[5], ee[OP[46]] = OP[2], ee[OP[21]] = {}, ee[OP[7]] = OP[2], ee[OP[29]] = OP[2], ee[OP[8]] = OP[2], ee[-OP[44]] = ee[OP[2]].length), ee[OP[43]] = OP[2]; ee[OP[43]] < ee[-OP[44]]; ee[OP[43]]++) {
+                   for (aP(ee[OP[21]] = {}, ee[OP[7]] = OP[2], ee[OP[29]] = OP[5]), ee[OP[45]] = ee[OP[43]] + OP[5]; ee[OP[45]] < ee[-OP[44]]; ee[OP[45]]++) ee[OP[2]][ee[OP[43]]].x !== ee[OP[2]][ee[OP[45]]].x || ee[OP[2]][ee[OP[43]]].y !== ee[OP[2]][ee[OP[45]]].y ? (ee[OP[2]][ee[O … [truncated]
+                   aP(ee[OP[7]] += ee[OP[29]], ee[OP[46]] = Math.max(ee[OP[46]], ee[OP[7]]))
+                 }
+                 return ee[OP[46]]
+               }, console.log(ee[OP[47]]))
```

#### 1141. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10776-L10777` → after: `L11301-L11302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11301-L11302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L11301-L11302) · [Before (L10776-L10777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10776-L10777)

```diff
-             "L0z4PH" in vj && OU(), jU[Mj[6]] = "3"
-           } else if ((Mj[1], uU[Mj[19] + Mj[20]])("kpj")) {
+             "b3jLNN" in cP && Le(), Pe[-OP[4]] = OP[6]
+           } else {
```

#### 1142. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10779` → after: `L11304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L11304) · [Before (L10779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10779)

```diff
-               UU[Mj[0]] = Mj[1]
+               ee[OP[1]] = OP[2]
```

#### 1143. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10781-L10818` → after: `L11306-L11316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11306-L11316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L11306-L11316) · [Before (L10781-L10818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10781-L10818)

```diff
-             "gemHd8" + Mj[180] in vj && pU(), jU[Mj[6]] = Mj[33]
-           } else if ((Mj[1], uU[Mj[19] + Mj[20]])("urhrff")) jU[Mj[6]] = "5";
-           else {
-             function KU(...UU) {
-               Pj(UU[Mj[0]] = Mj[1], UU[-Mj[66]] = function(...UU) {
-                 function jU(...UU) {
-                   return UU[Mj[0]] = Mj[2], OU(nU(pU(UU[Mj[1]]), pU(UU[Mj[3]])))
-                 }
- 
-                 function eU(...UU) {
-                   return UU[Mj[0]] = Mj[5],
-                     function(...UU) {
-                       var jU, eU, nU, FU;
-                       for (Pj(UU[Mj[0]] = Mj[2], UU[Mj[2]] = UU[Mj[3]].length, UU[Mj[5]] = Array()), UU[Mj[13]] = Array(Math.ceil(UU[Mj[1]].length / Mj[2])), jU = Mj[1]; jU < UU[Mj[13]].length; jU++) UU[Mj[13]][jU] = UU[Mj[1]].charCodeAt(jU * Mj[2]) << Mj[35] | UU[Mj[1]].charCode … [truncated]
-                       for (; UU[Mj[13]].length > Mj[1];) {
-                         for (Pj(FU = Array(), nU = Mj[1]), jU = Mj[1]; jU < UU[Mj[13]].length; jU++) Pj(nU = (nU << Mj[36]) + UU[Mj[13]][jU], eU = Math.floor(nU / UU[Mj[2]]), nU -= eU * UU[Mj[2]]), (FU.length > Mj[1] || eU > Mj[1]) && (FU[FU.length] = eU);
- ... (22 more removed lines; see GitHub link above)
+             if ("ePza1Y" + OP[6] in cP && me(), (0, xe[OP[11] + OP[12]])("nb7fq2")) {
+               function he(...ee) {
+                 aP(ee[OP[1]] = OP[2], ee[OP[16]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", ee[-OP[49]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?", ee[-OP[50]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[ … [truncated]
+               }
+               "MrjDkl" in cP && he(), Pe[-OP[4]] = OP[16]
+             } else {
+               function ue() {
+                 ! function(...ee) {
+                   function Pe(...ee) {
+                     for (aP(ee[OP[1]] = OP[5], ee[OP[54]] = [], ee[OP[51]] = OP[2], ee[OP[52]] = ee[OP[2]].length, ee[OP[15]] = OP[23], ee[-OP[53]] = OP[23]); ee[OP[51]] < ee[OP[52]];) aP(ee[OP[15]] = ee[OP[2]].charCodeAt(ee[OP[51]]++), ee[OP[15]] >= OP[58] && ee[OP[15]] <= 56319 … [truncated]
+                     return ee[OP[54]]
```

#### 1144. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10824-L10829` → after: `L11319-L11320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11319-L11320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L11319-L11320) · [Before (L10824-L10829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10824-L10829)

```diff
-                 function OU(...jU) {
-                   jU[Mj[0]] = Mj[3];
-                   try {
-                     UU[Mj[3]]
-                   } catch (eU) {
-                     UU[Mj[3]] = ""
+                   function Ne(...ee) {
+                     if (ee[OP[1]] = OP[5], ee[OP[2]] >= OP[58] && ee[OP[2]] <= 57343) throw Error("Lone surrogate U+" + ee[OP[2]].toString(16).toUpperCase() + " is not a scalar value")
```

#### 1145. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10861-L10867` → after: `L11323-L11325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11323-L11325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L11323-L11325) · [Before (L10861-L10867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10861-L10867)

```diff
-                 function uU(...UU) {
-                   return UU[Mj[0]] = Mj[5], UU[Mj[1]] & UU[Mj[3]] ^ ~UU[Mj[1]] & UU[Mj[2]]
-                 }
- 
-                 function AU(...UU) {
-                   return UU[Mj[0]] = Mj[5], UU[Mj[1]] & UU[Mj[3]] ^ UU[Mj[1]] & UU[Mj[2]] ^ UU[Mj[3]] & UU[Mj[2]]
-                 }
+                   function Me(...Pe) {
+                     return Pe[OP[1]] = OP[21], ee[OP[5]](Pe[OP[2]] >> Pe[OP[5]] & OP[61] | OP[62])
+                   }
```

#### 1146. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10869-L10871` → after: `L11327-L11329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11327-L11329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L11327-L11329) · [Before (L10869-L10871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10869-L10871)

```diff
-                 function lU(...UU) {
-                   return UU[Mj[0]] = Mj[3], wU(UU[Mj[1]], Mj[2]) ^ wU(UU[Mj[1]], Mj[94]) ^ wU(UU[Mj[1]], Mj[95])
-                 }
+                   function qe(...Pe) {
+                     return Pe[OP[1]] = OP[5], (4294967168 & Pe[OP[2]]) == OP[2] ? ee[OP[5]](Pe[OP[2]]) : (Pe[OP[6]] = "", (4294965248 & Pe[OP[2]]) == OP[2] ? Pe[OP[6]] = ee[OP[5]](Pe[OP[2]] >> OP[60] & OP[72] | OP[66]) : (4294901760 & Pe[OP[2]]) == OP[2] ? aP(Ne(Pe[OP[2]]), Pe[OP … [truncated]
+                   }
```

#### 1147. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10873-L10875` → after: `L11331-L11335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11331-L11335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L11331-L11335) · [Before (L10873-L10875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10873-L10875)

```diff
-                 function JU(...UU) {
-                   return UU[Mj[0]] = Mj[3], wU(UU[Mj[1]], Mj[17]) ^ wU(UU[Mj[1]], Mj[31]) ^ wU(UU[Mj[1]], Mj[96])
-                 }
+                   function ye(...Pe) {
+                     if (Pe[OP[1]] = OP[2], ee[OP[64]] >= ee[OP[67]]) throw Error(OP[68]);
+                     if (aP(Pe[OP[65]] = ee[OP[29]][ee[OP[64]]] & OP[70], ee[OP[64]]++), (Pe[OP[65]] & OP[66]) == OP[62]) return Pe[OP[65]] & OP[61];
+                     throw Error(OP[73])
+                   }
```

#### 1148. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10878` → after: `L11367-L11371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11367-L11371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L11367-L11371) · [Before (L10878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10878)

```diff
-                   return UU[Mj[0]] = Mj[3], wU(UU[Mj[1]], Mj[53]) ^ wU(UU[Mj[1]], Mj[60]) ^ qU(UU[Mj[1]], Mj[5])
+                   aP(ee[OP[1]] = OP[2], ee[-OP[8]] = function(...Pe) {
+                     return aP(Pe[OP[1]] = OP[7], Pe[OP[7]] = {}), Pe[OP[21]].length !== Pe[OP[2]].length + Pe[OP[5]].length ? OP[0] : ee[OP[5]](Pe[OP[2]], Pe[OP[5]], Pe[OP[21]], OP[2], OP[2], OP[2], Pe[OP[7]])
+                   }, ee[OP[5]] = function(...Pe) {
+                     return aP(Pe[OP[1]] = OP[77], Pe[OP[26]] = OP[0]), Pe[OP[8]] >= Pe[OP[21]].length ? OP[22] : Pe[OP[60]]["" + Pe[OP[7]] + Pe[OP[15]] + Pe[OP[8]]] !== OP[23] ? Pe[OP[60]]["" + Pe[OP[7]] + Pe[OP[15]] + Pe[OP[8]]] : (Pe[OP[21]][Pe[OP[8]]] === Pe[OP[2]][Pe[OP[7]]]  … [truncated]
+                   }, console.log(ee[-OP[8]]))
```

#### 1149. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10880` → after: `L11373-L11374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11373-L11374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L11373-L11374) · [Before (L10880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10880)

```diff
- 
+                 "stXZK0" + OP[20] in cP && He(), Pe[-OP[4]] = "mk:lk"
+               } else {
```

#### 1150. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10882` → after: `L11376-L11393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11376-L11393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L11376-L11393) · [Before (L10882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10882)

```diff
-                   return UU[Mj[0]] = Mj[3], wU(UU[Mj[1]], Mj[97]) ^ wU(UU[Mj[1]], Mj[62]) ^ qU(UU[Mj[1]], Mj[61])
+                   aP(ee[OP[1]] = OP[2], ee[-OP[82]] = function(...Pe) {
+                     return aP(Pe[OP[1]] = OP[5], Pe[OP[6]] = []), (Pe[OP[2]] === OP[5] || Pe[OP[2]] >= OP[15]) && ee[OP[16]](Pe[OP[6]], [], Pe[OP[2]], OP[2]), Pe[OP[6]]
+                   }, ee[OP[16]] = function(...Pe) {
+                     for (Pe[OP[1]] = OP[15], Pe[OP[6]] = Pe[OP[7]]; Pe[OP[6]] < Pe[OP[21]]; Pe[OP[6]]++) {
+                       if (Pe[OP[5]].length !== Pe[OP[6]]) return;
+                       for (Pe[OP[16]] = OP[2]; Pe[OP[16]] < Pe[OP[21]]; Pe[OP[16]]++) ee[OP[53]](Pe[OP[5]], [Pe[OP[6]], Pe[OP[16]]]) && (aP(Pe[OP[5]].push([Pe[OP[6]], Pe[OP[16]]]), ee[OP[16]](Pe[OP[2]], Pe[OP[5]], Pe[OP[21]], Pe[OP[6]] + OP[5])), Pe[OP[5]].length === Pe[OP[21]] & … [truncated]
+                     }
+                   }, ee[OP[10]] = function(...ee) {
+                     for (aP(ee[OP[1]] = OP[5], ee[OP[6]] = [], ee[OP[79]] = ee[OP[2]].length), ee[OP[7]] = OP[2]; ee[OP[7]] < ee[OP[79]]; ee[OP[7]]++)
+                       for (ee[OP[6]][ee[OP[7]]] = "", ee[-OP[56]] = OP[2]; ee[-OP[56]] < ee[OP[79]]; ee[-OP[56]]++) ee[OP[6]][ee[OP[7]]] += ee[OP[2]][ee[OP[7]]][OP[5]] === ee[-OP[56]] ? OP[80] : OP[81];
+                     return ee[OP[6]]
+                   }, ee[OP[53]] = function(...ee) {
+                     for (aP(ee[OP[1]] = OP[21], ee[OP[6]] = ee[OP[2]].length), ee[OP[16]] = OP[2]; ee[OP[16]] < ee[OP[6]]; ee[OP[16]]++) {
+                       if (ee[OP[2]][ee[OP[16]]][OP[2]] === ee[OP[5]][OP[2]] || ee[OP[2]][ee[OP[16]]][OP[5]] === ee[OP[5]][OP[5]]) return OP[0];
+                       if (Math.abs((ee[OP[2]][ee[OP[16]]][OP[2]] - ee[OP[5]][OP[2]]) / (ee[OP[2]][ee[OP[16]]][OP[5]] - ee[OP[5]][OP[5]])) === OP[5]) return OP[0]
+                     }
+ ... (2 more added lines; see GitHub link above)
```

#### 1151. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10884-L10889` → after: `L11395-L11409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11395-L11409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L11395-L11409) · [Before (L10884-L10889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10884-L10889)

```diff
- 
-                 function zU(...jU) {
-                   var eU, nU, FU, OU, pU, KU, TU, wU, qU, zU, tU, HU;
-                   for (Pj(jU[Mj[0]] = Mj[2], jU[Mj[49]] = new Array(Mj[167], -Mj[168], Mj[169], -Mj[170], Mj[171], -Mj[172], Mj[173], Mj[174]), jU[Mj[4]] = new Array(Mj[63])), Pj(jU[Mj[1]][jU[Mj[3]] >> Mj[8]] |= Mj[52] << Mj[59] - jU[Mj[3]] % Mj[57], jU[Mj[1]][(jU[Mj[3]] + Mj[63] … [truncated]
-                     for (Pj(eU = jU[Mj[49]][Mj[1]], nU = jU[Mj[49]][Mj[3]], FU = jU[Mj[49]][Mj[2]], OU = jU[Mj[49]][Mj[5]], pU = jU[Mj[49]][Mj[18]], KU = jU[Mj[49]][Mj[8]], TU = jU[Mj[49]][Mj[17]], wU = jU[Mj[49]][Mj[53]]), zU = Mj[1]; zU < Mj[63]; zU++) Pj(zU < Mj[36] ? jU[Mj[4] … [truncated]
-                     Pj(jU[Mj[49]][Mj[1]] = fU(eU, jU[Mj[49]][Mj[1]]), jU[Mj[49]][Mj[3]] = fU(nU, jU[Mj[49]][Mj[3]]), jU[Mj[49]][Mj[2]] = fU(FU, jU[Mj[49]][Mj[2]]), jU[Mj[49]][Mj[5]] = fU(OU, jU[Mj[49]][Mj[5]]), jU[Mj[49]][Mj[18]] = fU(pU, jU[Mj[49]][Mj[18]]), jU[Mj[49]][Mj[8]] =  … [truncated]
+                 if ("xcMiAk" in cP && Xe(), (0, xe[OP[11] + OP[12]])(OP[85])) {
+                   function de(...ee) {
+                     aP(ee[OP[1]] = OP[2], ee[OP[6]] = function(...ee) {
+                       for (aP(ee[OP[1]] = OP[5], ee[OP[5]] = ee[OP[2]].length, ee[OP[16]] = [], ee[OP[4]] = OP[2], ee[OP[15]] = OP[2], ee[OP[2]].sort(((ee, Pe) => ee - Pe))), ee[-OP[84]] = OP[2]; ee[-OP[84]] < ee[OP[5]]; ee[-OP[84]]++)
+                         if (!(ee[-OP[84]] > OP[2] && ee[OP[2]][ee[-OP[84]]] === ee[OP[2]][ee[-OP[84]] - OP[5]]))
+                           for (aP(ee[OP[4]] = ee[-OP[84]] + OP[5], ee[OP[15]] = ee[OP[5]] - OP[5]); ee[OP[4]] < ee[OP[15]];)
+                             if (ee[OP[2]][ee[-OP[84]]] + ee[OP[2]][ee[OP[4]]] + ee[OP[2]][ee[OP[15]]] < OP[2]) ee[OP[4]]++;
+                             else if (ee[OP[2]][ee[-OP[84]]] + ee[OP[2]][ee[OP[4]]] + ee[OP[2]][ee[OP[15]]] > OP[2]) ee[OP[15]]--;
+                       else {
+                         for (ee[OP[16]].push([ee[OP[2]][ee[-OP[84]]], ee[OP[2]][ee[OP[4]]], ee[OP[2]][ee[OP[15]]]]); ee[OP[4]] < ee[OP[15]] && ee[OP[2]][ee[OP[4]]] === ee[OP[2]][ee[OP[4]] + OP[5]];) ee[OP[4]]++;
+                         for (; ee[OP[4]] < ee[OP[15]] && ee[OP[2]][ee[OP[15]]] === ee[OP[2]][ee[OP[15]] - OP[5]];) ee[OP[15]]--;
+                         aP(ee[OP[4]]++, ee[OP[15]]--)
+                       }
+                       return ee[OP[16]]
+                     }, console.log(ee[OP[6]]))
```

#### 1152. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10891-L10917` → after: `L11411-L11416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11411-L11416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L11411-L11416) · [Before (L10891-L10917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10891-L10917)

```diff
-                   return jU[Mj[49]]
-                 }
- 
-                 function fU(...UU) {
-                   return Pj(UU[Mj[0]] = Mj[2], UU[Mj[65]] = (UU[Mj[1]] & Mj[64]) + (UU[Mj[3]] & Mj[64]), UU[Mj[4]] = (UU[Mj[1]] >> Mj[36]) + (UU[Mj[3]] >> Mj[36]) + (UU[Mj[65]] >> Mj[36])), UU[Mj[4]] << Mj[36] | UU[Mj[65]] & Mj[64]
-                 }
-                 return Pj(UU[Mj[0]] = Mj[1], UU[Mj[6]] = Mj[1], UU[Mj[3]] = ""), UU[Mj[13]] = new Array(Mj[103], Mj[104], -Mj[105], -Mj[106], Mj[107], Mj[108], -Mj[109], -Mj[110], -Mj[111], Mj[112], Mj[113], Mj[114], Mj[115], -Mj[116], -Mj[117], -Mj[118], -Mj[119], -Mj[120], Mj[1 … [truncated]
-                   hex: function(...UU) {
-                     return UU[Mj[0]] = Mj[3], FU(function(...UU) {
-                       return UU[Mj[0]] = Mj[3], TU(zU(KU(UU[Mj[1]]), UU[Mj[1]].length * Mj[35]))
-                     }(pU(UU[Mj[1]])))
-                   },
-                   b64: jU,
-                   any: eU,
-                   hex_hmac: function(...UU) {
-                     return UU[Mj[0]] = Mj[2], FU(nU(pU(UU[Mj[1]]), pU(UU[Mj[3]])))
- ... (11 more removed lines; see GitHub link above)
+                   "eLIsF6" + OP[83] in cP && de(), Pe[-OP[4]] = (0, xe[OP[11] + OP[12]])(OP[85])
+                 } else {
+                   function Ve(...ee) {
+                     ee[OP[1]] = OP[2]
+                   }
+                   if ("sa7xUm" + OP[40] in cP && Ve(), (0, je[OP[17]])()) {
```

#### 1153. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10919` → after: `L11418-L11422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11418-L11422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L11418-L11422) · [Before (L10919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10919)

```diff
-                       return UU[Mj[0]] = Mj[2], OU(nU(pU(UU[Mj[1]]), pU(UU[Mj[3]])))
+                       function Pe() {}
+                       ee[OP[1]] = OP[2], aP(ee[OP[6]] = function(...ee) {
+                         for (aP(ee[OP[1]] = OP[21], ee[OP[6]] = OP[2], ee[OP[7]] = OP[2], ee[OP[67]] = new Pe(OP[2]), ee[OP[8]] = ee[OP[67]], ee[OP[17]] = ee[OP[2]], ee[OP[77]] = ee[OP[5]]); ee[OP[17]] !== OP[37] || ee[OP[77]] !== OP[37];) aP(ee[OP[7]] = (ee[OP[17]] ? ee[OP[17]]. … [truncated]
+                         return ee[OP[6]] && (ee[OP[8]].next = new Pe(ee[OP[6]])), ee[OP[67]].next
+                       }, console.log(ee[OP[6]]))
```

#### 1154. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10921-L11074` → after: `L11424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L11424) · [Before (L10921-L11074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L10921-L11074)

```diff
- 
-                     function eU(...UU) {
-                       return UU[Mj[0]] = Mj[5],
-                         function(...UU) {
-                           var jU, eU, nU, FU;
-                           for (Pj(UU[Mj[0]] = Mj[2], UU[Mj[81]] = UU[Mj[3]].length, UU[Mj[80]] = Array()), UU[Mj[18]] = Array(Math.ceil(UU[Mj[1]].length / Mj[2])), jU = Mj[1]; jU < UU[Mj[18]].length; jU++) UU[Mj[18]][jU] = UU[Mj[1]].charCodeAt(jU * Mj[2]) << Mj[35] | UU[Mj[1]].ch … [truncated]
-                           for (; UU[Mj[18]].length > Mj[1];) {
-                             for (Pj(FU = Array(), nU = Mj[1]), jU = Mj[1]; jU < UU[Mj[18]].length; jU++) Pj(nU = (nU << Mj[36]) + UU[Mj[18]][jU], eU = Math.floor(nU / UU[Mj[81]]), nU -= eU * UU[Mj[81]]), (FU.length > Mj[1] || eU > Mj[1]) && (FU[FU.length] = eU);
-                             Pj(UU[Mj[80]][UU[Mj[80]].length] = nU, UU[Mj[18]] = FU)
-                           }
-                           for (UU[Mj[10]] = "", jU = UU[Mj[80]].length - Mj[3]; jU >= Mj[1]; jU--) UU[Mj[10]] += UU[Mj[3]].charAt(UU[Mj[80]][jU]);
-                           for (UU[Mj[15]] = Math.ceil(UU[Mj[1]].length * Mj[35] / (Math.log(UU[Mj[3]].length) / Math.log(Mj[2]))), jU = UU[Mj[10]].length; jU < UU[Mj[15]]; jU++) UU[Mj[10]] = UU[Mj[3]][Mj[1]] + UU[Mj[10]];
-                           return UU[Mj[10]]
-                         }(nU(pU(UU[Mj[1]]), pU(UU[Mj[3]])), UU[Mj[2]])
-                     }
- 
- ... (138 more removed lines; see GitHub link above)
+                     "WSr_8x" in cP && Fe(), Pe[-OP[4]] = "mk:em"
```

#### 1155. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11077-L11084` → after: `L11427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L11427) · [Before (L11077-L11084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L11077-L11084)

```diff
-                       Pj(UU[Mj[0]] = Mj[1], UU[Mj[49]] = function(...jU) {
-                         return Pj(jU[Mj[0]] = Mj[2], jU[Mj[2]] = [], jU[Mj[5]] = jU[Mj[1]].length, jU[Mj[1]].sort(((UU, jU) => UU - jU)), UU[-Mj[179]](jU[Mj[2]], [], Mj[1], jU[Mj[5]], jU[Mj[1]], jU[Mj[3]])), jU[Mj[2]]
-                       }, UU[-Mj[179]] = function(...jU) {
-                         if (Pj(jU[Mj[0]] = Mj[17], jU[Mj[6]] = Mj[196]), !(jU[Mj[8]] < Mj[1])) {
-                           if (jU[Mj[8]] === Mj[1]) return jU[Mj[1]].push(jU[Mj[3]]);
-                           for (jU[Mj[4]] = jU[Mj[2]]; jU[Mj[4]] < jU[Mj[5]] && !(jU[Mj[18]][jU[Mj[4]]] > jU[Mj[8]]); jU[Mj[4]]++) jU[Mj[4]] > jU[Mj[2]] && jU[Mj[18]][jU[Mj[4]]] === jU[Mj[18]][jU[Mj[4]] - Mj[3]] || Pj(jU[Mj[6]] = Array.from(jU[Mj[3]]), jU[Mj[6]].push(jU[Mj[18]][jU … [truncated]
-                         }
-                       }, console.log(UU[Mj[49]]))
+                       ee[OP[1]] = OP[2]
```

#### 1156. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11086-L11149` → after: `L11429-L11436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11429-L11436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L11429-L11436) · [Before (L11086-L11149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L11086-L11149)

```diff
-                     if ("vxIVtV" in vj && WU(), (Mj[1], uU[Mj[19] + Mj[20]])("ksafdu")) jU[Mj[6]] = "r";
-                     else if ((Mj[1], uU[Mj[19] + Mj[20]])("dfgaasdas")) jU[Mj[6]] = Mj[180];
-                     else if ((Mj[1], uU[Mj[19] + Mj[20]])(Mj[181] + Mj[182])) jU[Mj[6]] = (Mj[1], tj.H)((Mj[1], uU[Mj[19] + Mj[20]])(Mj[181] + Mj[182]));
-                     else if ((Mj[1], uU[Mj[19] + Mj[20]])("lasedkhas")) {
-                       function aU(...UU) {
-                         Pj(UU[Mj[0]] = Mj[1], UU[Mj[4]] = function(...jU) {
-                           return Pj(jU[Mj[0]] = Mj[5], jU[Mj[183]] = {}), jU[Mj[2]].length !== jU[Mj[1]].length + jU[Mj[3]].length ? Mj[9] : UU[Mj[13]](jU[Mj[1]], jU[Mj[3]], jU[Mj[2]], Mj[1], Mj[1], Mj[1], jU[Mj[183]])
-                         }, UU[Mj[13]] = function(...jU) {
-                           return Pj(jU[Mj[0]] = Mj[53], jU[Mj[184]] = Mj[9]), jU[Mj[8]] >= jU[Mj[2]].length ? Mj[11] : jU[Mj[17]]["" + jU[Mj[5]] + jU[Mj[18]] + jU[Mj[8]]] !== Mj[7] ? jU[Mj[17]]["" + jU[Mj[5]] + jU[Mj[18]] + jU[Mj[8]]] : (jU[Mj[2]][jU[Mj[8]]] === jU[Mj[1]][jU[Mj[5 … [truncated]
-                         }, console.log(UU[Mj[4]]))
-                       }
-                       "SMvB27" in vj && aU(), jU[Mj[6]] = "u"
-                     } else if ((Mj[1], uU[Mj[19] + Mj[20]])("qmzf8k3n")) {
-                       function zU(...UU) {
-                         UU[Mj[0]] = Mj[1]
-                       }
- ... (48 more removed lines; see GitHub link above)
+                     "YiccAk" in cP && Se(), Pe[OP[5]] = OP[23];
+                     const Ze = (0, FP[OP[17]])();
+                     Pe[-OP[4]] = (Pe[OP[5]] = function(ee, Pe, Ne, Me, qe, ye) {
+                       if (null !== ee && Pe) return ee;
+                       if (null === KP && null !== Me) try {
+                         KP = (0, jP.b)(Me)
+                       } catch {
+                         KP = (0, VP.f)("unknown")
```

#### 1157. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11151` → after: `L11438-L11443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11438-L11443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L11438-L11443) · [Before (L11151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L11151)

```diff
-                     }
+                       const Ye = (0, jP.h)(qe, ye),
+                         te = (null === ee ? 0 : 1) + (null === Ne ? 0 : 1) + (null === KP ? 0 : 1) + (null === Ye ? 0 : 1);
+                       if (0 === te) return null;
+                       let le = zP++ % te;
+                       return null !== ee && 0 === le-- ? ee : null !== Ne && 0 === le-- ? Ne : null !== KP && 0 === le-- ? KP : Ye
+                     }(Ze, Ze !== OP[37] && (0, FP.j)(Ze), SP ? "3n" : ZP ? "3s" : null, WP[OP[67]], WP[OP[29]], WP[OP[17]])) !== OP[37] && void 0 !== Pe[OP[5]] ? Pe[OP[5]] : Pe[-OP[4]]
```

#### 1158. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11155` → after: `L11447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L11447) · [Before (L11155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L11155)

```diff
-             else jU[Mj[6]] = Mj[24]
+             }
```

#### 1159. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11157-L11158` → after: `L11449-L11450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11449-L11450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L11449-L11450) · [Before (L11157-L11158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L11157-L11158)

```diff
-         }
-         return jU[Mj[6]]
+         } else Pe[-OP[4]] = OP[20];
+         return Pe[-OP[4]]
```

#### 1160. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11161-L11162` → after: `L11453-L11454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11453-L11454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L11453-L11454) · [Before (L11161-L11162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L11161-L11162)

```diff
-     eU(1497), eU(123);
-     var dj = eU(773);
+     Ne(1500), Ne(114);
+     var bP = Ne(746);
```

#### 1161. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11248` → after: `L11540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L11540) · [Before (L11248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L11248)

```diff
-         const FU = null !== (nU = null === jU || void 0 === jU ? void 0 : jU.rootName) && void 0 !== nU ? nU : UU.substring(0, eU);
+         const qe = null !== (Me = null === Pe || void 0 === Pe ? void 0 : Pe.rootName) && void 0 !== Me ? Me : ee.substring(0, Ne);
```

#### 1162. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11250-L11251` → after: `L11542-L11543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11542-L11543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/127.js#L11542-L11543) · [Before (L11250-L11251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/127.js#L11250-L11251)

```diff
-           const nU = jU ? jU.metaStr ? `|${jU.metaStr}` : "" : UU.substring(eU);
-           return `${je[FU]}${nU}`
+           const Me = Pe ? Pe.metaStr ? `|${Pe.metaStr}` : "" : ee.substring(Ne);
+           return `${PN[qe]}${Me}`
```
