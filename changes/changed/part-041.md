# Changed — Bundle Modifications Report (Part 041 / 168)

- **Updated at**: `2026-12-09T10:25 JST`
- **Part**: `41 / 168` (**419** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 040](part-040.md) · [Part 042 →](part-042.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/117.js` (i61msn.7a9e44af → pj3onf.6e808522 · continued)

- **File**: `bundles/bloxd.io/chunks/js/117.js` (3941 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41)

#### 2545. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22436-L22437` → after: `L22243-L22244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22243-L22244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22243-L22244) · [Before (L22436-L22437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22436-L22437)

```diff
-         ZY: (JP, RP) => {
-           const AP = Math.min((null !== JP && void 0 !== JP ? JP : 1 / 0) / 1e3, NP.maxDeltaTime),
+         sL: (Qe, je) => {
+           const le = Math.min((null !== Qe && void 0 !== Qe ? Qe : 1 / 0) / 1e3, Je.maxDeltaTime),
```

#### 2546. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22439-L22440` → after: `L22246-L22247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22246-L22247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22246-L22247) · [Before (L22439-L22440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22439-L22440)

```diff
-             sP = PP.Qq / 1e3,
-             SP = yP.b.lerpWeight(NP.lerpSpeed * AP);
+             ae = ee.bC / 1e3,
+             Re = we.c.lerpWeight(Je.lerpSpeed * le);
```

#### 2547. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22442-L22444` → after: `L22249-L22251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22249-L22251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22249-L22251) · [Before (L22442-L22444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22442-L22444)

```diff
-             if (GP.mesh && ((0, wP.pausesOutOfView)(PP, GP.rV, GP.attachedTo.WU) ? GP.paused = !0 : (GP.paused && (GP.paused = !1, (0, gP.getSmoothedPosition)(PP, GP.rV, GP.lastPos)), qP(GP, AP, fP, sP, SP, PP)), PP.og.bz)) {
-               const JP = PP.pY.xsP(GP.rV)._lightLevels;
-               (0, xP.n)(GP.mesh, JP)
+             if (ne.mesh && ((0, re.pausesOutOfView)(ee, ne.oV, ne.attachedTo.uE) ? ne.paused = !0 : (ne.paused && (ne.paused = !1, (0, Ke.getSmoothedPosition)(ee, ne.oV, ne.lastPos)), Ie(ne, le, Me, ae, Re, ee)), ee.CK.RN)) {
+               const Qe = ee.qL.nae(ne.oV)._lightLevels;
+               (0, Pe.p)(ne.mesh, Qe)
```

#### 2548. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22452` → after: `L22259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22259) · [Before (L22452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22452)

```diff
-       PP.mesh && PP.attachedTo && !PP.mesh.qm() && (0, lP.h)().og.aU.detachTransformNodeIfFound(PP.mesh, PP.attachedTo.WU, PP.attachedTo.nodeIndex), null === (JP = PP.mesh) || void 0 === JP || null === (RP = JP.material) || void 0 === RP || RP.dispose(), null === (AP = PP.mesh) | … [truncated]
+       ee.mesh && ee.attachedTo && !ee.mesh.mq() && (0, Ye.i)().CK.XE.detachTransformNodeIfFound(ee.mesh, ee.attachedTo.uE, ee.attachedTo.nodeIndex), null === (Qe = ee.mesh) || void 0 === Qe || null === (je = Qe.material) || void 0 === je || je.dispose(), null === (le = ee.mesh) | … [truncated]
```

#### 2549. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22459` → after: `L22266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22266) · [Before (L22459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22459)

```diff
-           url: RP(42851)(`./cape_${PP}.png`),
+           url: je(42795)(`./cape_${ee}.png`),
```

#### 2550. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22462` → after: `L22269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22269) · [Before (L22462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22462)

```diff
-           samplingMode: HP.d.nearestNearestMipLinear
+           samplingMode: pe.h.nearestNearestMipLinear
```

#### 2551. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22464` → after: `L22271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22271) · [Before (L22464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22464)

```diff
-         JP = (0, HP.o)((0, lP.h)().og.YM(), AP), (0, HP.N)(JP), mP.set(PP, JP)
+         Qe = (0, pe.v)((0, Ye.i)().CK.yE(), le), (0, pe.W)(Qe), ze.set(ee, Qe)
```

#### 2552. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22473` → after: `L22280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22280) · [Before (L22473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22473)

```diff
-       const wP = PP.rV;
+       const re = ee.oV;
```

#### 2553. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22475` → after: `L22282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22282) · [Before (L22475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22475)

```diff
-       const zP = SP.pY.getState(wP, "updateWalkingState"),
+       const fe = Re.qL.getState(re, "updateWalkingState"),
```

#### 2554. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22478` → after: `L22285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22285) · [Before (L22478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22478)

```diff
-       const LP = SP.pY.JsP(wP);
+       const me = Re.qL.dMe(re);
```

#### 2555. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22483` → after: `L22290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22290) · [Before (L22483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22483)

```diff
-           const PP = lP[0] * yP.b.friction(NP.friction.exp * JP),
+           const ee = Ye[0] * we.c.friction(Je.friction.exp * Qe),
```

#### 2556. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22485` → after: `L22292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22292) · [Before (L22485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22485)

```diff
-           Math.abs(PP) > Math.abs(RP) ? lP[0] = PP : lP[0] = RP, lP[0] += NP.angle.def
+           Math.abs(ee) > Math.abs(je) ? Ye[0] = ee : Ye[0] = je, Ye[0] += Je.angle.def
```

#### 2557. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22489-L22490` → after: `L22296-L22297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22296-L22297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22296-L22297) · [Before (L22489-L22490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22489-L22490)

```diff
-           const sP = SP.pY.getState(wP, "meshRotation"),
-             GP = sP.Ng ? (0, IP.getRemoteTargetHeading)(SP, sP) : sP.renderRotation[1],
+           const ae = Re.qL.getState(re, "meshRotation"),
+             ne = ae.yK ? (0, oe.getRemoteTargetHeading)(Re, ae) : ae.renderRotation[1],
```

#### 2558. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22494` → after: `L22301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22301) · [Before (L22494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22494)

```diff
-             pP = SP.pY.R7(wP);
+             Ne = Re.qL.k_(re);
```

#### 2559. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22496` → after: `L22303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22303) · [Before (L22496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22496)

```diff
-           if (pP ? xP = pP.Yp : (fP().sub(OP, zP, PP.lastPos), fP().scale(OP, OP, RP > 0 ? 1 / RP : 0), xP = OP), AP = fP().dot(xP, jP) * NP.vel.self * JP, lP[0] > NP.angle.softMax && lP.at(-3) > NP.angle.softMax) {
+           if (Ne ? Pe = Ne.TN : (Me().sub(Le, fe, ee.lastPos), Me().scale(Le, Le, je > 0 ? 1 / je : 0), Pe = Le), le = Me().dot(Pe, ie) * Je.vel.self * Qe, Ye[0] > Je.angle.softMax && Ye.at(-3) > Je.angle.softMax) {
```

#### 2560. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22516` → after: `L22323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22323) · [Before (L22516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22516)

```diff
-       const AP = PP.pY.getState(JP, "cape"),
+       const le = ee.qL.getState(Qe, "cape"),
```

#### 2561. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22522` → after: `L22329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22329) · [Before (L22522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22522)

```diff
-       } = PP.pY.JsP(JP), SP = "gliding" === sP || "sleeping" === sP, GP = SP ? 0 : NP.angle.def, lP = SP ? 0 : XP / AP.bones.skeleLen, wP = SP ? 0 : Math.sin(Math.abs(PP.pY.getState(JP, "updateWalkingState").walkingAngle)) * oP;
+       } = ee.qL.dMe(Qe), Re = "gliding" === ae || "sleeping" === ae, ne = Re ? 0 : Je.angle.def, Ye = Re ? 0 : Ue / le.bones.skeleLen, re = Re ? 0 : Math.sin(Math.abs(ee.qL.getState(Qe, "updateWalkingState").walkingAngle)) * qe;
```

#### 2562. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22533` → after: `L22340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22340) · [Before (L22533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22533)

```diff
-   42893: (PP, JP, RP) => {
+   42842: (ee, Qe, je) => {
```

#### 2563. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22537-L22538` → after: `L22344-L22345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22344-L22345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22344-L22345) · [Before (L22537-L22538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22537-L22538)

```diff
-     var AP = RP(41723),
-       fP = RP(3007);
+     var le = je(41650),
+       Me = je(2960);
```

#### 2564. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22547-L22548` → after: `L22354-L22355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22354-L22355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22354-L22355) · [Before (L22547-L22548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22547-L22548)

```diff
-         RY: function(PP, JP) {},
-         WK: null,
+         cL: function(ee, Qe) {},
+         YH: null,
```

#### 2565. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22551-L22553` → after: `L22358-L22360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22358-L22360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22358-L22360) · [Before (L22551-L22553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22551-L22553)

```diff
-             const JP = sP.rV,
-               RP = PP.pY.R7(JP);
-             RP.preventFallOffEdge && !sP._preventFallOffLastTick && (0, fP.eZ)();
+             const Qe = ae.oV,
+               je = ee.qL.k_(Qe);
+             je.preventFallOffEdge && !ae._preventFallOffLastTick && (0, Me.hG)();
```

#### 2566. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22558` → after: `L22365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22365) · [Before (L22558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22558)

```diff
-             } = PP.pY.JsP(JP), wP = (0, AP.k)(SP, GP, lP, sP._preventFallOffLastTick);
+             } = ee.qL.dMe(Qe), re = (0, le.g)(Re, ne, Ye, ae._preventFallOffLastTick);
```

#### 2567. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22565` → after: `L22372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22372) · [Before (L22565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22565)

```diff
-   42884: (PP, JP, RP) => {
+   42836: (ee, Qe, je) => {
```

#### 2568. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22570` → after: `L22377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22377) · [Before (L22570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22570)

```diff
-     var AP = RP(42891);
+     var le = je(42839);
```

#### 2569. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22580-L22581` → after: `L22387-L22388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22387-L22388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22387-L22388) · [Before (L22580-L22581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22580-L22581)

```diff
-         RY: function(PP, JP) {},
-         WK: function(PP, JP) {},
+         cL: function(ee, Qe) {},
+         YH: function(ee, Qe) {},
```

#### 2570. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22585` → after: `L22392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22392) · [Before (L22585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22585)

```diff
-             AP.length && PP.pY.cV(AP[0].rV, "doOnFirstTick")
+             le.length && ee.qL.cV(le[0].oV, "doOnFirstTick")
```

#### 2571. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22595` → after: `L22402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22402) · [Before (L22595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22595)

```diff
-   42897: (PP, JP, RP) => {
+   42846: (ee, Qe, je) => {
```

#### 2572. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22599-L22610` → after: `L22406-L22417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22406-L22417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22406-L22417) · [Before (L22599-L22610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22599-L22610)

```diff
-     var AP = RP(23),
-       fP = RP(11175),
-       sP = RP(40080),
-       SP = RP(445),
-       GP = RP(41148),
-       lP = RP(42902),
-       wP = RP(42711),
-       IP = RP(42725),
-       gP = RP(42908),
-       jP = RP(41059),
-       vP = RP(16),
-       yP = RP(39533);
+     var le = je(28),
+       Me = je(11167),
+       ae = je(40057),
+       Re = je(439),
+       ne = je(41113),
+       Ye = je(42855),
+       re = je(42677),
+       oe = je(42687),
+       Ke = je(42859),
+       ie = je(41004),
+       Ae = je(20),
+       we = je(39467);
```

#### 2573. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22628-L22629` → after: `L22435-L22436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22435-L22436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22435-L22436) · [Before (L22628-L22629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22628-L22629)

```diff
-             const JP = (0, lP.y)(PP.content).substring(0, RP - fP),
-               sP = (0, lP.z)(PP.content) ? {
+             const Qe = (0, Ye.q)(ee.content).substring(0, je - Me),
+               ae = (0, Ye.u)(ee.content) ? {
```

#### 2574. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22652` → after: `L22459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22459) · [Before (L22652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22652)

```diff
-             for (const PP of sP.items)(0, lP.n)(PP.content, PP.sizeCache.x, sP.y, sP.height, AP, PP.sizeCache.width, fP);
+             for (const ee of ae.items)(0, Ye.j)(ee.content, ee.sizeCache.x, ae.y, ae.height, le, ee.sizeCache.width, Me);
```

#### 2575. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22656-L22657` → after: `L22463-L22464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22463-L22464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22463-L22464) · [Before (L22656-L22657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22656-L22657)

```diff
-             PP.items.length > 0 && (0, lP.r)(PP.items.map((PP => PP.content)), 0, PP.y, PP.height, AP, fP)
-           }(0, wP.k)(AP)
+             ee.items.length > 0 && (0, Ye.n)(ee.items.map((ee => ee.content)), 0, ee.y, ee.height, le, Me)
+           }(0, re.o)(le)
```

#### 2576. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22661` → after: `L22468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22468) · [Before (L22661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22661)

```diff
-         PP.pY.tfP(JP.planeEId) || function(JP) {
+         ee.qL.WMe(Qe.planeEId) || function(Qe) {
```

#### 2577. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22666` → after: `L22473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22473) · [Before (L22666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22666)

```diff
-           } = (0, lP.l)(PP, JP.rV, `${JP.rV}MultilineText`);
+           } = (0, Ye.g)(ee, Qe.oV, `${Qe.oV}MultilineText`);
```

#### 2578. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22671` → after: `L22478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22478) · [Before (L22671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22671)

```diff
-             RP = lP.b.VERTICAL_PADDING;
+             je = Ye.c.VERTICAL_PADDING;
```

#### 2579. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22674-L22675` → after: `L22481-L22482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22481-L22482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22481-L22482) · [Before (L22674-L22675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22674-L22675)

```diff
-               sP = fP.width + 2 * lP.b.HORIZONTAL_PADDING;
-             JP = Math.max(JP, sP), RP += fP.height + lP.b.LINE_SPACING
+               ae = Me.width + 2 * Ye.c.HORIZONTAL_PADDING;
+             Qe = Math.max(Qe, ae), je += Me.height + Ye.c.LINE_SPACING
```

#### 2580. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22682` → after: `L22489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22489) · [Before (L22682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22682)

```diff
-         (0, GP.B)(JP.texture, AP.width, AP.height), JP.plane.rg.set(AP.width * lP.b.TEXT_PLANE_RATIO, AP.height * lP.b.TEXT_PLANE_RATIO, 1), HP(JP, AP), JP.sizeCache = AP
+         (0, ne.B)(Qe.texture, le.width, le.height), Qe.plane.JK.set(le.width * Ye.c.TEXT_PLANE_RATIO, le.height * Ye.c.TEXT_PLANE_RATIO, 1), pe(Qe, le), Qe.sizeCache = le
```

#### 2581. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22704-L22705` → after: `L22511-L22512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22511-L22512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22511-L22512) · [Before (L22704-L22705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22704-L22705)

```diff
-           const JP = (0, lP.v)(PP.content, lP.b.DEFAULT_FONT_SIZE),
-             RP = (0, lP.C)(),
+           const Qe = (0, Ye.o)(ee.content, Ye.c.DEFAULT_FONT_SIZE),
+             je = (0, Ye.v)(),
```

#### 2582. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22713-L22714` → after: `L22520-L22521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22520-L22521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22520-L22521) · [Before (L22713-L22714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22713-L22714)

```diff
-             if ((0, lP.z)(sP)) {
-               const PP = (0, lP.y)(sP);
+             if ((0, Ye.u)(ae)) {
+               const ee = (0, Ye.q)(ae);
```

#### 2583. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22727` → after: `L22534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22534) · [Before (L22727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22727)

```diff
-                 RP = AP[AP.length - 1].items.reduce(((PP, JP) => PP + ((0, lP.z)(JP.content) ? (0, yP.c)((0, lP.y)(JP.content)) : JP.numCharacters)), 0),
+                 je = le[le.length - 1].items.reduce(((ee, Qe) => ee + ((0, Ye.u)(Qe.content) ? (0, we.d)((0, Ye.q)(Qe.content)) : Qe.numCharacters)), 0),
```

#### 2584. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22747` → after: `L22554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22554) · [Before (L22747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22747)

```diff
-           let fP = lP.b.VERTICAL_PADDING / 2;
+           let Me = Ye.c.VERTICAL_PADDING / 2;
```

#### 2585. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22754` → after: `L22561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22561) · [Before (L22754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22754)

```diff
-               } = (0, lP.f)(sP.items.map((PP => PP.content)), RP);
+               } = (0, Ye.e)(ae.items.map((ee => ee.content)), je);
```

#### 2586. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22756` → after: `L22563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22563) · [Before (L22756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22756)

```diff
-               sP.width = PP, sP.height = JP, sP.y = fP, fP += JP + lP.b.LINE_SPACING
+               ae.width = ee, ae.height = Qe, ae.y = Me, Me += Qe + Ye.c.LINE_SPACING
```

#### 2587. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22761` → after: `L22568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22568) · [Before (L22761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22761)

```diff
-             animateInDelay: lP.b.ANIMATE_IN_DELAY
+             animateInDelay: Ye.c.ANIMATE_IN_DELAY
```

#### 2588. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22766` → after: `L22573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22573) · [Before (L22766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22766)

```diff
-             for (const PP of RP.items)(0, lP.z)(PP.content) ? JP += (0, lP.y)(PP.content).length : JP += 1;
+             for (const ee of je.items)(0, Ye.u)(ee.content) ? Qe += (0, Ye.q)(ee.content).length : Qe += 1;
```

#### 2589. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22770` → after: `L22577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22577) · [Before (L22770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22770)

```diff
-         wP.clearRect(0, 0, JP.sizeCache.width, JP.sizeCache.height), wP.fillStyle = null !== (AP = JP.processedTextBox.backgroundColor) && void 0 !== AP ? AP : "#22283b", wP.fillRect(0, 0, JP.sizeCache.width, JP.sizeCache.height), JP.drawnCharCount > 0 ? RP(JP, zP(JP.processedTex … [truncated]
+         re.clearRect(0, 0, Qe.sizeCache.width, Qe.sizeCache.height), re.fillStyle = null !== (le = Qe.processedTextBox.backgroundColor) && void 0 !== le ? le : "#22283b", re.fillRect(0, 0, Qe.sizeCache.width, Qe.sizeCache.height), Qe.drawnCharCount > 0 ? je(Qe, fe(Qe.processedTex … [truncated]
```

#### 2590. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22775-L22778` → after: `L22582-L22585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22582-L22585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22582-L22585) · [Before (L22775-L22778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22775-L22778)

```diff
-         const jP = PP.pY.qsP(JP.planeEId);
-         let vP = null !== (AP = JP.yOffset) && void 0 !== AP ? AP : 2.1;
-         const yP = PP.pY.YH(JP.rV),
-           zP = PP.pY.YH(PP.gM);
+         const ie = ee.qL.Bae(Qe.planeEId);
+         let Ae = null !== (le = Qe.yOffset) && void 0 !== le ? le : 2.1;
+         const we = ee.qL.nG(Qe.oV),
+           fe = ee.qL.nG(ee.TE);
```

#### 2591. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22782` → after: `L22589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22589) · [Before (L22782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22782)

```diff
-           const JP = PP.camera.pJP();
+           const Qe = ee.camera.cQe();
```

#### 2592. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22788` → after: `L22595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22595) · [Before (L22788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22788)

```diff
-           nP = null !== (fP = JP.xOffset) && void 0 !== fP ? fP : .6;
+           ve = null !== (Me = Qe.xOffset) && void 0 !== Me ? Me : .6;
```

#### 2593. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22792` → after: `L22599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22599) · [Before (L22792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22792)

```diff
-           const PP = nP + RP.width * lP.b.TEXT_PLANE_RATIO / 2;
+           const ee = ve + je.width * Ye.c.TEXT_PLANE_RATIO / 2;
```

#### 2594. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22795-L22797` → after: `L22602-L22604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22602-L22604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22602-L22604) · [Before (L22795-L22797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22795-L22797)

```diff
-         const hP = PP.pY.JsP(JP.rV);
-         vP += null !== (sP = null === hP || void 0 === hP || null === (SP = hP.meshOffset) || void 0 === SP ? void 0 : SP[1]) && void 0 !== sP ? sP : 0, DP += null !== (GP = null === hP || void 0 === hP || null === (wP = hP.meshOffset) || void 0 === wP ? void 0 : wP[0]) && void 0 … [truncated]
-         vP -= RP.height * lP.b.TEXT_PLANE_RATIO / 2, PP.pY.tfP(JP.planeEId) && (jP.offset[1] = vP, jP.offset[0] = DP, jP.offset[2] = TP)
+         const Ge = ee.qL.dMe(Qe.oV);
+         Ae += null !== (ae = null === Ge || void 0 === Ge || null === (Re = Ge.meshOffset) || void 0 === Re ? void 0 : Re[1]) && void 0 !== ae ? ae : 0, Se += null !== (ne = null === Ge || void 0 === Ge || null === (re = Ge.meshOffset) || void 0 === re ? void 0 : re[0]) && void 0 … [truncated]
+         Ae -= je.height * Ye.c.TEXT_PLANE_RATIO / 2, ee.qL.WMe(Qe.planeEId) && (ie.offset[1] = Ae, ie.offset[0] = Se, ie.offset[2] = he)
```

#### 2595. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22801` → after: `L22608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22608) · [Before (L22801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22801)

```diff
-         return PP.pY.tfP(JP.planeEId) ? (JP.missingPlaneLogged = !1, JP.plane) : (JP.missingPlaneLogged || (0, IP.d)(PP) || (JP.missingPlaneLogged = !0, console.error("planeEId mesh did not exist")), null)
+         return ee.qL.WMe(Qe.planeEId) ? (Qe.missingPlaneLogged = !1, Qe.plane) : (Qe.missingPlaneLogged || (0, oe.d)(ee) || (Qe.missingPlaneLogged = !0, console.error("planeEId mesh did not exist")), null)
```

#### 2596. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22805` → after: `L22612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22612) · [Before (L22805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22805)

```diff
-         const RP = PP.pY.getState(JP.rV, "hidingMeshManager");
+         const je = ee.qL.getState(Qe.oV, "hidingMeshManager");
```

#### 2597. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22808-L22809` → after: `L22615-L22616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22615-L22616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22615-L22616) · [Before (L22808-L22809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22808-L22809)

```diff
-       return (0, IP.g)(PP.og.YM(), (() => {
-         for (const RP of PP.pY.YV(JP)) {
+       return (0, oe.e)(ee.CK.yE(), (() => {
+         for (const je of ee.qL.rV(Qe)) {
```

#### 2598. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22839-L22840` → after: `L22646-L22647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22646-L22647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22646-L22647) · [Before (L22839-L22840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22839-L22840)

```diff
-         RY: function(JP, RP) {
-           RP._visibilityCombinator = new sP.e((JP => {
+         cL: function(Qe, je) {
+           je._visibilityCombinator = new ae.c((Qe => {
```

#### 2599. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22842` → after: `L22649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22649) · [Before (L22842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22842)

```diff
-           })), RP.hideNametagSub = AP.m.subscribe("appManagerUpdated|areNametagsHidden", (PP => {
+           })), je.hideNametagSub = le.i.subscribe("appManagerUpdated|areNametagsHidden", (ee => {
```

#### 2600. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22844` → after: `L22651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22651) · [Before (L22844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22844)

```diff
-           })), RP._visibilityCombinator.setBooleanType("multilineTextBoxEnabled", !vP.e.get("areNametagsHidden")), nP(RP), RP.textBoxSub = AP.m.subscribe(`otherEntitySettingsClientifiedEId|${JP}|multilineTextBox`, (PP => {
+           })), je._visibilityCombinator.setBooleanType("multilineTextBoxEnabled", !Ae.d.get("areNametagsHidden")), ve(je), je.textBoxSub = le.i.subscribe(`otherEntitySettingsClientifiedEId|${Qe}|multilineTextBox`, (ee => {
```

#### 2601. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22847` → after: `L22654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22654) · [Before (L22847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22847)

```diff
-           RP.unsubscribeKeyPromptChanges = (0, fP.s)((() => {
+           je.unsubscribeKeyPromptChanges = (0, Me.p)((() => {
```

#### 2602. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22849-L22850` → after: `L22656-L22657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22656-L22657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22656-L22657) · [Before (L22849-L22850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22849-L22850)

```diff
-             null !== (PP = RP.textBox) && void 0 !== PP && null !== (JP = PP.content) && void 0 !== JP && JP.some(SP.Gb) && LP(RP, !0)
-           })), PP.gM in PP.bp && JP in PP.bp[PP.gM] && "multilineTextBox" in PP.bp[PP.gM][JP] && (RP.textBox = PP.bp[PP.gM][JP].multilineTextBox), LP(RP)
+             null !== (ee = je.textBox) && void 0 !== ee && null !== (Qe = ee.content) && void 0 !== Qe && Qe.some(Re.zb) && me(je, !0)
+           })), ee.TE in ee.DN && Qe in ee.DN[ee.TE] && "multilineTextBox" in ee.DN[ee.TE][Qe] && (je.textBox = ee.DN[ee.TE][Qe].multilineTextBox), me(je)
```

#### 2603. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22856` → after: `L22663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22663) · [Before (L22856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22856)

```diff
-             RP && ((0, lP.E)(RP, (0, gP.o)(null === (AP = fP.textBox) || void 0 === AP ? void 0 : AP.visibleThroughWalls, PP.HZ.canSeeNametagsThroughWalls)), nP(fP), null !== fP.timeSinceAnimationStart && fP.textBox && (fP.timeSinceAnimationStart += JP, fP.toDrawCharCount = Math. … [truncated]
+             je && ((0, Ye.z)(je, (0, Ke.t)(null === (le = Me.textBox) || void 0 === le ? void 0 : le.visibleThroughWalls, ee.pG.canSeeNametagsThroughWalls)), ve(Me), null !== Me.timeSinceAnimationStart && Me.textBox && (Me.timeSinceAnimationStart += Qe, Me.toDrawCharCount = Math. … [truncated]
```

#### 2604. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22859` → after: `L22666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22666) · [Before (L22859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22859)

```diff
-         ZY: function(JP, RP) {
+         sL: function(Qe, je) {
```

#### 2605. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22865-L22867` → after: `L22672-L22674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22672-L22674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22672-L22674) · [Before (L22865-L22867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22865-L22867)

```diff
-               const RP = (0, lP.E)(JP, (0, gP.o)(null === (AP = fP.textBox) || void 0 === AP ? void 0 : AP.visibleThroughWalls, PP.HZ.canSeeNametagsThroughWalls)),
-                 sP = (0, gP.s)(PP, fP.rV, fP.planeEId, RP);
-               (0, gP.h)(PP, fP.planeEId), JP.rg.set(fP.sizeCache.width * lP.b.TEXT_PLANE_RATIO * sP, fP.sizeCache.height * lP.b.TEXT_PLANE_RATIO * sP, 1)
+               const je = (0, Ye.z)(Qe, (0, Ke.t)(null === (le = Me.textBox) || void 0 === le ? void 0 : le.visibleThroughWalls, ee.pG.canSeeNametagsThroughWalls)),
+                 ae = (0, Ke.v)(ee, Me.oV, Me.planeEId, je);
+               (0, Ke.i)(ee, Me.planeEId), Qe.JK.set(Me.sizeCache.width * Ye.c.TEXT_PLANE_RATIO * ae, Me.sizeCache.height * Ye.c.TEXT_PLANE_RATIO * ae, 1)
```

#### 2606. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22871` → after: `L22678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22678) · [Before (L22871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22871)

```diff
-         WK: function(JP, RP) {
+         YH: function(Qe, je) {
```

#### 2607. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22873` → after: `L22680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22680) · [Before (L22873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22873)

```diff
-           PP.pY.deleteEntity(RP.planeEId), AP.m.unsubscribe(RP.textBoxSub), AP.m.unsubscribe(RP.hideNametagSub), null === (fP = RP.unsubscribeKeyPromptChanges) || void 0 === fP || fP.call(RP)
+           ee.qL.deleteEntity(je.planeEId), le.i.unsubscribe(je.textBoxSub), le.i.unsubscribe(je.hideNametagSub), null === (Me = je.unsubscribeKeyPromptChanges) || void 0 === Me || Me.call(je)
```

#### 2608. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22878` → after: `L22685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22685) · [Before (L22878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22878)

```diff
-   42923: (PP, JP, RP) => {
+   42872: (ee, Qe, je) => {
```

#### 2609. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22882` → after: `L22689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22689) · [Before (L22882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22882)

```diff
-     var AP = RP(467),
+     var le = je(458),
```

#### 2610. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22884-L22913` → after: `L22691-L22720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22691-L22720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22691-L22720) · [Before (L22884-L22913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22884-L22913)

```diff
-       sP = RP(41148),
-       SP = RP(42293),
-       GP = RP(41229),
-       lP = RP(42908),
-       wP = RP(42327),
-       IP = RP(23),
-       gP = RP(11175),
-       jP = RP(445),
-       vP = RP(752),
-       yP = RP(42932),
-       zP = RP(3016),
-       pP = RP(115),
-       xP = RP(40022),
-       LP = RP(42399),
-       HP = RP(40080),
-       ZP = RP(40554),
- ... (14 more removed lines; see GitHub link above)
+       ae = je(41113),
+       Re = je(42235),
+       ne = je(41183),
+       Ye = je(42859),
+       re = je(42264),
+       oe = je(28),
+       Ke = je(11167),
+       ie = je(439),
+       Ae = je(706),
+       we = je(42886),
+       fe = je(2981),
+       Ne = je(117),
+       Pe = je(39995),
+       me = je(42347),
+       pe = je(40057),
+       ce = je(40508),
+ ... (14 more added lines; see GitHub link above)
```

#### 2611. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22930` → after: `L22737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22737) · [Before (L22930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22930)

```diff
-         return Number.isFinite(RP) && RP > 0 ? RP : JP
+         return Number.isFinite(je) && je > 0 ? je : Qe
```

#### 2612. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22944` → after: `L22751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22751) · [Before (L22944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22944)

```diff
-         const AP = null !== (RP = PP.applyTo) && void 0 !== RP ? RP : "both";
+         const le = null !== (je = ee.applyTo) && void 0 !== je ? je : "both";
```

#### 2613. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22950` → after: `L22757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22757) · [Before (L22950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22950)

```diff
-         return "glow" === PP.style ? 3 * JP : Math.ceil(JP / 2) + 1
+         return "glow" === ee.style ? 3 * Qe : Math.ceil(Qe / 2) + 1
```

#### 2614. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22964` → after: `L22771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22771) · [Before (L22964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22964)

```diff
-         return Math.round(fP().qS(PP.pY.YH(PP.gM), PP.pY.YH(JP)))
+         return Math.round(Me().gR(ee.qL.nG(ee.TE), ee.qL.nG(Qe)))
```

#### 2615. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22968-L22969` → after: `L22775-L22776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22775-L22776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22775-L22776) · [Before (L22968-L22969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22968-L22969)

```diff
-         const JP = MP(PP.rV),
-           RP = (0, ZP.c)(JP, PP._lastUpdateDist, PP._lastUpdateTime);
+         const Qe = Xe(ee.oV),
+           je = (0, ce.b)(Qe, ee._lastUpdateDist, ee._lastUpdateTime);
```

#### 2616. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22974-L22975` → after: `L22781-L22782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22781-L22782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22781-L22782) · [Before (L22974-L22975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22974-L22975)

```diff
-         const RP = (0, zP.d)();
-         return JP === PP.gM || "Player" !== RP.getLifeformType(JP) ? null : (0, TP.h)(RP.getRawEntityName(JP), aP.b.shown)
+         const je = (0, fe.e)();
+         return Qe === ee.TE || "Player" !== je.getLifeformType(Qe) ? null : (0, he.g)(je.getRawEntityName(Qe), Fe.e.shown)
```

#### 2617. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22981-L22983` → after: `L22788-L22790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22788-L22790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22788-L22790) · [Before (L22981-L22983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22981-L22983)

```diff
-         const RP = (0, nP.f)(PP.content, (0, nP.C)()),
-           fP = (0, nP.f)(PP.subtitle, (0, nP.C)()),
-           sP = (0, nP.h)(JP),
+         const je = (0, ve.e)(ee.content, (0, ve.v)()),
+           Me = (0, ve.e)(ee.subtitle, (0, ve.v)()),
+           ae = (0, ve.f)(Qe),
```

#### 2618. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22986` → after: `L22793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22793) · [Before (L22986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22986)

```diff
-           lP = Math.max(nP.b.VERTICAL_PADDING, function(PP) {
+           Ye = Math.max(ve.c.VERTICAL_PADDING, function(ee) {
```

#### 2619. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22988` → after: `L22795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22795) · [Before (L22988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22988)

```diff
-             return "never" === (null !== (JP = null === (RP = PP.healthbar) || void 0 === RP ? void 0 : RP.display) && void 0 !== JP ? JP : "onDamage") ? 0 : AP(PP) + QP(PP)
+             return "never" === (null !== (Qe = null === (je = ee.healthbar) || void 0 === je ? void 0 : je.display) && void 0 !== Qe ? Qe : "onDamage") ? 0 : le(ee) + ke(ee)
```

#### 2620. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22993` → after: `L22800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22800) · [Before (L22993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22993)

```diff
-           return JP ? BP(JP) + nP.b.HORIZONTAL_PADDING / 2 : 0
+           return Qe ? de(Qe) + ve.c.HORIZONTAL_PADDING / 2 : 0
```

#### 2621. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22996` → after: `L22803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22803) · [Before (L22996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L22996)

```diff
-           const PP = Math.max(RP.width, fP.width) + nP.b.HORIZONTAL_PADDING;
+           const ee = Math.max(je.width, Me.width) + ve.c.HORIZONTAL_PADDING;
```

#### 2622. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23018` → after: `L22825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22825) · [Before (L23018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23018)

```diff
-               gP = WP.c.getTexture(GP, mP.k.ICON).url,
+               Ke = Be.d.getTexture(ne, ze.k.ICON).url,
```

#### 2623. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23021` → after: `L22828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22828) · [Before (L23021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23021)

```diff
-               RP.nameTagId === IP && (wP.imageSmoothingEnabled = !1, wP.drawImage(jP, AP, sP, 64, 64), (0, YP.k)(lP))
+               je.nameTagId === oe && (re.imageSmoothingEnabled = !1, re.drawImage(ie, le, ae, 64, 64), (0, ge.o)(Ye))
```

#### 2624. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23032-L23033` → after: `L22839-L22840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22839-L22840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22839-L22840) · [Before (L23032-L23033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23032-L23033)

```diff
-         const pP = (GP.width.full - GP.width.content) / 2 + nP.b.HORIZONTAL_PADDING / 2;
-         if ((0, nP.r)(PP.content, pP, zP, GP.height.content, lP, gP), PP.subtitle) {
+         const Ne = (ne.width.full - ne.width.content) / 2 + ve.c.HORIZONTAL_PADDING / 2;
+         if ((0, ve.n)(ee.content, Ne, fe, ne.height.content, Ye, Ke), ee.subtitle) {
```

#### 2625. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23035-L23036` → after: `L22842-L22843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22842-L22843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22842-L22843) · [Before (L23035-L23036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23035-L23036)

```diff
-           const JP = (GP.width.full - GP.width.subtitle) / 2 + nP.b.HORIZONTAL_PADDING / 2;
-           wP.fillStyle = PP.subtitleBackgroundColor, wP.fillRect(vP, zP, jP, GP.height.subtitle), (0, nP.r)(PP.subtitle, JP, zP, GP.height.subtitle, lP, gP)
+           const Qe = (ne.width.full - ne.width.subtitle) / 2 + ve.c.HORIZONTAL_PADDING / 2;
+           re.fillStyle = ee.subtitleBackgroundColor, re.fillRect(Ae, fe, ie, ne.height.subtitle), (0, ve.n)(ee.subtitle, Qe, fe, ne.height.subtitle, Ye, Ke)
```

#### 2626. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23053` → after: `L22860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22860) · [Before (L23053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23053)

```diff
-             const sP = [...fP && fP.length > 0 ? fP : JP].sort(((PP, JP) => PP.healthFraction - JP.healthFraction)),
+             const ae = [...Me && Me.length > 0 ? Me : Qe].sort(((ee, Qe) => ee.healthFraction - Qe.healthFraction)),
```

#### 2627. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23055` → after: `L22862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22862) · [Before (L23055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23055)

```diff
-             return (null !== SP && void 0 !== SP ? SP : sP[sP.length - 1]).colour
+             return (null !== Re && void 0 !== Re ? Re : ae[ae.length - 1]).colour
```

#### 2628. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23111` → after: `L22918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22918) · [Before (L23111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23111)

```diff
-         }(0, YP.k)(lP)
+         }(0, ge.o)(Ye)
```

#### 2629. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23115` → after: `L22922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22922) · [Before (L23115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23115)

```diff
-         null !== JP.planeEId && (PP.pY.deleteEntity(JP.planeEId), JP.planeEId = null, JP._planeMesh = null, JP._planeTexture = null, JP._lightState = null, JP._scaleX = NaN, JP._scaleY = NaN, JP._offsetY = NaN)
+         null !== Qe.planeEId && (ee.qL.deleteEntity(Qe.planeEId), Qe.planeEId = null, Qe._planeMesh = null, Qe._planeTexture = null, Qe._lightState = null, Qe._scaleX = NaN, Qe._scaleY = NaN, Qe._offsetY = NaN)
```

#### 2630. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23125-L23126` → after: `L22932-L22933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22932-L22933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22932-L22933) · [Before (L23125-L23126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23125-L23126)

```diff
-           } = (0, nP.l)(PP, JP.rV, `${JP.rV}NameTag`, 1, 1, !0);
-           JP.planeEId = RP, JP._planeMesh = AP, JP._planeTexture = sP, JP._lightState = SP, PP.pY.qsP(RP).CsP = (RP, AP) => {
+           } = (0, ve.g)(ee, Qe.oV, `${Qe.oV}NameTag`, 1, 1, !0);
+           Qe.planeEId = je, Qe._planeMesh = le, Qe._planeTexture = ae, Qe._lightState = Re, ee.qL.Bae(je).Jae = (je, le) => {
```

#### 2631. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23129` → after: `L22936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22936) · [Before (L23129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23129)

```diff
-               const wP = null !== (RP = null === (AP = PP.bp[PP.gM][JP.rV]) || void 0 === AP ? void 0 : AP.meshScaling) && void 0 !== RP ? RP : {},
+               const re = null !== (je = null === (le = ee.DN[ee.TE][Qe.oV]) || void 0 === le ? void 0 : le.meshScaling) && void 0 !== je ? je : {},
```

#### 2632. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23132-L23135` → after: `L22939-L22942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22939-L22942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22939-L22942) · [Before (L23132-L23135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23132-L23135)

```diff
-                 jP = yJ(JP.rV),
-                 vP = (0, zP.d)().GJP(JP.rV);
-               let yP = (null !== (sP = JP.nameYOffset) && void 0 !== sP ? sP : NP.e) * vP;
-               const pP = PP.pY.JsP(JP.rV);
+                 ie = wQ(Qe.oV),
+                 Ae = (0, fe.e)().iQe(Qe.oV);
+               let we = (null !== (ae = Qe.nameYOffset) && void 0 !== ae ? ae : Je.e) * Ae;
+               const Ne = ee.qL.dMe(Qe.oV);
```

#### 2633. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23137` → after: `L22944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22944) · [Before (L23137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23137)

```diff
-                 const PP = (0, zP.d)().getLifeformType(JP.rV);
+                 const ee = (0, fe.e)().getLifeformType(Qe.oV);
```

#### 2634. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23139` → after: `L22946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22946) · [Before (L23139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23139)

```diff
-                 if (null !== PP) yP += (null !== (xP = null === (HP = (0, LP.g)(PP).poseNameRise) || void 0 === HP ? void 0 : HP[pP.pose]) && void 0 !== xP ? xP : 0) * vP
+                 if (null !== ee) we += (null !== (Pe = null === (pe = (0, me.h)(ee).poseNameRise) || void 0 === pe ? void 0 : pe[Ne.pose]) && void 0 !== Pe ? Pe : 0) * Ae
```

#### 2635. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23141-L23142` → after: `L22948-L22949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22948-L22949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22948-L22949) · [Before (L23141-L23142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23141-L23142)

```diff
-               if (yP += null !== (SP = null === pP || void 0 === pP || null === (GP = pP.meshOffset) || void 0 === GP ? void 0 : GP[1]) && void 0 !== SP ? SP : 0, jP) {
-                 const RP = .23 * (fP().qS(PP.pY.YH(PP.gM), PP.pY.YH(JP.rV)) - lP.c) / lP.c;
+               if (we += null !== (Re = null === Ne || void 0 === Ne || null === (ne = Ne.meshOffset) || void 0 === ne ? void 0 : ne[1]) && void 0 !== Re ? Re : 0, ie) {
+                 const je = .23 * (Me().gR(ee.qL.nG(ee.TE), ee.qL.nG(Qe.oV)) - Ye.e) / Ye.e;
```

#### 2636. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23151-L23154` → after: `L22958-L22961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22958-L22961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22958-L22961) · [Before (L23151-L23154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23151-L23154)

```diff
-         (0, sP.B)(AP, SP.width, SP.height), AJ(JP, nP.b.TEXT_PLANE_RATIO * SP.width, nP.b.TEXT_PLANE_RATIO * SP.height), JP._layoutHeight = nP.b.TEXT_PLANE_RATIO * SP.height;
-         const GP = (0, nP.f)(RP.content, (0, nP.C)()),
-           wP = (0, nP.f)(RP.subtitle, (0, nP.C)()),
-           IP = (0, nP.h)(JP.effects);
+         (0, ae.B)(le, Re.width, Re.height), lQ(Qe, ve.c.TEXT_PLANE_RATIO * Re.width, ve.c.TEXT_PLANE_RATIO * Re.height), Qe._layoutHeight = ve.c.TEXT_PLANE_RATIO * Re.height;
+         const ne = (0, ve.e)(je.content, (0, ve.v)()),
+           re = (0, ve.e)(je.subtitle, (0, ve.v)()),
+           oe = (0, ve.f)(Qe.effects);
```

#### 2637. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23158-L23159` → after: `L22965-L22966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22965-L22966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22965-L22966) · [Before (L23158-L23159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23158-L23159)

```diff
-             content: GP.width + nP.b.HORIZONTAL_PADDING,
-             subtitle: wP.width + nP.b.HORIZONTAL_PADDING,
+             content: ne.width + ve.c.HORIZONTAL_PADDING,
+             subtitle: re.width + ve.c.HORIZONTAL_PADDING,
```

#### 2638. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23174-L23175` → after: `L22981-L22982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22981-L22982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22981-L22982) · [Before (L23174-L23175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23174-L23175)

```diff
-         } = PP, fP = pJ(PP.rV, JP, nP.b.TEXT_PLANE_RATIO * AP.width.full), sP = fP * nP.b.TEXT_PLANE_RATIO * AP.height.full;
-         return AJ(PP, fP * nP.b.TEXT_PLANE_RATIO * AP.width.full * RP, sP * RP), sP
+         } = ee, Me = NQ(ee.oV, Qe, ve.c.TEXT_PLANE_RATIO * le.width.full), ae = Me * ve.c.TEXT_PLANE_RATIO * le.height.full;
+         return lQ(ee, Me * ve.c.TEXT_PLANE_RATIO * le.width.full * je, ae * je), ae
```

#### 2639. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23179` → after: `L22986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22986) · [Before (L23179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23179)

```diff
-         PP._scaleX === JP && PP._scaleY === RP || (PP._scaleX = JP, PP._scaleY = RP, PP._planeMesh.rg.set(JP, RP, 1))
+         ee._scaleX === Qe && ee._scaleY === je || (ee._scaleX = Qe, ee._scaleY = je, ee._planeMesh.JK.set(Qe, je, 1))
```

#### 2640. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23184` → after: `L22991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L22991) · [Before (L23184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23184)

```diff
-         return null !== (JP = PP.name) && void 0 !== JP ? JP : (0, zP.d)().getEntityName(PP.rV, !pP.featureFlags.canSeeRealPlayerNames)
+         return null !== (Qe = ee.name) && void 0 !== Qe ? Qe : (0, fe.e)().getEntityName(ee.oV, !Ne.featureFlags.canSeeRealPlayerNames)
```

#### 2641. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23198` → after: `L23005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23005) · [Before (L23198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23198)

```diff
-           (JP = JP ? JSON.parse(JSON.stringify(JP)) : {}).content ? JP.content = (0, nP.v)(JP.content, nP.b.DEFAULT_FONT_SIZE) : JP.content = [{
+           (Qe = Qe ? JSON.parse(JSON.stringify(Qe)) : {}).content ? Qe.content = (0, ve.o)(Qe.content, ve.c.DEFAULT_FONT_SIZE) : Qe.content = [{
```

#### 2642. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23201-L23202` → after: `L23008-L23009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23008-L23009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23008-L23009) · [Before (L23201-L23202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23201-L23202)

```diff
-           const SP = (0, zP.d)().getPlayerRanks(PP).map((PP => vP.f[PP])).filter((PP => PP.nameTag && PP.visible)),
-             GP = "Player" === (0, zP.d)().getLifeformType(PP) ? (0, hP.f)(JP.backgroundColor) : null;
+           const Re = (0, fe.e)().getPlayerRanks(ee).map((ee => Ae.h[ee])).filter((ee => ee.nameTag && ee.visible)),
+             ne = "Player" === (0, fe.e)().getLifeformType(ee) ? (0, Ge.h)(Qe.backgroundColor) : null;
```

#### 2643. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23206` → after: `L23013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23013) · [Before (L23206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23206)

```diff
-             for (const IP of JP.content)(0, nP.z)(IP) && (IP.style ? (0, jP.ic)(IP.style) || (IP.style.color = lP) : IP.style = {
+             for (const oe of Qe.content)(0, ve.u)(oe) && (oe.style ? (0, ie.ac)(oe.style) || (oe.style.color = Ye) : oe.style = {
```

#### 2644. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23210` → after: `L23017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23017) · [Before (L23210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23210)

```diff
-           if (null === wP ? bP.delete(PP) : (JP.content.push(DP.i[wP]), bP.set(PP, wP)), yJ(PP)) {
+           if (null === re ? Ve.delete(ee) : (Qe.content.push(Se.f[re]), Ve.set(ee, re)), wQ(ee)) {
```

#### 2645. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23213` → after: `L23020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23020) · [Before (L23213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23213)

```diff
-               str: ` ${RP}m`,
+               str: ` ${je}m`,
```

#### 2646. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23219-L23220` → after: `L23026-L23027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23026-L23027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23026-L23027) · [Before (L23219-L23220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23219-L23220)

```diff
-           return JP.subtitle && (JP.subtitle = (0, nP.v)(JP.subtitle, nP.b.DEFAULT_SUBTITLE_FONT_SIZE)), JP.backgroundColor = null !== (fP = JP.backgroundColor) && void 0 !== fP ? fP : "#22283b", JP.subtitleBackgroundColor = null !== (sP = JP.subtitleBackgroundColor) && void 0 != … [truncated]
-         }(JP.rV, JP.nameTagInfo, RP, JP.nameColour);
+           return Qe.subtitle && (Qe.subtitle = (0, ve.o)(Qe.subtitle, ve.c.DEFAULT_SUBTITLE_FONT_SIZE)), Qe.backgroundColor = null !== (Me = Qe.backgroundColor) && void 0 !== Me ? Me : "#22283b", Qe.subtitleBackgroundColor = null !== (ae = Qe.subtitleBackgroundColor) && void 0 != … [truncated]
+         }(Qe.oV, Qe.nameTagInfo, je, Qe.nameColour);
```

#### 2647. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23226-L23227` → after: `L23033-L23034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23033-L23034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23033-L23034) · [Before (L23226-L23227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23226-L23227)

```diff
-               const fP = null !== (RP = null === (AP = JP.healthbar) || void 0 === AP ? void 0 : AP.display) && void 0 !== RP ? RP : "onDamage";
-               return "never" === fP ? null : "always" === fP ? null !== (sP = PP.Zs) && void 0 !== sP ? sP : 1 : PP.healthTimeout ? PP.Zs : null;
+               const Me = null !== (je = null === (le = Qe.healthbar) || void 0 === le ? void 0 : le.display) && void 0 !== je ? je : "onDamage";
+               return "never" === Me ? null : "always" === Me ? null !== (ae = ee.Pa) && void 0 !== ae ? ae : 1 : ee.healthTimeout ? ee.Pa : null;
```

#### 2648. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23231` → after: `L23038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23038) · [Before (L23231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23231)

```diff
-       }(0, TP.c)((() => {
+       }(0, he.b)((() => {
```

#### 2649. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23234` → after: `L23041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23041) · [Before (L23234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23234)

```diff
-           tP(JP.rV) !== (null !== (PP = bP.get(JP.rV)) && void 0 !== PP ? PP : null) && lJ(JP)
+           Ee(Qe.oV) !== (null !== (ee = Ve.get(Qe.oV)) && void 0 !== ee ? ee : null) && YQ(Qe)
```

#### 2650. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23236` → after: `L23043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23043) · [Before (L23236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23236)

```diff
-       })), (0, hP.h)((() => {
+       })), (0, Ge.j)((() => {
```

#### 2651. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23238` → after: `L23045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23045) · [Before (L23238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23238)

```diff
-       })), (0, iP.g)(PP.og.YM(), (() => {
+       })), (0, te.e)(ee.CK.yE(), (() => {
```

#### 2652. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23252` → after: `L23059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23059) · [Before (L23252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23252)

```diff
-         const AP = (0, zP.d)().getLifeformType(JP);
+         const le = (0, fe.e)().getLifeformType(Qe);
```

#### 2653. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23254` → after: `L23061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23061) · [Before (L23254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23254)

```diff
-         return !!(null === (RP = PP.pY.qsP(JP)) || void 0 === RP ? void 0 : RP.Hy)
+         return !!(null === (je = ee.qL.Bae(Qe)) || void 0 === je ? void 0 : je.Jw)
```

#### 2654. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23262` → after: `L23069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23069) · [Before (L23262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23262)

```diff
-             PP.Fz("Error updating a nametag", JP)
+             ee.xf("Error updating a nametag", Qe)
```

#### 2655. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23274` → after: `L23081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23081) · [Before (L23274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23274)

```diff
-         return null !== (RP = PP.gM !== JP && (null === (AP = PP.bp[PP.gM][JP]) || void 0 === AP ? void 0 : AP.hasPriorityNametag)) && void 0 !== RP && RP
+         return null !== (je = ee.TE !== Qe && (null === (le = ee.DN[ee.TE][Qe]) || void 0 === le ? void 0 : le.hasPriorityNametag)) && void 0 !== je && je
```

#### 2656. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23285` → after: `L23092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23092) · [Before (L23285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23285)

```diff
-         if (fP === sP && !WP.c.getTexture(sP, mP.k.ICON).notFound) {
+         if (Me === ae && !Be.d.getTexture(ae, ze.k.ICON).notFound) {
```

#### 2657. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23290` → after: `L23097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23097) · [Before (L23290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23290)

```diff
-             !SP || null !== (GP = (0, zP.d)().client) && void 0 !== GP && GP.isReplayMode() || (JP = setTimeout((() => {
+             !Re || null !== (ne = (0, fe.e)().client) && void 0 !== ne && ne.isReplayMode() || (Qe = setTimeout((() => {
```

#### 2658. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23303-L23304` → after: `L23110-L23111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23110-L23111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23110-L23111) · [Before (L23303-L23304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23303-L23304)

```diff
-         yJ(JP) && RP > lP.c && (fP = lP.c);
-         const sP = PP.og.engine,
+         wQ(Qe) && je > Ye.e && (Me = Ye.e);
+         const ae = ee.CK.engine,
```

#### 2659. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23307` → after: `L23114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23114) · [Before (L23307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23307)

```diff
-           wP = (0, NP.h)(fP) * (0, yP.i)(SP, GP);
+           re = (0, Je.i)(Me) * (0, we.g)(Re, ne);
```

#### 2660. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23309-L23310` → after: `L23116-L23117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23116-L23117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23116-L23117) · [Before (L23309-L23310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23309-L23310)

```diff
-         const IP = Math.tan(PP.og.iJP().fov / 2);
-         return (0, yP.e)(wP, AP, fP, IP, SP, GP)
+         const oe = Math.tan(ee.CK.zQe().fov / 2);
+         return (0, we.c)(re, le, Me, oe, Re, ne)
```

#### 2661. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23316-L23319` → after: `L23123-L23126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23123-L23126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23123-L23126) · [Before (L23316-L23319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23316-L23319)

```diff
-         const AP = PP.pY.JsP(JP.rV),
-           sP = yJ(JP.rV),
-           IP = (0, nP.E)(JP._planeMesh, PP.HZ.canSeeNametagsThroughWalls, null === AP || void 0 === AP ? void 0 : AP.crouching, sP),
-           gP = PP.pY.FPP(JP.planeEId).sJP,
+         const le = ee.qL.dMe(Qe.oV),
+           ae = wQ(Qe.oV),
+           oe = (0, ve.z)(Qe._planeMesh, ee.pG.canSeeNametagsThroughWalls, null === le || void 0 === le ? void 0 : le.crouching, ae),
+           Ke = ee.qL.Iee(Qe.planeEId).oQe,
```

#### 2662. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23321-L23324` → after: `L23128-L23131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23128-L23131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23128-L23131) · [Before (L23321-L23324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23321-L23324)

```diff
-           vP = fP().qS(gP, jP),
-           yP = PP.pY.tfP(JP.planeEId).offset,
-           zP = RP ? (0, lP.s)(PP, JP.rV, JP.planeEId, IP) : 1;
-         if (sP && IP && vP > lP.c) {
+           Ae = Me().gR(Ke, ie),
+           we = ee.qL.WMe(Qe.planeEId).offset,
+           fe = je ? (0, Ye.v)(ee, Qe.oV, Qe.planeEId, oe) : 1;
+         if (ae && oe && Ae > Ye.e) {
```

#### 2663. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23327` → after: `L23134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23134) · [Before (L23327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23327)

```diff
-           const JP = fP().scale(PP, PP, lP.c),
+           const Qe = Me().scale(ee, ee, Ye.e),
```

#### 2664. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23331-L23332` → after: `L23138-L23139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23138-L23139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23138-L23139) · [Before (L23331-L23332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23331-L23332)

```diff
-         RP && (0, lP.h)(PP, JP.planeEId);
-         const pP = (0, lP.l)(vP, sP, IP) * zP,
+         je && (0, Ye.i)(ee, Qe.planeEId);
+         const Ne = (0, Ye.q)(Ae, ae, oe) * fe,
```

#### 2665. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23334` → after: `L23141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23141) · [Before (L23334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23334)

```diff
-         if (JP._layoutHeight = xP, PP.og.bz && JP._planeMesh.isEnabled() && JP._planeMesh.isVisible) {
+         if (Qe._layoutHeight = Pe, ee.CK.RN && Qe._planeMesh.isEnabled() && Qe._planeMesh.isVisible) {
```

#### 2666. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23336` → after: `L23143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23143) · [Before (L23336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23336)

```diff
-           const RP = (0, SP.e)(PP, JP.rV),
+           const je = (0, Re.e)(ee, Qe.oV),
```

#### 2667. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23340-L23341` → after: `L23147-L23148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23147-L23148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23147-L23148) · [Before (L23340-L23341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23340-L23341)

```diff
-           const lP = OP.b.clamp(AP / fP, 0, 1),
-             IP = OP.b.lerp(null !== (HP = sP) && void 0 !== HP ? HP : IJ, gJ, lP);
+           const Ye = Le.c.clamp(le / Me, 0, 1),
+             oe = Le.c.lerp(null !== (pe = ae) && void 0 !== pe ? pe : oQ, KQ, Ye);
```

#### 2668. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23343-L23344` → after: `L23150-L23151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23150-L23151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23150-L23151) · [Before (L23343-L23344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23343-L23344)

```diff
-           const gP = (0, wP.applyHeldLightTint)(PP, JP.rV, RP, dP);
-           dP[0] = Math.max(gP[0], sP), dP[1] = Math.max(gP[1], sP), dP[2] = Math.max(gP[2], sP), dP[3] = Math.max(gP[3], sP), (0, GP.i)(JP._lightState, dP)
+           const Ke = (0, re.applyHeldLightTint)(ee, Qe.oV, je, se);
+           se[0] = Math.max(Ke[0], ae), se[1] = Math.max(Ke[1], ae), se[2] = Math.max(Ke[2], ae), se[3] = Math.max(Ke[3], ae), (0, ne.n)(Qe._lightState, se)
```

#### 2669. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23358` → after: `L23165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23165) · [Before (L23358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23358)

```diff
-           Zs: null,
+           Pa: null,
```

#### 2670. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23390-L23391` → after: `L23197-L23198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23197-L23198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23197-L23198) · [Before (L23390-L23391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23390-L23391)

```diff
-         RY: function(JP, RP) {
-           RP.effects = {}, VP.add(RP), RP._lightId = `nt_${JP}`, RP._visibilityCombinator = new HP.e((JP => {
+         cL: function(Qe, je) {
+           je.effects = {}, ue.add(je), je._lightId = `nt_${Qe}`, je._visibilityCombinator = new pe.c((Qe => {
```

#### 2671. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23393` → after: `L23200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23200) · [Before (L23393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23393)

```diff
-             const AP = PP.pY.DsP(RP.rV);
+             const le = ee.qL.iae(je.oV);
```

#### 2672. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23395` → after: `L23202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23202) · [Before (L23395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23395)

```diff
-           })), RP.entityMeshScalingSub = IP.m.subscribe(`otherEntitySettingsClientifiedEId|${JP}|meshScaling`, (PP => {
+           })), je.entityMeshScalingSub = oe.i.subscribe(`otherEntitySettingsClientifiedEId|${Qe}|meshScaling`, (ee => {
```

#### 2673. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23397` → after: `L23204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23204) · [Before (L23397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23397)

```diff
-           })), RP.nameTagInfoSub = IP.m.subscribe(`otherEntitySettingsClientifiedEId|${JP}|nameTagInfo`, (PP => {
+           })), je.nameTagInfoSub = oe.i.subscribe(`otherEntitySettingsClientifiedEId|${Qe}|nameTagInfo`, (ee => {
```

#### 2674. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23399` → after: `L23206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23206) · [Before (L23399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23399)

```diff
-           })), RP.priorityNametagSub = IP.m.subscribe(`otherEntitySettingsClientifiedEId|${JP}|hasPriorityNametag`, (PP => {
+           })), je.priorityNametagSub = oe.i.subscribe(`otherEntitySettingsClientifiedEId|${Qe}|hasPriorityNametag`, (ee => {
```

#### 2675. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23401` → after: `L23208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23208) · [Before (L23401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23401)

```diff
-           })), RP.rankUpdateSub = IP.m.subscribe(`otherEntitySettingsClientifiedEId|${JP}|ranks`, (PP => {
+           })), je.rankUpdateSub = oe.i.subscribe(`otherEntitySettingsClientifiedEId|${Qe}|ranks`, (ee => {
```

#### 2676. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23403` → after: `L23210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23210) · [Before (L23403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23403)

```diff
-           })), RP.hideNameSub = IP.m.subscribe(`otherEntitySettingsClientifiedEId|${JP}|hideNameSeed`, (PP => {
+           })), je.hideNameSub = oe.i.subscribe(`otherEntitySettingsClientifiedEId|${Qe}|hideNameSeed`, (ee => {
```

#### 2677. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23405` → after: `L23212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23212) · [Before (L23405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23405)

```diff
-           })), RP.nameChangedSub = IP.m.subscribe(`entityNameChanged|${JP}`, (() => {
+           })), je.nameChangedSub = oe.i.subscribe(`entityNameChanged|${Qe}`, (() => {
```

#### 2678. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23407` → after: `L23214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23214) · [Before (L23407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23407)

```diff
-           })), RP.nameColourSub = IP.m.subscribe(`otherEntitySettingsClientifiedEId|${JP}|nameColour`, (PP => {
+           })), je.nameColourSub = oe.i.subscribe(`otherEntitySettingsClientifiedEId|${Qe}|nameColour`, (ee => {
```

#### 2679. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23409` → after: `L23216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23216) · [Before (L23409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23409)

```diff
-           })), RP.effectInfoSub = IP.m.subscribe("EffectUpdate", (PP => {
+           })), je.effectInfoSub = oe.i.subscribe("EffectUpdate", (ee => {
```

#### 2680. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23411-L23412` → after: `L23218-L23219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23218-L23219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23218-L23219) · [Before (L23411-L23412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23411-L23412)

```diff
-             (null === (AP = PP.showInNametag) || void 0 === AP || AP) && (0, xP.b)(PP.BJ) === JP && zJ(RP, PP)
-           })), RP.removeEffectSub = IP.m.subscribe("RemoveEffect", (PP => {
+             (null === (le = ee.showInNametag) || void 0 === le || le) && (0, Pe.c)(ee.DQ) === Qe && fQ(je, ee)
+           })), je.removeEffectSub = oe.i.subscribe("RemoveEffect", (ee => {
```

#### 2681. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23414-L23415` → after: `L23221-L23222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23221-L23222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23221-L23222) · [Before (L23414-L23415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23414-L23415)

```diff
-             (0, xP.b)(PP.BJ) === JP && (clearTimeout(null === (AP = RP.effects[PP.name]) || void 0 === AP ? void 0 : AP.timeout), delete RP.effects[PP.name], lJ(RP))
-           })), RP.leaveGameSub = IP.m.subscribe("leaveGame", (() => {
+             (0, Pe.c)(ee.DQ) === Qe && (clearTimeout(null === (le = je.effects[ee.name]) || void 0 === le ? void 0 : le.timeout), delete je.effects[ee.name], YQ(je))
+           })), je.leaveGameSub = oe.i.subscribe("leaveGame", (() => {
```

#### 2682. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23418` → after: `L23225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23225) · [Before (L23418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23418)

```diff
-           })), RP.lifeformHurtSub = IP.m.subscribe("lifeformHurt", (PP => {
+           })), je.lifeformHurtSub = oe.i.subscribe("lifeformHurt", (ee => {
```

#### 2683. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23421` → after: `L23228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23228) · [Before (L23421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23421)

```diff
-               Zs: fP
+               Pa: Me
```

#### 2684. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23423` → after: `L23230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23230) · [Before (L23423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23423)

```diff
-             (0, xP.b)(AP) === JP && (clearTimeout(RP.healthTimeout), RP.healthTimeout = setTimeout((() => {
+             (0, Pe.c)(le) === Qe && (clearTimeout(je.healthTimeout), je.healthTimeout = setTimeout((() => {
```

#### 2685. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23425-L23426` → after: `L23232-L23233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23232-L23233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23232-L23233) · [Before (L23425-L23426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23425-L23426)

```diff
-             }), 2e3), RP.Zs = fP, lJ(RP))
-           })), RP.lifeformHealthChangedSub = IP.m.subscribe("lifeformHealthChanged", (AP => {
+             }), 2e3), je.Pa = Me, YQ(je))
+           })), je.lifeformHealthChangedSub = oe.i.subscribe("lifeformHealthChanged", (le => {
```

#### 2686. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23429-L23430` → after: `L23236-L23237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23236-L23237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23236-L23237) · [Before (L23429-L23430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23429-L23430)

```diff
-               rR: sP,
-               XR: SP
+               yj: ae,
+               Ij: Re
```

#### 2687. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23432` → after: `L23239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23239) · [Before (L23432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23432)

```diff
-             if ((0, xP.b)(fP) !== JP || null === SP) return;
+             if ((0, Pe.c)(Me) !== Qe || null === Re) return;
```

#### 2688. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23435-L23436` → after: `L23242-L23243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23242-L23243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23242-L23243) · [Before (L23435-L23436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23435-L23436)

```diff
-             }), 2e3)), RP.Zs = SP, PP.bloxd.client.gameRecorder.recordLifeformHealth(fP, sP, SP), lJ(RP)
-           })), RP.hideNametagSub = IP.m.subscribe("appManagerUpdated|areNametagsHidden", (PP => {
+             }), 2e3)), je.Pa = Re, ee.bloxd.client.gameRecorder.recordLifeformHealth(Me, ae, Re), YQ(je)
+           })), je.hideNametagSub = oe.i.subscribe("appManagerUpdated|areNametagsHidden", (ee => {
```

#### 2689. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23439` → after: `L23246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23246) · [Before (L23439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23439)

```diff
-           RP.unsubscribeKeyPromptChanges = (0, gP.s)((() => {
+           je.unsubscribeKeyPromptChanges = (0, Ke.p)((() => {
```

#### 2690. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23441-L23444` → after: `L23248-L23251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23248-L23251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23248-L23251) · [Before (L23441-L23444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23441-L23444)

```diff
-             (null !== (PP = RP.nameTagInfo) && void 0 !== PP && null !== (JP = PP.content) && void 0 !== JP && JP.some(jP.Gb) || null !== (AP = RP.nameTagInfo) && void 0 !== AP && null !== (fP = AP.subtitle) && void 0 !== fP && fP.some(jP.Gb)) && lJ(RP)
-           })), RP._visibilityCombinator.setBooleanType("nametagEnabled", !rP.e.get("areNametagsHidden"));
-           const AP = (0, oP.d)(PP);
-           RP.Zs = AP.getHealthFrac(JP);
+             (null !== (ee = je.nameTagInfo) && void 0 !== ee && null !== (Qe = ee.content) && void 0 !== Qe && Qe.some(ie.zb) || null !== (le = je.nameTagInfo) && void 0 !== le && null !== (Me = le.subtitle) && void 0 !== Me && Me.some(ie.zb)) && YQ(je)
+           })), je._visibilityCombinator.setBooleanType("nametagEnabled", !Te.d.get("areNametagsHidden"));
+           const le = (0, qe.c)(ee);
+           je.Pa = le.getHealthFrac(Qe);
```

#### 2691. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23454` → after: `L23261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23261) · [Before (L23454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23454)

```diff
-           PP.gM in PP.bp && JP in PP.bp[PP.gM] && ("nameTagInfo" in PP.bp[PP.gM][JP] && (RP.nameTagInfo = PP.bp[PP.gM][JP].nameTagInfo), "nameColour" in PP.bp[PP.gM][JP] && (RP.nameColour = PP.bp[PP.gM][JP].nameColour)), lJ(RP)
+           ee.TE in ee.DN && Qe in ee.DN[ee.TE] && ("nameTagInfo" in ee.DN[ee.TE][Qe] && (je.nameTagInfo = ee.DN[ee.TE][Qe].nameTagInfo), "nameColour" in ee.DN[ee.TE][Qe] && (je.nameColour = ee.DN[ee.TE][Qe].nameColour)), YQ(je)
```

#### 2692. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23459` → after: `L23266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23266) · [Before (L23459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23459)

```diff
-             const PP = wJ(RP.rV);
+             const ee = rQ(je.oV);
```

#### 2693. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23465` → after: `L23272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23272) · [Before (L23465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23465)

```diff
-             yJ(RP.rV) && UP(RP) && lJ(RP)
+             wQ(je.oV) && xe(je) && YQ(je)
```

#### 2694. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23468` → after: `L23275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23275) · [Before (L23468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23468)

```diff
-         ZY: function(PP, JP) {
+         sL: function(ee, Qe) {
```

#### 2695. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23471` → after: `L23278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23278) · [Before (L23471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23471)

```diff
-         WK: function(PP, JP) {
+         YH: function(ee, Qe) {
```

#### 2696. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23473` → after: `L23280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23280) · [Before (L23473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23473)

```diff
-           PJ(JP), VP.delete(JP), bP.delete(JP.rV), IP.m.unsubscribe(JP.entityMeshScalingSub), IP.m.unsubscribe(JP.nameTagInfoSub), IP.m.unsubscribe(JP.priorityNametagSub), IP.m.unsubscribe(JP.rankUpdateSub), IP.m.unsubscribe(JP.hideNameSub), IP.m.unsubscribe(JP.nameChangedSub), I … [truncated]
+           eQ(Qe), ue.delete(Qe), Ve.delete(Qe.oV), oe.i.unsubscribe(Qe.entityMeshScalingSub), oe.i.unsubscribe(Qe.nameTagInfoSub), oe.i.unsubscribe(Qe.priorityNametagSub), oe.i.unsubscribe(Qe.rankUpdateSub), oe.i.unsubscribe(Qe.hideNameSub), oe.i.unsubscribe(Qe.nameChangedSub), o … [truncated]
```

#### 2697. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23485` → after: `L23292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23292) · [Before (L23485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23485)

```diff
-   42939: (PP, JP, RP) => {
+   42889: (ee, Qe, je) => {
```

#### 2698. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23489-L23492` → after: `L23296-L23299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23296-L23299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23296-L23299) · [Before (L23489-L23492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23489-L23492)

```diff
-     var AP = RP(41827),
-       fP = RP(41427),
-       sP = RP(41255),
-       SP = RP(467),
+     var le = je(41784),
+       Me = je(41369),
+       ae = je(41212),
+       Re = je(458),
```

#### 2699. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23494-L23496` → after: `L23301-L23303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23301-L23303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23301-L23303) · [Before (L23494-L23496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23494-L23496)

```diff
-       lP = RP(41545),
-       wP = RP(41117);
-     const IP = RP(42943).c,
+       Ye = je(41474),
+       re = je(41080);
+     const oe = je(42893).b,
```

#### 2700. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23501-L23502` → after: `L23308-L23309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23308-L23309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23308-L23309) · [Before (L23501-L23502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23501-L23502)

```diff
-       const JP = PP.og.YM(),
-         RP = (0, AP.o)(PP.og, "phBox", (0, fP.c)({
+       const Qe = ee.CK.yE(),
+         je = (0, le.q)(ee.CK, "phBox", (0, Me.d)({
```

#### 2701. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23507` → after: `L23314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23314) · [Before (L23507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23507)

```diff
-       RP.material = (0, wP.d)({
+       je.material = (0, re.c)({
```

#### 2702. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23509` → after: `L23316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23316) · [Before (L23509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23509)

```diff
-         Rp: JP,
+         KN: Qe,
```

#### 2703. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23517` → after: `L23324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23324) · [Before (L23517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23517)

```diff
-       }).mirror, RP.visibility = .5, RP.lD(!1);
+       }).mirror, je.visibility = .5, je.sG(!1);
```

#### 2704. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23527` → after: `L23334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23334) · [Before (L23527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23527)

```diff
-         RY: function(JP, AP) {
+         cL: function(Qe, le) {
```

#### 2705. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23529` → after: `L23336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23336) · [Before (L23529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23529)

```diff
-           AP.instance = RP.createInstance(`mesh overlay ${JP}`), PP.og.Gp(AP.instance, !1, null), AP.lastFlash = Date.now(), null === (fP = PP.pY.DsP(JP)) || void 0 === fP || fP.meshEnabledCombinator.forceUpdate()
+           le.instance = je.createInstance(`mesh overlay ${Qe}`), ee.CK.fN(le.instance, !1, null), le.lastFlash = Date.now(), null === (Me = ee.qL.iae(Qe)) || void 0 === Me || Me.meshEnabledCombinator.forceUpdate()
```

#### 2706. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23531` → after: `L23338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23338) · [Before (L23531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23531)

```diff
-         WK: function(PP, JP) {
+         YH: function(ee, Qe) {
```

#### 2707. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23534` → after: `L23341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23341) · [Before (L23534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23534)

```diff
-         ZY: function(JP, RP) {
+         sL: function(Qe, je) {
```

#### 2708. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23537-L23538` → after: `L23344-L23345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23344-L23345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23344-L23345) · [Before (L23537-L23538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23537-L23538)

```diff
-             const JP = (0, lP.getCaughtUpMeshRotation)(PP, SP.rV).renderRotation,
-               RP = PP.pY.FPP(SP.rV).sJP;
+             const Qe = (0, Ye.getCaughtUpMeshRotation)(ee, Re.oV).renderRotation,
+               je = ee.qL.Iee(Re.oV).oQe;
```

#### 2709. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23540` → after: `L23347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23347) · [Before (L23540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23540)

```diff
-             if (GP().set(yP, RP[0], RP[1] + IP.playerHitboxHeights.head / 2, RP[2] + .1), GP().zp(yP, yP, RP, JP[2]), GP().fp(yP, yP, RP, JP[0]), GP().gp(yP, yP, RP, JP[1]), (0, sP.t)(SP.instance, yP[0], yP[1], yP[2]), SP.instance.rotation.set(JP[0], JP[1], JP[2]), AP > SP.lastFl … [truncated]
+             if (ne().set(we, je[0], je[1] + oe.playerHitboxHeights.head / 2, je[2] + .1), ne().nf(we, we, je, Qe[2]), ne().ti(we, we, je, Qe[0]), ne().GA(we, we, je, Qe[1]), (0, ae.o)(Re.instance, we[0], we[1], we[2]), Re.instance.rotation.set(Qe[0], Qe[1], Qe[2]), le > Re.lastFl … [truncated]
```

#### 2710. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23547` → after: `L23354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23354) · [Before (L23547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23547)

```diff
-   42946: (PP, JP, RP) => {
+   42898: (ee, Qe, je) => {
```

#### 2711. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23551-L23552` → after: `L23358-L23359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23358-L23359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23358-L23359) · [Before (L23551-L23552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23551-L23552)

```diff
-     var AP = RP(1066),
-       fP = RP(41255);
+     var le = je(1033),
+       Me = je(41212);
```

#### 2712. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23563` → after: `L23370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23370) · [Before (L23563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23563)

```diff
-           xJ: null,
+           GQ: null,
```

#### 2713. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23567` → after: `L23374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23374) · [Before (L23567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23567)

```diff
-         RY: function(PP, JP) {
+         cL: function(ee, Qe) {
```

#### 2714. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23570` → after: `L23377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23377) · [Before (L23570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23570)

```diff
-         WK: function(PP, JP) {
+         YH: function(ee, Qe) {
```

#### 2715. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23573` → after: `L23380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23380) · [Before (L23573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23573)

```diff
-         ZY: function(JP, RP) {
+         sL: function(Qe, je) {
```

#### 2716. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23579` → after: `L23386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23386) · [Before (L23579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23579)

```diff
-             const JP = null === AP.xJ ? 0 : IP(PP, PP.pY.FPP(AP.rV).lSP, AP.xJ);
+             const Qe = null === le.GQ ? 0 : oe(ee, ee.qL.Iee(le.oV).Dae, le.GQ);
```

#### 2717. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23581` → after: `L23388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23388) · [Before (L23581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23581)

```diff
-               for (let RP = 0; RP < sP; RP++) AP.meshes.push(jP(PP, AP.rV));
+               for (let je = 0; je < ae; je++) le.meshes.push(ie(ee, le.oV));
```

#### 2718. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23584` → after: `L23391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23391) · [Before (L23584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23584)

```diff
-               fP && vP(PP, AP, RP, SP[RP], AP.xJ, GP[RP]), AP._shown[RP] !== fP && (AP._shown[RP] = fP, AP.meshes[RP].lD(fP))
+               Me && Ae(ee, le, je, Re[je], le.GQ, ne[je]), le._shown[je] !== Me && (le._shown[je] = Me, le.meshes[je].sG(Me))
```

#### 2719. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23597` → after: `L23404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23404) · [Before (L23597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23597)

```diff
-       const AP = PP.tj;
+       const le = ee.oA;
```

#### 2720. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23602` → after: `L23409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23409) · [Before (L23602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23602)

```diff
-         gP(sP, JP, AP, lP, wP) || PP.dg.yPP(lP, RP, wP) || (SP[fP] = lP, GP[fP] = wP, fP++)
+         Ke(ae, Qe, le, Ye, re) || ee.dK.Nee(Ye, je, re) || (Re[Me] = Ye, ne[Me] = re, Me++)
```

#### 2721. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23614-L23615` → after: `L23421-L23422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23421-L23422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23421-L23422) · [Before (L23614-L23615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23614-L23615)

```diff
-       const RP = PP.og.wSP.createInstance(`floatingMesh_${JP}_${(0,AP.d)()}`);
-       return PP.og.Gp(RP), RP.lD(!1), RP
+       const je = ee.CK.eRe.createInstance(`floatingMesh_${Qe}_${(0,le.g)()}`);
+       return ee.CK.fN(je), je.sG(!1), je
```

#### 2722. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23619` → after: `L23426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23426) · [Before (L23619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23619)

```diff
-       const GP = PP.tj,
+       const ne = ee.oA,
```

#### 2723. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23624` → after: `L23431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23431) · [Before (L23624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23624)

```diff
-       gP[3 * RP] === lP && gP[3 * RP + 1] === wP && gP[3 * RP + 2] === IP || (gP[3 * RP] = lP, gP[3 * RP + 1] = wP, gP[3 * RP + 2] = IP, (0, fP.t)(JP.meshes[RP], lP, wP, IP))
+       Ke[3 * je] === Ye && Ke[3 * je + 1] === re && Ke[3 * je + 2] === oe || (Ke[3 * je] = Ye, Ke[3 * je + 1] = re, Ke[3 * je + 2] = oe, (0, Me.o)(Qe.meshes[je], Ye, re, oe))
```

#### 2724. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23627` → after: `L23434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23434) · [Before (L23627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23627)

```diff
-   42954: (PP, JP, RP) => {
+   42905: (ee, Qe, je) => {
```

#### 2725. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23631-L23634` → after: `L23438-L23441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23438-L23441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23438-L23441) · [Before (L23631-L23634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23631-L23634)

```diff
-     var AP = RP(2437),
-       fP = RP(3007),
-       sP = RP(41521),
-       SP = RP(40548);
+     var le = je(2407),
+       Me = je(2960),
+       ae = je(41460),
+       Re = je(40503);
```

#### 2726. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23653-L23654` → after: `L23460-L23461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23460-L23461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23460-L23461) · [Before (L23653-L23654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23653-L23654)

```diff
-         RY: function(JP, RP) {
-           const SP = [AP.b.subscribe("forcedCameraDirection", (JP => {
+         cL: function(Qe, je) {
+           const Re = [le.e.subscribe("forcedCameraDirection", (Qe => {
```

#### 2727. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23656-L23657` → after: `L23463-L23464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23463-L23464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23463-L23464) · [Before (L23656-L23657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23656-L23657)

```diff
-               if (PP.HZ.forcedCameraDirectionTransitionMs <= 0 || null === JP) {
-                 if (null === JP) PP.camera.EPP = null, PP.camera.uPP = null;
+               if (ee.pG.forcedCameraDirectionTransitionMs <= 0 || null === Qe) {
+                 if (null === Qe) ee.camera.MQe = null, ee.camera.aQe = null;
```

#### 2728. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23660-L23661` → after: `L23467-L23468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23467-L23468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23467-L23468) · [Before (L23660-L23661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23660-L23661)

```diff
-                     yg: RP,
-                     NsP: AP
+                     PK: je,
+                     Gae: le
```

#### 2729. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23663` → after: `L23470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23470) · [Before (L23663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23663)

```diff
-                   PP.camera.EPP = AP, PP.camera.uPP = RP
+                   ee.camera.MQe = le, ee.camera.aQe = je
```

#### 2730. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23673-L23674` → after: `L23480-L23481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23480-L23481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23480-L23481) · [Before (L23673-L23674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23673-L23674)

```diff
-                 yg: fP,
-                 NsP: SP
+                 PK: Me,
+                 Gae: Re
```

#### 2731. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23681` → after: `L23488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23488) · [Before (L23681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23681)

```diff
-               RP.directionTransitionStart = GP, RP.directionTransitionEnd = GP + PP.HZ.forcedCameraDirectionTransitionMs, PP.camera.EPP = AP.pitch, PP.camera.uPP = AP.heading
+               je.directionTransitionStart = ne, je.directionTransitionEnd = ne + ee.pG.forcedCameraDirectionTransitionMs, ee.camera.MQe = le.pitch, ee.camera.aQe = le.heading
```

#### 2732. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23683` → after: `L23490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23490) · [Before (L23683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23683)

```diff
-           })), AP.b.subscribe("cameraRoll", (JP => {
+           })), le.e.subscribe("cameraRoll", (Qe => {
```

#### 2733. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23685-L23686` → after: `L23492-L23493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23492-L23493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23492-L23493) · [Before (L23685-L23686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23685-L23686)

```diff
-               if (PP.HZ.cameraRollTransitionMs <= 0) return PP.camera.ng = JP, RP.rollTransitionFrom = null, RP.rollTransitionTo = null, RP.rollTransitionStart = null, void(RP.rollTransitionEnd = null);
-               RP.rollTransitionFrom = PP.camera.ng, RP.rollTransitionTo = JP;
+               if (ee.pG.cameraRollTransitionMs <= 0) return ee.camera.GK = Qe, je.rollTransitionFrom = null, je.rollTransitionTo = null, je.rollTransitionStart = null, void(je.rollTransitionEnd = null);
+               je.rollTransitionFrom = ee.camera.GK, je.rollTransitionTo = Qe;
```

#### 2734. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23688` → after: `L23495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23495) · [Before (L23688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23688)

```diff
-               RP.rollTransitionStart = AP, RP.rollTransitionEnd = AP + PP.HZ.cameraRollTransitionMs
+               je.rollTransitionStart = le, je.rollTransitionEnd = le + ee.pG.cameraRollTransitionMs
```

#### 2735. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23690` → after: `L23497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23497) · [Before (L23690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23690)

```diff
-           })), AP.b.subscribe("forcedCameraDirectionTransitionMs", (PP => {
+           })), le.e.subscribe("forcedCameraDirectionTransitionMs", (ee => {
```

#### 2736. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23697` → after: `L23504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23504) · [Before (L23697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23697)

```diff
-           })), AP.b.subscribe("cameraRollTransitionMs", (PP => {
+           })), le.e.subscribe("cameraRollTransitionMs", (ee => {
```

#### 2737. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23704` → after: `L23511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23511) · [Before (L23704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23704)

```diff
-           })), AP.b.subscribe("cameraRotationOffset", (PP => {
+           })), le.e.subscribe("cameraRotationOffset", (ee => {
```

#### 2738. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23706` → after: `L23513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23513) · [Before (L23706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23706)

```diff
-           })), AP.b.subscribe("cameraPositionOffset", (PP => {
+           })), le.e.subscribe("cameraPositionOffset", (ee => {
```

#### 2739. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23719-L23720` → after: `L23526-L23527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23526-L23527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23526-L23527) · [Before (L23719-L23720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23719-L23720)

```diff
-           }, wP(PP.HZ.cameraRotationOffset), IP(PP.HZ.cameraPositionOffset), (0, fP.onGameReset)((() => {
-             PP.camera.EPP = null, PP.camera.uPP = null, PP.camera.ng = 0, wP(GP), IP(lP), RP.directionTransitionFrom = null, RP.directionTransitionTo = null, RP.directionTransitionStart = null, RP.directionTransitionEnd = null, RP.rollTransitionFrom = null, RP.rollTransitionTo =  … [truncated]
+           }, re(ee.pG.cameraRotationOffset), oe(ee.pG.cameraPositionOffset), (0, Me.onGameReset)((() => {
+             ee.camera.MQe = null, ee.camera.aQe = null, ee.camera.GK = 0, re(ne), oe(Ye), je.directionTransitionFrom = null, je.directionTransitionTo = null, je.directionTransitionStart = null, je.directionTransitionEnd = null, je.rollTransitionFrom = null, je.rollTransitionTo =  … [truncated]
```

#### 2740. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23723` → after: `L23530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23530) · [Before (L23723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23723)

```diff
-         WK: function(PP, JP) {
+         YH: function(ee, Qe) {
```

#### 2741. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23726` → after: `L23533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23533) · [Before (L23726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23726)

```diff
-         ZY: function(JP, RP) {
+         sL: function(Qe, je) {
```

#### 2742. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23734-L23735` → after: `L23541-L23542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23541-L23542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23541-L23542) · [Before (L23734-L23735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23734-L23735)

```diff
-               GP = (0, SP.m)(sP);
-             sP >= 1 ? (PP.camera.EPP = RP.pitch, PP.camera.uPP = IP(RP.heading), AP.directionTransitionFrom = null, AP.directionTransitionTo = null, AP.directionTransitionStart = null, AP.directionTransitionEnd = null) : (PP.camera.EPP = JP.pitch + (RP.pitch - JP.pitch) * GP, PP. … [truncated]
+               ne = (0, Re.v)(ae);
+             ae >= 1 ? (ee.camera.MQe = je.pitch, ee.camera.aQe = oe(je.heading), le.directionTransitionFrom = null, le.directionTransitionTo = null, le.directionTransitionStart = null, le.directionTransitionEnd = null) : (ee.camera.MQe = Qe.pitch + (je.pitch - Qe.pitch) * ne, ee. … [truncated]
```

#### 2743. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23739-L23740` → after: `L23546-L23547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23546-L23547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23546-L23547) · [Before (L23739-L23740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23739-L23740)

```diff
-               RP = (0, SP.m)(JP);
-             JP >= 1 ? (PP.camera.ng = AP.rollTransitionTo, AP.rollTransitionFrom = null, AP.rollTransitionTo = null, AP.rollTransitionStart = null, AP.rollTransitionEnd = null) : PP.camera.ng = AP.rollTransitionFrom + (AP.rollTransitionTo - AP.rollTransitionFrom) * RP
+               je = (0, Re.v)(Qe);
+             Qe >= 1 ? (ee.camera.GK = le.rollTransitionTo, le.rollTransitionFrom = null, le.rollTransitionTo = null, le.rollTransitionStart = null, le.rollTransitionEnd = null) : ee.camera.GK = le.rollTransitionFrom + (le.rollTransitionTo - le.rollTransitionFrom) * je
```

#### 2744. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23755` → after: `L23562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23562) · [Before (L23755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23755)

```diff
-       return fP > Math.PI ? fP -= RP : fP < -Math.PI && (fP += RP), PP + fP
+       return Me > Math.PI ? Me -= je : Me < -Math.PI && (Me += je), ee + Me
```

#### 2745. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23762` → after: `L23569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23569) · [Before (L23762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23762)

```diff
-       }(PP) ? PP : RP;
+       }(ee) ? ee : je;
```

#### 2746. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23766` → after: `L23573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23573) · [Before (L23766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23766)

```diff
-   42824: (PP, JP, RP) => {
+   42770: (ee, Qe, je) => {
```

#### 2747. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23772-L23773` → after: `L23579-L23580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23579-L23580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23579-L23580) · [Before (L23772-L23773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23772-L23773)

```diff
-     var AP = RP(40959),
-       fP = RP(42016);
+     var le = je(40899),
+       Me = je(41931);
```

#### 2748. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23776` → after: `L23583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23583) · [Before (L23776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23776)

```diff
-         this.WU = null, this.ISP = null, this.heldItemPositionParams = {}, this.maxWalkingAngleOverride = null, this._walkingAngleLastTick = 0, this._posePaused = !1, this.rV = void 0
+         this.uE = null, this.QRe = null, this.heldItemPositionParams = {}, this.maxWalkingAngleOverride = null, this._walkingAngleLastTick = 0, this._posePaused = !1, this.oV = void 0
```

#### 2749. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23785-L23786` → after: `L23592-L23593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23592-L23593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23592-L23593) · [Before (L23785-L23786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23785-L23786)

```diff
-         ZY: function(JP, RP) {
-           for (const fP of RP) fP.ISP.gSP && ((0, AP.pausesOutOfView)(PP, fP.rV, fP.WU) ? fP._posePaused = !0 : lP(PP, fP))
+         sL: function(Qe, je) {
+           for (const Me of je) Me.QRe.jRe && ((0, le.pausesOutOfView)(ee, Me.oV, Me.uE) ? Me._posePaused = !0 : Ye(ee, Me))
```

#### 2750. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23792` → after: `L23599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23599) · [Before (L23792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23792)

```diff
-       const RP = PP.pY.WsP(JP);
+       const je = ee.qL.mae(Qe);
```

#### 2751. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23798` → after: `L23605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23605) · [Before (L23798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23798)

```diff
-       const RP = JP.rV;
+       const je = Qe.oV;
```

#### 2752. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23802` → after: `L23609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23609) · [Before (L23802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23802)

```diff
-       } = PP.pY.getState(RP, "updateWalkingState");
+       } = ee.qL.getState(je, "updateWalkingState");
```

#### 2753. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23805` → after: `L23612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23612) · [Before (L23805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23805)

```diff
-       const sP = PP.pY.getState(RP, "animator");
+       const ae = ee.qL.getState(je, "animator");
```

#### 2754. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23809` → after: `L23616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23616) · [Before (L23809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23809)

```diff
-   42958: (PP, JP, RP) => {
+   42908: (ee, Qe, je) => {
```

#### 2755. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23813-L23817` → after: `L23620-L23624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23620-L23624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23620-L23624) · [Before (L23813-L23817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23813-L23817)

```diff
-     var AP = RP(40080),
-       fP = RP(23),
-       sP = RP(42089),
-       SP = RP(41059),
-       GP = RP(42046);
+     var le = je(40057),
+       Me = je(28),
+       ae = je(42022),
+       Re = je(41004),
+       ne = je(41970);
```

#### 2756. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23833` → after: `L23640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23640) · [Before (L23833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23833)

```diff
-         RY: function(JP, RP) {
+         cL: function(Qe, je) {
```

#### 2757. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23835-L23837` → after: `L23642-L23644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23642-L23644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23642-L23644) · [Before (L23835-L23837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23835-L23837)

```diff
-           RP.isAlive = (0, GP.b)("_isAlive", null === (wP = PP.bp[PP.gM]) || void 0 === wP || null === (IP = wP[RP.rV]) || void 0 === IP ? void 0 : IP._isAlive), RP._isAliveSub = fP.m.subscribe(`otherEntitySettingsClientifiedEId|${RP.rV}|_isAlive`, (PP => {
-             RP.isAlive = (0, GP.b)("_isAlive", PP), (0, sP.updateLocalPlayerHeldItem)()
-           })), RP.addedTime = Date.now(), RP._hasPriorityNametagSub = fP.m.subscribe(`otherEntitySettingsClientifiedEId|${RP.rV}|hasPriorityNametag`, (PP => {
+           je.isAlive = (0, ne.e)("_isAlive", null === (re = ee.DN[ee.TE]) || void 0 === re || null === (oe = re[je.oV]) || void 0 === oe ? void 0 : oe._isAlive), je._isAliveSub = Me.i.subscribe(`otherEntitySettingsClientifiedEId|${je.oV}|_isAlive`, (ee => {
+             je.isAlive = (0, ne.e)("_isAlive", ee), (0, ae.updateLocalPlayerHeldItem)()
+           })), je.addedTime = Date.now(), je._hasPriorityNametagSub = Me.i.subscribe(`otherEntitySettingsClientifiedEId|${je.oV}|hasPriorityNametag`, (ee => {
```

#### 2758. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23841` → after: `L23648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23648) · [Before (L23841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23841)

```diff
-             pY: gP
+             qL: Ke
```

#### 2759. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23843` → after: `L23650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23650) · [Before (L23843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23843)

```diff
-           RP.meshEnabledCombinator = new AP.e(((AP, sP) => {
+           je.meshEnabledCombinator = new le.c(((le, ae) => {
```

#### 2760. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23847` → after: `L23654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23654) · [Before (L23847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23847)

```diff
-               IP = gP.asP(JP),
+               oe = Ke.Nae(Qe),
```

#### 2761. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23853` → after: `L23660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23660) · [Before (L23853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23853)

```diff
-               if (null !== (yP = null === (zP = PP.bp[PP.gM][RP.rV]) || void 0 === zP ? void 0 : zP.hasPriorityNametag) && void 0 !== yP && yP)
+               if (null !== (we = null === (fe = ee.DN[ee.TE][je.oV]) || void 0 === fe ? void 0 : fe.hasPriorityNametag) && void 0 !== we && we)
```

#### 2762. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23860-L23862` → after: `L23667-L23669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23667-L23669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23667-L23669) · [Before (L23860-L23862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23860-L23862)

```diff
-             pP && (pP.forceSetEnabled = !!wP && null, pP.instance.lD(null !== (xP = pP.forceSetEnabled) && void 0 !== xP ? xP : pP.isEnabled));
-             RP.rV !== PP.gM && (AP ? gP.xfP(JP, "collideTerrain") || gP.oV(JP, "collideTerrain") : gP.xfP(JP, "collideTerrain") && gP.cV(JP, "collideTerrain")), JP === PP.gM && fP.m.lg("clientPlayerModelVisible", wP)
-           })), gP.getState(JP, gP.names.kg).enabledCombinator = new AP.e
+             Ne && (Ne.forceSetEnabled = !!re && null, Ne.instance.sG(null !== (Pe = Ne.forceSetEnabled) && void 0 !== Pe ? Pe : Ne.isEnabled));
+             je.oV !== ee.TE && (le ? Ke.aMe(Qe, "collideTerrain") || Ke.KV(Qe, "collideTerrain") : Ke.aMe(Qe, "collideTerrain") && Ke.cV(Qe, "collideTerrain")), Qe === ee.TE && Me.i.iK("clientPlayerModelVisible", re)
+           })), Ke.getState(Qe, Ke.names.sK).enabledCombinator = new le.c
```

#### 2763. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23864-L23865` → after: `L23671-L23672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23671-L23672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23671-L23672) · [Before (L23864-L23865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23864-L23865)

```diff
-         WK: function(PP, JP) {
-           fP.m.unsubscribe(JP._isAliveSub), fP.m.unsubscribe(JP._hasPriorityNametagSub)
+         YH: function(ee, Qe) {
+           Me.i.unsubscribe(Qe._isAliveSub), Me.i.unsubscribe(Qe._hasPriorityNametagSub)
```

#### 2764. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23870` → after: `L23677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23677) · [Before (L23870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23870)

```diff
-   42966: (PP, JP, RP) => {
+   42911: (ee, Qe, je) => {
```

#### 2765. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23874-L23875` → after: `L23681-L23682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23681-L23682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23681-L23682) · [Before (L23874-L23875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23874-L23875)

```diff
-     var AP = RP(41742),
-       fP = RP(41973);
+     var le = je(41677),
+       Me = je(41902);
```

#### 2766. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23888` → after: `L23695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23695) · [Before (L23888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23888)

```diff
-           fP.d.dropExpired(Date.now())
+           Me.c.dropExpired(Date.now())
```

#### 2767. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23890` → after: `L23697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23697) · [Before (L23890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23890)

```diff
-         ZY: function(JP, RP) {
+         sL: function(Qe, je) {
```

#### 2768. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23893` → after: `L23700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23700) · [Before (L23893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23893)

```diff
-             const JP = PP.pY.tfP(sP.rV);
+             const Qe = ee.qL.WMe(ae.oV);
```

#### 2769. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23895-L23896` → after: `L23702-L23703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23702-L23703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23702-L23703) · [Before (L23895-L23896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23895-L23896)

```diff
-             const RP = (0, AP.j)(sP.startedAtMs, sP.endsAtMs, fP);
-             JP.mesh.rg.set(RP, RP, RP), JP.offset[1] = sP.centreOffsetY + sP.halfHeight * (RP - AP.o)
+             const je = (0, le.f)(ae.startedAtMs, ae.endsAtMs, Me);
+             Qe.mesh.JK.set(je, je, je), Qe.offset[1] = ae.centreOffsetY + ae.halfHeight * (je - le.j)
```

#### 2770. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23902` → after: `L23709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23709) · [Before (L23902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23902)

```diff
-   42973: (PP, JP, RP) => {
+   42918: (ee, Qe, je) => {
```

#### 2771. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23907-L23908` → after: `L23714-L23715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23714-L23715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23714-L23715) · [Before (L23907-L23908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23907-L23908)

```diff
-     var AP = RP(898),
-       fP = RP(467),
+     var le = je(862),
+       Me = je(458),
```

#### 2772. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23910-L23912` → after: `L23717-L23719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23717-L23719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23717-L23719) · [Before (L23910-L23912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23910-L23912)

```diff
-       SP = RP(40080),
-       GP = RP(3016),
-       lP = RP(40948);
+       Re = je(40057),
+       ne = je(2981),
+       Ye = je(40886);
```

#### 2773. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23916` → after: `L23723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23723) · [Before (L23916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23916)

```diff
-       jP = AP.d.hg,
+       ie = le.h.tK,
```

#### 2774. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23932` → after: `L23739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23739) · [Before (L23932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23932)

```diff
-       let nP = new Float64Array(2 * AP.d.maxNumVisibleEntitiesOfSingleType);
+       let ve = new Float64Array(2 * le.h.maxNumVisibleEntitiesOfSingleType);
```

#### 2775. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23939` → after: `L23746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23746) · [Before (L23939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23939)

```diff
-         const AP = `${PP}|${JP}|${RP}`,
+         const le = `${ee}|${Qe}|${je}`,
```

#### 2776. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23957` → after: `L23764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23764) · [Before (L23957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23957)

```diff
-           IG: null,
+           uR: null,
```

#### 2777. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23967-L23970` → after: `L23774-L23777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23774-L23777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23774-L23777) · [Before (L23967-L23970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23967-L23970)

```diff
-         RY: function(RP, AP) {
-           if (!AP.addMeshComponent || !AP.removeMeshComponent) throw new Error(`Added hidingMeshManager without addMeshComponent or removeMeshComponent ${AP.addMeshComponent} ${AP.removeMeshComponent}`);
-           if (AP._lastPos = sP().create(), sP().copy(AP._lastPos, PP.pY.YH(RP)), null !== AP.movingHideDist && fP.add(AP), 0 === JP.size && (sP().set(TP, 1 / 0, 1 / 0, 1 / 0), sP().copy(DP, TP)), rP(AP), OP(AP, AP._competesForCap), AP.immediatelyUpdate) {
-             WP(AP, PP.pY.YH(PP.gM))
+         cL: function(je, le) {
+           if (!le.addMeshComponent || !le.removeMeshComponent) throw new Error(`Added hidingMeshManager without addMeshComponent or removeMeshComponent ${le.addMeshComponent} ${le.removeMeshComponent}`);
+           if (le._lastPos = ae().create(), ae().copy(le._lastPos, ee.qL.nG(je)), null !== le.movingHideDist && Me.add(le), 0 === Qe.size && (ae().set(he, 1 / 0, 1 / 0, 1 / 0), ae().copy(Se, he)), Te(le), Le(le, le._competesForCap), le.immediatelyUpdate) {
+             Be(le, ee.qL.nG(ee.TE))
```

#### 2778. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23973` → after: `L23780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23780) · [Before (L23973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23973)

```diff
-         WK: function(PP, JP) {
+         YH: function(ee, Qe) {
```

#### 2779. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23977` → after: `L23784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23784) · [Before (L23977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23977)

```diff
-           const lP = PP.camera.YH(),
+           const Ye = ee.camera.nG(),
```

#### 2780. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23990` → after: `L23797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23797) · [Before (L23990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23990)

```diff
-                 if (fP.size < AP.d.maxNumVisibleEntitiesOfSingleType) {
+                 if (Me.size < le.h.maxNumVisibleEntitiesOfSingleType) {
```

#### 2781. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23996-L23997` → after: `L23803-L23804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23803-L23804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23803-L23804) · [Before (L23996-L23997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L23996-L23997)

```diff
-                 for (const RP of fP) nP[SP++] = sP().sqrDist(JP, PP.pY.YH(RP.rV));
-                 ZP.set(RP, pP(nP, SP, AP.d.maxNumVisibleEntitiesOfSingleType - 1))
+                 for (const je of Me) ve[Re++] = ae().sqrDist(Qe, ee.qL.nG(je.oV));
+                 ce.set(je, Ne(ve, Re, le.h.maxNumVisibleEntitiesOfSingleType - 1))
```

#### 2782. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24001` → after: `L23808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23808) · [Before (L24001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24001)

```diff
-             const RP = PP.pY.YH(JP.rV);
+             const je = ee.qL.nG(Qe.oV);
```

#### 2783. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24006` → after: `L23813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23813) · [Before (L24006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24006)

```diff
-           if (!YP) PP: for (const PP of RP)
+           if (!ge) ee: for (const ee of je)
```

#### 2784. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24020-L24021` → after: `L23827-L23828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23827-L23828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23827-L23828) · [Before (L24020-L24021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24020-L24021)

```diff
-           pY: fP
-         } = PP, IP = JP.rV, gP = fP.YH(IP);
+           qL: Me
+         } = ee, oe = Qe.oV, Ke = Me.nG(oe);
```

#### 2785. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24029` → after: `L23836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23836) · [Before (L24029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24029)

```diff
-           yP = Math.max(jP, null !== (AP = JP.movingHideDist) && void 0 !== AP ? AP : 0),
+           we = Math.max(ie, null !== (le = Qe.movingHideDist) && void 0 !== le ? le : 0),
```

#### 2786. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24031` → after: `L23838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23838) · [Before (L24031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24031)

```diff
-           pP = zP && (JP.displayOutsideLoadedChunk || (0, GP.d)().pPP(Math.floor(gP[0]), Math.floor(gP[1]), Math.floor(gP[2])));
+           Ne = fe && (Qe.displayOutsideLoadedChunk || (0, ne.e)().mee(Math.floor(Ke[0]), Math.floor(Ke[1]), Math.floor(Ke[2])));
```

#### 2787. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24033` → after: `L23840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23840) · [Before (L24033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24033)

```diff
-         const xP = ZP.get(JP.IG),
+         const Pe = ce.get(Qe.uR),
```

#### 2788. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24035` → after: `L23842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23842) · [Before (L24035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24035)

```diff
-         JP.isMeshShown !== LP && (LP ? (fP.tfP(IP) || (JP.addMeshComponent(), (0, lP.k)(PP, IP)), JP.addShadow && !fP.getState(IP, fP.names.kg) && (fP.oV(IP, fP.names.kg, {
+         Qe.isMeshShown !== me && (me ? (Me.WMe(oe) || (Qe.addMeshComponent(), (0, Ye.k)(ee, oe)), Qe.addShadow && !Me.getState(oe, Me.names.sK) && (Me.KV(oe, Me.names.sK, {
```

#### 2789. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24037` → after: `L23844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23844) · [Before (L24037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24037)

```diff
-         }), fP.getState(IP, fP.names.kg).enabledCombinator = new SP.e)) : (JP.removeMeshComponent(), JP.addShadow && fP.getState(IP, fP.names.kg) && fP.cV(IP, fP.names.kg)), JP.isMeshShown = LP)
+         }), Me.getState(oe, Me.names.sK).enabledCombinator = new Re.c)) : (Qe.removeMeshComponent(), Qe.addShadow && Me.getState(oe, Me.names.sK) && Me.cV(oe, Me.names.sK)), Qe.isMeshShown = me)
```

#### 2790. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24055-L24057` → after: `L23862-L23864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23862-L23864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23862-L23864) · [Before (L24055-L24057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24055-L24057)

```diff
-         if (PP._competesForCap = JP, !PP.IG) return;
-         let RP = HP.get(PP.IG);
-         JP ? (RP || (RP = new Set, HP.set(PP.IG, RP)), RP.add(PP)) : RP && (RP.delete(PP), 0 === RP.size && (HP.delete(PP.IG), ZP.delete(PP.IG)))
+         if (ee._competesForCap = Qe, !ee.uR) return;
+         let je = pe.get(ee.uR);
+         Qe ? (je || (je = new Set, pe.set(ee.uR, je)), je.add(ee)) : je && (je.delete(ee), 0 === je.size && (pe.delete(ee.uR), ce.delete(ee.uR)))
```

#### 2791. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24061` → after: `L23868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23868) · [Before (L24061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24061)

```diff
-         let AP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PP.pY.YH(RP.rV);
+         let le = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee.qL.nG(je.oV);
```

#### 2792. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24068` → after: `L23875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23875) · [Before (L24068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24068)

```diff
-         const lP = `${fP}|${sP}|${SP}`,
+         const Ye = `${Me}|${ae}|${Re}`,
```

#### 2793. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24133` → after: `L23940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23940) · [Before (L24133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24133)

```diff
-       return Math.max(PP.hideDist, null !== (JP = PP.movingHideDist) && void 0 !== JP ? JP : 0)
+       return Math.max(ee.hideDist, null !== (Qe = ee.movingHideDist) && void 0 !== Qe ? Qe : 0)
```

#### 2794. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24139` → after: `L23946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23946) · [Before (L24139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24139)

```diff
-       return JP < RP ? RP - JP : JP > AP ? JP - AP : 0
+       return Qe < je ? je - Qe : Qe > le ? Qe - le : 0
```

#### 2795. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24142` → after: `L23949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23949) · [Before (L24142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24142)

```diff
-   42817: (PP, JP, RP) => {
+   42762: (ee, Qe, je) => {
```

#### 2796. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24147-L24153` → after: `L23954-L23960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23954-L23960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23954-L23960) · [Before (L24147-L24153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24147-L24153)

```diff
-     var AP = RP(41453),
-       fP = RP(40959),
-       sP = RP(41034),
-       SP = RP(41029),
-       GP = RP(41513),
-       lP = RP(42016),
-       wP = RP(42022);
+     var le = je(41396),
+       Me = je(40899),
+       ae = je(40982),
+       Re = je(40971),
+       ne = je(41458),
+       Ye = je(41931),
+       re = je(41946);
```

#### 2797. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24160-L24161` → after: `L23967-L23968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23967-L23968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23967-L23968) · [Before (L24160-L24161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24160-L24161)

```diff
-           WU: null,
-           ISP: null,
+           uE: null,
+           QRe: null,
```

#### 2798. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24182-L24183` → after: `L23989-L23990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23989-L23990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23989-L23990) · [Before (L24182-L24183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24182-L24183)

```diff
-         ZY: function(JP, RP) {
-           for (const AP of RP) AP.ISP.gSP && ((0, fP.pausesOutOfView)(PP, AP.rV, AP.WU) ? (AP._posePaused = !0, jP(PP, AP, JP)) : yP(PP, AP, JP))
+         sL: function(Qe, je) {
+           for (const le of je) le.QRe.jRe && ((0, Me.pausesOutOfView)(ee, le.oV, le.uE) ? (le._posePaused = !0, ie(ee, le, Qe)) : we(ee, le, Qe))
```

#### 2799. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24189` → after: `L23996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L23996) · [Before (L24189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24189)

```diff
-       const RP = PP.pY.isP(JP);
+       const je = ee.qL.Pae(Qe);
```

#### 2800. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24194` → after: `L24001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24001) · [Before (L24194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24194)

```diff
-       const AP = PP.pY.JsP(JP.rV);
+       const le = ee.qL.dMe(Qe.oV);
```

#### 2801. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24197` → after: `L24004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24004) · [Before (L24197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24197)

```diff
-       (0, wP.c)(PP, JP.rV) || "gliding" === fP || "driving" === fP || (LP(PP, JP) ? HP(PP, JP, AP) : "zombie" !== fP && ZP(PP, JP, AP, vP(PP, JP), RP))
+       (0, re.d)(ee, Qe.oV) || "gliding" === Me || "driving" === Me || (me(ee, Qe) ? pe(ee, Qe, le) : "zombie" !== Me && ce(ee, Qe, le, Ae(ee, Qe), je))
```

#### 2802. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24201` → after: `L24008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24008) · [Before (L24201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24201)

```diff
-       return PP.pY.getState(JP.rV, "animator")
+       return ee.qL.getState(Qe.oV, "animator")
```

#### 2803. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24207` → after: `L24014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24014) · [Before (L24207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24207)

```diff
-       const fP = PP.pY.JsP(JP.rV),
+       const Me = ee.qL.dMe(Qe.oV),
```

#### 2804. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24211-L24212` → after: `L24018-L24019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24018-L24019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24018-L24019) · [Before (L24211-L24212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24211-L24212)

```diff
-         gP = JP.rV === PP.gM ? GP.e.getPlayerFacingPitch(PP) : fP.cameraPitch,
-         jP = null === (AP = PP.pY.TsP(JP.rV)) || void 0 === AP ? void 0 : AP.XT,
+         Ke = Qe.oV === ee.TE ? ne.d.getPlayerFacingPitch(ee) : Me.cameraPitch,
+         ie = null === (le = ee.qL.Aae(Qe.oV)) || void 0 === le ? void 0 : le.YL,
```

#### 2805. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24214` → after: `L24021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24021) · [Before (L24214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24214)

```diff
-         pP = (0, wP.c)(PP, JP.rV),
+         Ne = (0, re.d)(ee, Qe.oV),
```

#### 2806. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24216` → after: `L24023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24023) · [Before (L24216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24216)

```diff
-         mP = (0, lP.getRigController)(PP, JP.rV),
+         ze = (0, Ye.getRigController)(ee, Qe.oV),
```

#### 2807. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24244` → after: `L24051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24051) · [Before (L24244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24244)

```diff
-         wP = GP ? PP.pY.getState(JP.rV, "updateWalkingState") : null,
+         re = ne ? ee.qL.getState(Qe.oV, "updateWalkingState") : null,
```

#### 2808. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24261` → after: `L24068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24068) · [Before (L24261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24261)

```diff
-       return (0, lP.rigHasAction)(PP, JP.rV, AP.o)
+       return (0, Ye.rigHasAction)(ee, Qe.oV, le.m)
```

#### 2809. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24265` → after: `L24072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24072) · [Before (L24265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24265)

```diff
-       (!JP.consumedNetworkArmSwing || RP.armSwinging && !(0, lP.rigActionPlaying)(PP, JP.rV, AP.o)) && (0, lP.playRigAction)(PP, JP.rV, AP.o), JP.consumedNetworkArmSwing = !0, JP._queuedSwing = !1
+       (!Qe.consumedNetworkArmSwing || je.armSwinging && !(0, Ye.rigActionPlaying)(ee, Qe.oV, le.m)) && (0, Ye.playRigAction)(ee, Qe.oV, le.m), Qe.consumedNetworkArmSwing = !0, Qe._queuedSwing = !1
```

#### 2810. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24270` → after: `L24077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24077) · [Before (L24270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24270)

```diff
-       const GP = PP.Qq,
+       const ne = ee.bC,
```

#### 2811. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24273` → after: `L24080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24080) · [Before (L24273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24273)

```diff
-           ZP: wP
+           Fe: re
```

#### 2812. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24275` → after: `L24082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24082) · [Before (L24275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24275)

```diff
-       RP.armSwinging || !JP.consumedNetworkArmSwing ? (JP.consumedNetworkArmSwing = !0, lP >= wP ? (sP = fP / wP, JP._queuedSwing = !1) : lP >= .65 * wP && !JP._queuedSwing && (JP._queuedSwing = !0)) : JP._queuedSwing && lP >= wP && (sP = Math.min(fP, lP - wP) / wP, JP._queuedSwi … [truncated]
+       je.armSwinging || !Qe.consumedNetworkArmSwing ? (Qe.consumedNetworkArmSwing = !0, Ye >= re ? (ae = Me / re, Qe._queuedSwing = !1) : Ye >= .65 * re && !Qe._queuedSwing && (Qe._queuedSwing = !0)) : Qe._queuedSwing && Ye >= re && (ae = Math.min(Me, Ye - re) / re, Qe._queuedSwi … [truncated]
```

#### 2813. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24289-L24290` → after: `L24096-L24097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24096-L24097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24096-L24097) · [Before (L24289-L24290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24289-L24290)

```diff
-       const RP = PP.pY.JsP(JP.rV),
-         AP = JP.rV === PP.gM ? GP.e.getPlayerFacingPitch(PP) : RP.cameraPitch,
+       const je = ee.qL.dMe(Qe.oV),
+         le = Qe.oV === ee.TE ? ne.d.getPlayerFacingPitch(ee) : je.cameraPitch,
```

#### 2814. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24300` → after: `L24107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24107) · [Before (L24300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24300)

```diff
-       } = PP.pY.getState(JP.rV, "updateWalkingState"), SP = vP(PP, JP), {
+       } = ee.qL.getState(Qe.oV, "updateWalkingState"), Re = Ae(ee, Qe), {
```

#### 2815. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24313` → after: `L24120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24120) · [Before (L24313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24313)

```diff
-       return null === (RP = PP.pY.getState(JP.rV, PP.pY.names.meshAttachments)) || void 0 === RP ? void 0 : RP.attachments
+       return null === (je = ee.qL.getState(Qe.oV, ee.qL.names.meshAttachments)) || void 0 === je ? void 0 : je.attachments
```

#### 2816. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24323-L24325` → after: `L24130-L24132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24130-L24132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24130-L24132) · [Before (L24323-L24325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24323-L24325)

```diff
-     const mP = (0, sP.g)({
-       ZP: 250,
-       DP: {
+     const ze = (0, ae.d)({
+       Fe: 250,
+       te: {
```

#### 2817. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24330` → after: `L24137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24137) · [Before (L24330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24330)

```diff
-               aP: "catmull-rom-spline",
+               Le: "catmull-rom-spline",
```

#### 2818. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24336` → after: `L24143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24143) · [Before (L24336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24336)

```diff
-               aP: "catmull-rom-spline",
+               Le: "catmull-rom-spline",
```

#### 2819. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24342` → after: `L24149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24149) · [Before (L24342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24342)

```diff
-               aP: "catmull-rom-spline",
+               Le: "catmull-rom-spline",
```

#### 2820. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24348` → after: `L24155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24155) · [Before (L24348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24348)

```diff
-               aP: "catmull-rom-spline",
+               Le: "catmull-rom-spline",
```

#### 2821. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24354` → after: `L24161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24161) · [Before (L24354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24354)

```diff
-               aP: "catmull-rom-spline",
+               Le: "catmull-rom-spline",
```

#### 2822. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24362` → after: `L24169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24169) · [Before (L24362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24362)

```diff
-   42982: (PP, JP, RP) => {
+   42924: (ee, Qe, je) => {
```

#### 2823. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24366` → after: `L24173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24173) · [Before (L24366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24366)

```diff
-     var AP = RP(3016);
+     var le = je(2981);
```

#### 2824. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24378` → after: `L24185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24185) · [Before (L24378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24378)

```diff
-         RY: function(PP, RP) {
+         cL: function(ee, je) {
```

#### 2825. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24387-L24388` → after: `L24194-L24195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24194-L24195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24194-L24195) · [Before (L24387-L24388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24387-L24388)

```diff
-         const RP = PP.pY.YH(JP.rV),
-           fP = (0, AP.d)().pPP(RP[0], RP[1], RP[2]);
+         const je = ee.qL.nG(Qe.oV),
+           Me = (0, le.e)().mee(je[0], je[1], je[2]);
```

#### 2826. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24393` → after: `L24200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24200) · [Before (L24393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24393)

```diff
-   42858: (PP, JP, RP) => {
+   42803: (ee, Qe, je) => {
```

#### 2827. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24398-L24405` → after: `L24205-L24212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24205-L24212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24205-L24212) · [Before (L24398-L24405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24398-L24405)

```diff
-     var AP = RP(41084),
-       fP = RP(40022),
-       sP = RP(40965),
-       SP = RP(41827),
-       GP = RP(41255);
-     const lP = sP.Cy.Up(),
-       wP = new sP.Cy(0, -.5, .5),
-       IP = new sP.Cy(.16, .01, .1).scaleInPlace(1.4),
+     var le = je(41040),
+       Me = je(39995),
+       ae = je(40907),
+       Re = je(41784),
+       ne = je(41212);
+     const Ye = ae.Qf.Up(),
+       re = new ae.Qf(0, -.5, .5),
+       oe = new ae.Qf(.16, .01, .1).scaleInPlace(1.4),
```

#### 2828. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24432-L24434` → after: `L24239-L24241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24239-L24241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24239-L24241) · [Before (L24432-L24434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24432-L24434)

```diff
-         RY: function(JP, RP) {
-           if (RP._targetEId = (0, fP.b)(RP.lineToEId), !PP.pY.FPP(RP.rV)) return console.warn(`Skipping line from entity ${RP.rV}, which has no position`), void PP.pY.cV(RP.rV, "lineToEntity");
-           RP._thisPos = sP.Cy.Zero(), RP._targetPos = sP.Cy.Zero(), RP._forward = sP.Cy.Zero(), RP._right = sP.Cy.Zero(), RP._up = sP.Cy.Zero(), RP._quat = sP.Quaternion.Zero(), RP._displacement = sP.Cy.Zero(), RP._cameraOffset = sP.Cy.Zero(), RP._initialCameraOffset = sP.Cy.Zero … [truncated]
+         cL: function(Qe, je) {
+           if (je._targetEId = (0, Me.c)(je.lineToEId), !ee.qL.Iee(je.oV)) return console.warn(`Skipping line from entity ${je.oV}, which has no position`), void ee.qL.cV(je.oV, "lineToEntity");
+           je._thisPos = ae.Qf.Zero(), je._targetPos = ae.Qf.Zero(), je._forward = ae.Qf.Zero(), je._right = ae.Qf.Zero(), je._up = ae.Qf.Zero(), je._quat = ae.Quaternion.Zero(), je._displacement = ae.Qf.Zero(), je._cameraOffset = ae.Qf.Zero(), je._initialCameraOffset = ae.Qf.Zero … [truncated]
```

#### 2829. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24445` → after: `L24252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24252) · [Before (L24445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24445)

```diff
-           }()), RP._line.color = jP, RP._line.sp = !1, PP.og.Gp(RP._line)
+           }()), je._line.color = ie, je._line.AN = !1, ee.CK.fN(je._line)
```

#### 2830. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24447` → after: `L24254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24254) · [Before (L24447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24447)

```diff
-         WK: function(PP, JP) {
+         YH: function(ee, Qe) {
```

#### 2831. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24450` → after: `L24257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24257) · [Before (L24450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24450)

```diff
-         ZY: function(JP, RP) {
+         sL: function(Qe, je) {
```

#### 2832. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24457-L24460` → after: `L24264-L24267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24264-L24267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24264-L24267) · [Before (L24457-L24460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24457-L24460)

```diff
-       const RP = PP.pY.FPP(JP._targetEId);
-       if (!RP) return JP._line.lD(!1), void(JP._enabled = null);
-       const AP = JP._thisPos.gg(PP.pY.FPP(JP.rV).sJP);
-       (0, GP.t)(JP._line, AP.x, AP.y, AP.z);
+       const je = ee.qL.Iee(Qe._targetEId);
+       if (!je) return Qe._line.sG(!1), void(Qe._enabled = null);
+       const le = Qe._thisPos.wK(ee.qL.Iee(Qe.oV).oQe);
+       (0, ne.o)(Qe._line, le.x, le.y, le.z);
```

#### 2833. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24464-L24466` → after: `L24271-L24273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24271-L24273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24271-L24273) · [Before (L24464-L24466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24464-L24466)

```diff
-               SP = PP.pY.isP(JP._targetEId);
-             if (!SP) return fP.gg(AP.sJP), HP.NON_HUMANOID;
-             const GP = PP.og.aU,
+               Re = ee.qL.Pae(Qe._targetEId);
+             if (!Re) return Me.wK(le.oQe), pe.NON_HUMANOID;
+             const ne = ee.CK.XE,
```

#### 2834. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24468` → after: `L24275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24275) · [Before (L24468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24468)

```diff
-                 WU: lP
+                 uE: Ye
```

#### 2835. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24473` → after: `L24280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24280) · [Before (L24473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24473)

```diff
-               return sP.Cy.TransformCoordinatesToRef(wP, PP, fP), HP.THIRD_PERSON_HUMANOID
+               return ae.Qf.TransformCoordinatesToRef(re, ee, Me), pe.THIRD_PERSON_HUMANOID
```

#### 2836. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24475-L24478` → after: `L24282-L24285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24282-L24285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24282-L24285) · [Before (L24475-L24478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24475-L24478)

```diff
-             if (JP._targetEId !== PP.gM) return fP.gg(AP.sJP), fP.y += .8, HP.THIRD_PERSON_HUMANOID;
-             const jP = PP.camera.pitch + PP.camera.Zp[0],
-               vP = PP.camera.heading + PP.camera.Zp[1],
-               yP = PP.camera.ng + PP.camera.Zp[2];
+             if (Qe._targetEId !== ee.TE) return Me.wK(le.oQe), Me.y += .8, pe.THIRD_PERSON_HUMANOID;
+             const ie = ee.camera.pitch + ee.camera.FN[0],
+               Ae = ee.camera.heading + ee.camera.FN[1],
+               we = ee.camera.GK + ee.camera.FN[2];
```

#### 2837. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24480` → after: `L24287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24287) · [Before (L24480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24480)

```diff
-             const zP = PP.pY.FPP(PP.camera.NPP).sJP;
+             const fe = ee.qL.Iee(ee.camera.Cee).oQe;
```

#### 2838. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24484` → after: `L24291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24291) · [Before (L24484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24484)

```diff
-           JP._targetPos.subtractToRef(RP, JP._displacement), null === JP._enabled ? fP === HP.FIRST_PERSON_HUMANOID ? (JP._initialCameraOffset.Wk(JP._cameraOffset), JP._enabled = !1, JP._line.lD(!1)) : (JP._enabled = !0, JP._line.lD(!0)) : !1 !== JP._enabled || fP === HP.FIRST_PE … [truncated]
+           Qe._targetPos.subtractToRef(je, Qe._displacement), null === Qe._enabled ? Me === pe.FIRST_PERSON_HUMANOID ? (Qe._initialCameraOffset.fC(Qe._cameraOffset), Qe._enabled = !1, Qe._line.sG(!1)) : (Qe._enabled = !0, Qe._line.sG(!0)) : !1 !== Qe._enabled || Me === pe.FIRST_PE … [truncated]
```

#### 2839. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24489-L24490` → after: `L24296-L24297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24296-L24297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24296-L24297) · [Before (L24489-L24490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24489-L24490)

```diff
-         pP = sP.Cy.CrossToRef(lP, jP, JP._right).normalizeToRef(JP._right),
-         xP = sP.Cy.CrossToRef(jP, pP, JP._up),
+         Ne = ae.Qf.CrossToRef(Ye, ie, Qe._right).normalizeToRef(Qe._right),
+         Pe = ae.Qf.CrossToRef(ie, Ne, Qe._up),
```

#### 2840. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24492` → after: `L24299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24299) · [Before (L24492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24492)

```diff
-       (0, GP.x)(JP._line, LP.x, LP.y, LP.z, LP.w);
+       (0, ne.r)(Qe._line, me.x, me.y, me.z, me.w);
```

#### 2841. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24494` → after: `L24301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24301) · [Before (L24494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24494)

```diff
-       JP._line.rg.set(1, ZP, SP)
+       Qe._line.JK.set(1, ce, Re)
```

#### 2842. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24500` → after: `L24307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24307) · [Before (L24500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24500)

```diff
-   42984: (PP, JP, RP) => {
+   42933: (ee, Qe, je) => {
```

#### 2843. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24505-L24507` → after: `L24312-L24314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24312-L24314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24312-L24314) · [Before (L24505-L24507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24505-L24507)

```diff
-     var AP = RP(3007),
-       fP = RP(40080),
-       sP = RP(467),
+     var le = je(2960),
+       Me = je(40057),
+       ae = je(458),
```

#### 2844. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24509-L24517` → after: `L24316-L24324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24316-L24324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24316-L24324) · [Before (L24509-L24517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24509-L24517)

```diff
-       GP = RP(23),
-       lP = RP(2437),
-       wP = RP(2356),
-       IP = RP(8524),
-       gP = RP(16),
-       jP = RP(1214),
-       vP = RP(3016),
-       yP = RP(433),
-       zP = RP(457);
+       ne = je(28),
+       Ye = je(2407),
+       re = je(2311),
+       oe = je(8486),
+       Ke = je(20),
+       ie = je(1177),
+       Ae = je(2981),
+       we = je(430),
+       fe = je(450);
```

#### 2845. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24524` → after: `L24331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24331) · [Before (L24524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24524)

```diff
-       return (0, jP.H)((0, jP.u)(gP.e.get("clientEscMenuOptions")))
+       return (0, ie.H)((0, ie.q)(Ke.d.get("clientEscMenuOptions")))
```

#### 2846. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24529-L24530` → after: `L24336-L24337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24336-L24337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24336-L24337) · [Before (L24529-L24530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24529-L24530)

```diff
-       lP.b.subscribe("movementBasedFovScale", (PP => {
-         JP = "number" === typeof PP && isFinite(PP) ? PP : 1
+       Ye.e.subscribe("movementBasedFovScale", (ee => {
+         Qe = "number" === typeof ee && isFinite(ee) ? ee : 1
```

#### 2847. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24534` → after: `L24341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24341) · [Before (L24534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24534)

```diff
-       const RP = (JP, RP, AP) => PP.dg.yPP(JP, RP, AP);
+       const je = (Qe, je, le) => ee.dK.Nee(Qe, je, le);
```

#### 2848. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24537` → after: `L24344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24344) · [Before (L24537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24537)

```diff
-         const JP = Math.min((0, vP.d)().getEyeCappingBodyHeight(PP.gM), function() {
+         const Qe = Math.min((0, Ae.e)().getEyeCappingBodyHeight(ee.TE), function() {
```

#### 2849. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24539-L24540` → after: `L24346-L24347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24346-L24347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24346-L24347) · [Before (L24539-L24540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24539-L24540)

```diff
-           const AP = PP.gM,
-             fP = null === (JP = PP.pY.JsP(AP)) || void 0 === JP ? void 0 : JP.ridingVehicleEId;
+           const le = ee.TE,
+             Me = null === (Qe = ee.qL.dMe(le)) || void 0 === Qe ? void 0 : Qe.ridingVehicleEId;
```

#### 2850. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24542-L24546` → after: `L24349-L24353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24349-L24353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24349-L24353) · [Before (L24542-L24546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24542-L24546)

```diff
-           const sP = PP.pY.FPP(AP).sJP,
-             GP = PP.pY.qsP(PP.camera.NPP);
-           null !== GP && void 0 !== GP && GP.CsP ? GP.CsP(LP, !0, HP) : SP().set(LP, 0, 0, 0), Number.isFinite(LP[0]) && Number.isFinite(LP[2]) || SP().set(LP, 0, 0, 0);
-           const lP = PP.tj;
-           return (0, jP.G)(sP[0] + lP[0] + LP[0], sP[1] + lP[1], sP[2] + lP[2] + LP[2], (0, vP.d)().getLifeformEyeHeight(AP), RP)
+           const ae = ee.qL.Iee(le).oQe,
+             ne = ee.qL.Bae(ee.camera.Cee);
+           null !== ne && void 0 !== ne && ne.Jae ? ne.Jae(me, !0, pe) : Re().set(me, 0, 0, 0), Number.isFinite(me[0]) && Number.isFinite(me[2]) || Re().set(me, 0, 0, 0);
+           const Ye = ee.oA;
+           return (0, ie.E)(ae[0] + Ye[0] + me[0], ae[1] + Ye[1], ae[2] + Ye[2] + me[2], (0, Ae.e)().getLifeformEyeHeight(le), je)
```

#### 2851. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24549-L24550` → after: `L24356-L24357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24356-L24357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24356-L24357) · [Before (L24549-L24550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24549-L24550)

```diff
-         const AP = PP.og.iJP();
-         return (0, jP.z)(JP, AP.near, AP.fov, (0, jP.x)(PP.og.engine))
+         const le = ee.CK.zQe();
+         return (0, ie.w)(Qe, le.near, le.fov, (0, ie.u)(ee.CK.engine))
```

#### 2852. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24552-L24554` → after: `L24359-L24361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24359-L24361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24359-L24361) · [Before (L24552-L24554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24552-L24554)

```diff
-       return GP.m.subscribe(`entityScale|${PP.gM}`, (function() {
-         const JP = PP.pY.qsP(PP.camera.NPP);
-         JP && ((0, vP.d)().removeFromEyeHeightCache(PP.gM), JP.offset[1] = Math.min((0, vP.d)().getLifeformEyeHeight(PP.gM), sP()))
+       return ne.i.subscribe(`entityScale|${ee.TE}`, (function() {
+         const Qe = ee.qL.Bae(ee.camera.Cee);
+         Qe && ((0, Ae.e)().removeFromEyeHeightCache(ee.TE), Qe.offset[1] = Math.min((0, Ae.e)().getLifeformEyeHeight(ee.TE), ae()))
```

#### 2853. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24560` → after: `L24367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24367) · [Before (L24560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24560)

```diff
-           fovMultiplier: new fP.i,
+           fovMultiplier: new Me.g,
```

#### 2854. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24567` → after: `L24374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24374) · [Before (L24567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24567)

```diff
-         ZY: function(RP, AP) {
+         sL: function(je, le) {
```

#### 2855. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24569-L24573` → after: `L24376-L24380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24376-L24380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24376-L24380) · [Before (L24569-L24573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24569-L24573)

```diff
-             const AP = PP.pY.qsP(PP.camera.NPP),
-               GP = PP.pY.getState(fP.rV, "movement"),
-               lP = PP.pY.NfP(fP.rV).physicsState,
-               LP = PP.pY.R7(fP.rV);
-             SP().set(pP, LP.Yp[0], lP.type === IP.s.GLIDER ? LP.Yp[1] : 0, LP.Yp[2]);
+             const le = ee.qL.Bae(ee.camera.Cee),
+               ne = ee.qL.getState(Me.oV, "movement"),
+               Ye = ee.qL.vMe(Me.oV).physicsState,
+               me = ee.qL.k_(Me.oV);
+             Re().set(Ne, me.TN[0], Ye.type === oe.r.GLIDER ? me.TN[1] : 0, me.TN[2]);
```

#### 2856. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24575-L24581` → after: `L24382-L24388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24382-L24388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24382-L24388) · [Before (L24575-L24581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24575-L24581)

```diff
-               ZP = 4 * (GP._flying ? PP.HZ.flySpeedMultiplier : 1);
-             let nP = jP.s;
-             HP > ZP && (nP += Math.min(.033 * (HP - 4), .5) * JP), nP *= fP.fovMultiplier.getTotalMultipliedVal(), fP.zoomKeyPressed && PP.HZ.canUseZoomKey && (nP *= .2), nP *= (0, jP.u)(gP.e.get("clientEscMenuOptions")) / 100, nP = Math.min(nP, jP.o), fP.movementBasedFov = fP.mo … [truncated]
-             const DP = (0, vP.d)().getLifeformEyeHeight(fP.rV);
-             if (xP[1] += DP, !1 === gP.e.get("clientEscMenuOptions").disableBobbing) {
-               const JP = (0, vP.d)().getIsStoodOnBlock(fP.rV);
-               0 === HP || !1 === JP || 0 !== PP.camera.kPP ? this.state.bobbleProgress = 0 : this.state.bobbleProgress += RP / (140 - 2 * (0, wP.e)(HP, 1, 100));
+               ce = 4 * (ne._flying ? ee.pG.flySpeedMultiplier : 1);
+             let ve = ie.o;
+             pe > ce && (ve += Math.min(.033 * (pe - 4), .5) * Qe), ve *= Me.fovMultiplier.getTotalMultipliedVal(), Me.zoomKeyPressed && ee.pG.canUseZoomKey && (ve *= .2), ve *= (0, ie.q)(Ke.d.get("clientEscMenuOptions")) / 100, ve = Math.min(ve, ie.n), Me.movementBasedFov = Me.mo … [truncated]
+             const Se = (0, Ae.e)().getLifeformEyeHeight(Me.oV);
+             if (Pe[1] += Se, !1 === Ke.d.get("clientEscMenuOptions").disableBobbing) {
+               const Qe = (0, Ae.e)().getIsStoodOnBlock(Me.oV);
+               0 === pe || !1 === Qe || 0 !== ee.camera.kee ? this.state.bobbleProgress = 0 : this.state.bobbleProgress += je / (140 - 2 * (0, re.e)(pe, 1, 100));
```

#### 2857. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24583` → after: `L24390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24390) · [Before (L24583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24583)

```diff
-               this.state.bobbleValue = (0, yP.Bb)(this.state.bobbleValue, AP, .1);
+               this.state.bobbleValue = (0, we.xb)(this.state.bobbleValue, le, .1);
```

#### 2858. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24587-L24588` → after: `L24394-L24395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24394-L24395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24394-L24395) · [Before (L24587-L24588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24587-L24588)

```diff
-             const TP = (0, vP.d)().GJP(fP.rV),
-               hP = zP.b.clamp(TP / 3 * .08, .04, 1);
+             const he = (0, Ae.e)().iQe(Me.oV),
+               Ge = fe.c.clamp(he / 3 * .08, .04, 1);
```

#### 2859. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24590` → after: `L24397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24397) · [Before (L24590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24590)

```diff
-               for (let PP = 0; PP < 3; PP++) AP.offset[PP] = (0, yP.Bb)(AP.offset[PP], xP[PP], hP);
+               for (let ee = 0; ee < 3; ee++) le.offset[ee] = (0, we.xb)(le.offset[ee], Pe[ee], Ge);
```

#### 2860. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24599` → after: `L24406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24406) · [Before (L24599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24599)

```diff
-   42993: (PP, JP, RP) => {
+   42936: (ee, Qe, je) => {
```

#### 2861. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24603-L24604` → after: `L24410-L24411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24410-L24411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24410-L24411) · [Before (L24603-L24604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24603-L24604)

```diff
-     var AP = RP(6921),
-       fP = RP(898);
+     var le = je(6908),
+       Me = je(862);
```

#### 2862. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24630-L24633` → after: `L24437-L24440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24437-L24440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24437-L24440) · [Before (L24630-L24633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24630-L24633)

```diff
-           const wP = PP.pY.YH(PP.gM),
-             IP = PP.camera.pJP(),
-             gP = PP.camera.gJP();
-           JP[0] = wP[2], JP[1] = wP[1] + fP.d.nx * fP.d.playerEyeToHeightRatio, JP[2] = wP[0], JP[3] = IP[2], JP[4] = IP[1], JP[5] = IP[0], JP[6] = gP[2], JP[7] = gP[1], JP[8] = gP[0];
+           const re = ee.qL.nG(ee.TE),
+             oe = ee.camera.cQe(),
+             Ke = ee.camera.PQe();
+           Qe[0] = re[2], Qe[1] = re[1] + Me.h.hP * Me.h.playerEyeToHeightRatio, Qe[2] = re[0], Qe[3] = oe[2], Qe[4] = oe[1], Qe[5] = oe[0], Qe[6] = Ke[2], Qe[7] = Ke[1], Qe[8] = Ke[0];
```

#### 2863. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24639` → after: `L24446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24446) · [Before (L24639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24639)

```diff
-         ZY: null
+         sL: null
```

#### 2864. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24643` → after: `L24450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24450) · [Before (L24643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24643)

```diff
-   42997: (PP, JP, RP) => {
+   42940: (ee, Qe, je) => {
```

#### 2865. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24647` → after: `L24454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24454) · [Before (L24647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24647)

```diff
-     var AP = RP(467),
+     var le = je(458),
```

#### 2866. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24649-L24650` → after: `L24456-L24457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24456-L24457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24456-L24457) · [Before (L24649-L24650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24649-L24650)

```diff
-       sP = RP(23),
-       SP = RP(2437);
+       ae = je(28),
+       Re = je(2407);
```

#### 2867. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24667-L24668` → after: `L24474-L24475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24474-L24475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24474-L24475) · [Before (L24667-L24668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24667-L24668)

```diff
-         RY: function(JP, RP) {
-           RP.thisPlayerTeleportSub = sP.m.subscribe(`otherPlayerTeleported|${JP}`, (JP => {
+         cL: function(Qe, je) {
+           je.thisPlayerTeleportSub = ae.i.subscribe(`otherPlayerTeleported|${Qe}`, (Qe => {
```

#### 2868. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24672` → after: `L24479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24479) · [Before (L24672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24672)

```diff
-             const fP = PP.pY.YH(PP.gM);
+             const Me = ee.qL.nG(ee.TE);
```

#### 2869. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24674` → after: `L24481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24481) · [Before (L24674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24674)

```diff
-           })), RP.localPlayerTeleportSub = sP.m.subscribe("localPlayerTeleported", (AP => {
+           })), je.localPlayerTeleportSub = ae.i.subscribe("localPlayerTeleported", (le => {
```

#### 2870. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24680` → after: `L24487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24487) · [Before (L24680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24680)

```diff
-             const SP = PP.pY.getState(JP, "smoothToServerPos");
+             const Re = ee.qL.getState(Qe, "smoothToServerPos");
```

#### 2871. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24684-L24685` → after: `L24491-L24492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24491-L24492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24491-L24492) · [Before (L24684-L24685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24684-L24685)

```diff
-         WK: function(JP, RP) {
-           sP.m.unsubscribe(RP.thisPlayerTeleportSub), sP.m.unsubscribe(RP.localPlayerTeleportSub);
+         YH: function(Qe, je) {
+           ae.i.unsubscribe(je.thisPlayerTeleportSub), ae.i.unsubscribe(je.localPlayerTeleportSub);
```

#### 2872. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24687-L24688` → after: `L24494-L24495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24494-L24495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24494-L24495) · [Before (L24687-L24688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24687-L24688)

```diff
-             pY: AP
-           } = PP, fP = AP.DsP(JP);
+             qL: le
+           } = ee, Me = le.iae(Qe);
```

#### 2873. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24690` → after: `L24497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24497) · [Before (L24690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24690)

```diff
-           const SP = AP.getState(JP, AP.names.kg);
+           const Re = le.getState(Qe, le.names.sK);
```

#### 2874. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24694` → after: `L24501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24501) · [Before (L24694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24694)

```diff
-           const AP = PP.pY.YH(PP.gM);
+           const le = ee.qL.nG(ee.TE);
```

#### 2875. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24705` → after: `L24512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24512) · [Before (L24705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24705)

```diff
-             const JP = PP.pY.getState(fP.rV, "smoothToServerPos");
+             const Qe = ee.qL.getState(Me.oV, "smoothToServerPos");
```

#### 2876. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24716-L24717` → after: `L24523-L24524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24523-L24524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24523-L24524) · [Before (L24716-L24717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24716-L24717)

```diff
-         pY: AP
-       } = PP, fP = AP.DsP(JP.rV);
+         qL: le
+       } = ee, Me = le.iae(Qe.oV);
```

#### 2877. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24719` → after: `L24526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24526) · [Before (L24719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24719)

```diff
-       const sP = AP.getState(JP.rV, AP.names.kg);
+       const ae = le.getState(Qe.oV, le.names.sK);
```

#### 2878. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24735-L24736` → after: `L24542-L24543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24542-L24543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24542-L24543) · [Before (L24735-L24736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24735-L24736)

```diff
-         const fP = null === (RP = PP.pY.JsP(PP.gM)) || void 0 === RP ? void 0 : RP.ridingVehicleEId;
-         return !!fP && fP === (null === (AP = PP.pY.JsP(JP.rV)) || void 0 === AP ? void 0 : AP.ridingVehicleEId)
+         const Me = null === (je = ee.qL.dMe(ee.TE)) || void 0 === je ? void 0 : je.ridingVehicleEId;
+         return !!Me && Me === (null === (le = ee.qL.dMe(Qe.oV)) || void 0 === le ? void 0 : le.ridingVehicleEId)
```

#### 2879. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24738` → after: `L24545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24545) · [Before (L24738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24738)

```diff
-         const JP = SP.b.get("gameCamera");
+         const Qe = Re.e.get("gameCamera");
```

#### 2880. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24740` → after: `L24547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24547) · [Before (L24740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24740)

```diff
-       }(JP.rV)
+       }(Qe.oV)
```

#### 2881. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24751` → after: `L24558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24558) · [Before (L24751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24751)

```diff
-   43e3: (PP, JP, RP) => {
+   42945: (ee, Qe, je) => {
```

#### 2882. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24757` → after: `L24564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24564) · [Before (L24757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24757)

```diff
-     var AP = RP(467),
+     var le = je(458),
```

#### 2883. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24759-L24760` → after: `L24566-L24567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24566-L24567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24566-L24567) · [Before (L24759-L24760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24759-L24760)

```diff
-       sP = RP(40004),
-       SP = RP(4e4),
+       ae = je(39981),
+       Re = je(39972),
```

#### 2884. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24762-L24764` → after: `L24569-L24571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24569-L24571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24569-L24571) · [Before (L24762-L24764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24762-L24764)

```diff
-       lP = RP(3016),
-       wP = RP(41921),
-       IP = RP(42016);
+       Ye = je(2981),
+       re = je(41852),
+       oe = je(41931);
```

#### 2885. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24777` → after: `L24584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24584) · [Before (L24777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24777)

```diff
-         RY: (PP, JP) => {
+         cL: (ee, Qe) => {
```

#### 2886. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24780` → after: `L24587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24587) · [Before (L24780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24780)

```diff
-         WK: null,
+         YH: null,
```

#### 2887. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24782` → after: `L24589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24589) · [Before (L24782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24782)

```diff
-           const AP = (0, lP.d)();
+           const le = (0, Ye.e)();
```

#### 2888. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24784-L24785` → after: `L24591-L24592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24591-L24592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24591-L24592) · [Before (L24784-L24785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24784-L24785)

```diff
-             if (!PP.pY.DsP(lP.rV).isAlive) continue;
-             const JP = PP.pY.NfP(lP.rV);
+             if (!ee.qL.iae(Ye.oV).isAlive) continue;
+             const Qe = ee.qL.vMe(Ye.oV);
```

#### 2889. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24788-L24790` → after: `L24595-L24597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24595-L24597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24595-L24597) · [Before (L24788-L24790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24788-L24790)

```diff
-             if (PP.bloxd.getResolvedPhysicsSettings(lP.rV, RP).disableFootstepSounds) continue;
-             const jP = PP.pY.YH(lP.rV);
-             let yP = AP.JH(Math.floor(jP[0]), Math.ceil(jP[1]) - 1, Math.floor(jP[2]));
+             if (ee.bloxd.getResolvedPhysicsSettings(Ye.oV, je).disableFootstepSounds) continue;
+             const ie = ee.qL.nG(Ye.oV);
+             let we = le.Dp(Math.floor(ie[0]), Math.ceil(ie[1]) - 1, Math.floor(ie[2]));
```

#### 2890. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24795` → after: `L24602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24602) · [Before (L24795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24795)

```diff
-             const zP = fP().qS(lP.lastPos, jP);
+             const fe = Me().gR(Ye.lastPos, ie);
```

#### 2891. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24797` → after: `L24604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24604) · [Before (L24797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24797)

```diff
-             const pP = (0, IP.getRigFootfallPhase)(PP, lP.rV);
+             const Ne = (0, oe.getRigFootfallPhase)(ee, Ye.oV);
```

#### 2892. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24799-L24802` → after: `L24606-L24609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24606-L24609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24606-L24609) · [Before (L24799-L24802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24799-L24802)

```diff
-             const xP = Number.isNaN(pP) ? lP.distSinceLastSound > gP : lP.stepPending;
-             if (JP.isOnGround() && 0 !== yP && (xP && !GP.f[yP].Tv)) {
-               const PP = (0, sP.h)(`step_${(0,wP.e)(yP,!1)}`);
-               void 0 !== PP && SP.d.play(PP, .15), lP.distSinceLastSound = 0, lP.stepPending = !1
+             const Pe = Number.isNaN(Ne) ? Ye.distSinceLastSound > Ke : Ye.stepPending;
+             if (Qe.isOnGround() && 0 !== we && (Pe && !ne.l[we].HA)) {
+               const ee = (0, ae.f)(`step_${(0,re.d)(we,!1)}`);
+               void 0 !== ee && Re.e.play(ee, .15), Ye.distSinceLastSound = 0, Ye.stepPending = !1
```

#### 2893. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24815` → after: `L24622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24622) · [Before (L24815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24815)

```diff
-   43008: (PP, JP, RP) => {
+   42949: (ee, Qe, je) => {
```

#### 2894. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24821-L24822` → after: `L24628-L24629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24628-L24629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24628-L24629) · [Before (L24821-L24822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24821-L24822)

```diff
-         RY: function(PP, JP) {},
-         WK: function(PP, JP) {},
+         cL: function(ee, Qe) {},
+         YH: function(ee, Qe) {},
```

#### 2895. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24830` → after: `L24637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24637) · [Before (L24830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24830)

```diff
-   42891: (PP, JP, RP) => {
+   42839: (ee, Qe, je) => {
```

#### 2896. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24835-L24836` → after: `L24642-L24643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24642-L24643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24642-L24643) · [Before (L24835-L24836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24835-L24836)

```diff
-     var AP = RP(3007),
-       fP = RP(467),
+     var le = je(2960),
+       Me = je(458),
```

#### 2897. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24838-L24842` → after: `L24645-L24649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24645-L24649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24645-L24649) · [Before (L24838-L24842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24838-L24842)

```diff
-       SP = RP(3127),
-       GP = RP(42873),
-       lP = RP(1494),
-       wP = RP(41559),
-       IP = RP(41513);
+       Re = je(3077),
+       ne = je(42816),
+       Ye = je(1480),
+       re = je(41487),
+       oe = je(41458);
```

#### 2898. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24851` → after: `L24658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24658) · [Before (L24851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24851)

```diff
-           if (console.assert(1 === RP.length, "There should only be one entity with updateServerOfMovement."), PP.pY.DsP(PP.gM).isAlive)
+           if (console.assert(1 === je.length, "There should only be one entity with updateServerOfMovement."), ee.qL.iae(ee.TE).isAlive)
```

#### 2899. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24854` → after: `L24661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24661) · [Before (L24854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24854)

```diff
-               const JP = PP.pY.FPP(PP.gM).XfP;
+               const Qe = ee.qL.Iee(ee.TE).pMe;
```

#### 2900. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24856-L24857` → after: `L24663-L24664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24663-L24664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24663-L24664) · [Before (L24856-L24857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24856-L24857)

```diff
-               const RP = PP.pY.JsP(GP.rV),
-                 jP = PP.pY.NfP(GP.rV),
+               const je = ee.qL.dMe(ne.oV),
+                 ie = ee.qL.vMe(ne.oV),
```

#### 2901. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24859-L24876` → after: `L24666-L24683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24666-L24683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24666-L24683) · [Before (L24859-L24876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24859-L24876)

```diff
-                   vS: JP[0],
-                   yS: JP[1],
-                   zS: JP[2],
-                   xS: (0, wP.o)(PP.bloxd.getResolvedPhysicsSettings(GP.rV, jP.physicsState), jP.steeringHeading, IP.e.getPlayerFacingHeading(PP)),
-                   pS: RP.heading,
-                   LS: RP.speed,
-                   HS: RP.jumping,
-                   ZS: RP.crouching,
-                   nS: RP.cameraPitch,
-                   DS: RP.armSwinging,
-                   hS: null !== (fP = PP.nfP) && void 0 !== fP ? fP : sP().copy(gP, PP.camera.pJP()),
-                   aS: RP.cameraDirection,
-                   YS: (0, AP.getLastReceivedPacketId)(),
-                   iS: PP.tj,
-                   WS: RP.bunnyHopDisabled,
-                   mS: RP.toggleFly,
- ... (2 more removed lines; see GitHub link above)
+                   QR: Qe[0],
+                   jR: Qe[1],
+                   lR: Qe[2],
+                   aR: (0, re.r)(ee.bloxd.getResolvedPhysicsSettings(ne.oV, ie.physicsState), ie.steeringHeading, oe.d.getPlayerFacingHeading(ee)),
+                   MR: je.heading,
+                   RR: je.speed,
+                   nR: je.jumping,
+                   YR: je.crouching,
+                   rR: je.cameraPitch,
+                   oR: je.armSwinging,
+                   KR: null !== (Me = ee.YMe) && void 0 !== Me ? Me : ae().copy(Ke, ee.camera.cQe()),
+                   iR: je.cameraDirection,
+                   AR: (0, le.getLastReceivedPacketId)(),
+                   wR: ee.oA,
+                   fR: je.bunnyHopDisabled,
+                   NR: je.toggleFly,
+ ... (2 more added lines; see GitHub link above)
```

#### 2902. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24878` → after: `L24685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24685) · [Before (L24878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24878)

```diff
-               isNaN(vP.LS) && (console.error("speed was NaN! Setting to 0"), vP.LS = 0);
+               isNaN(Ae.RR) && (console.error("speed was NaN! Setting to 0"), Ae.RR = 0);
```

#### 2903. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24902` → after: `L24709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24709) · [Before (L24902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24902)

```diff
-   43010: (PP, JP, RP) => {
+   42952: (ee, Qe, je) => {
```

#### 2904. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24906-L24916` → after: `L24713-L24723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24713-L24723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24713-L24723) · [Before (L24906-L24916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24906-L24916)

```diff
-     var AP = RP(41715),
-       fP = RP(8524),
-       sP = RP(4492),
-       SP = RP(40004),
-       GP = RP(23),
-       lP = RP(4e4),
-       wP = RP(40053),
-       IP = RP(3016),
-       gP = RP(43012),
-       jP = RP(43020),
-       vP = RP(43025);
+     var le = je(41641),
+       Me = je(8486),
+       ae = je(4462),
+       Re = je(39981),
+       ne = je(28),
+       Ye = je(39972),
+       re = je(40030),
+       oe = je(2981),
+       Ke = je(42958),
+       ie = je(42973),
+       Ae = je(42982);
```

#### 2905. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24920` → after: `L24727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24727) · [Before (L24920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24920)

```diff
-       return "water" === (0, AP.t)(PP)
+       return "water" === (0, le.p)(ee)
```

#### 2906. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24957-L24958` → after: `L24764-L24765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24764-L24765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24764-L24765) · [Before (L24957-L24958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24957-L24958)

```diff
-         RY: (PP, JP) => {
-           const RP = new vP.h({
+         cL: (ee, Qe) => {
+           const je = new Ae.j({
```

#### 2907. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24960-L24961` → after: `L24767-L24768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24767-L24768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24767-L24768) · [Before (L24960-L24961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24960-L24961)

```diff
-                 const AP = (0, SP.h)(PP);
-                 (0, sP.h)("audio") && (0, sP.e)("audio", `water: play ${null!==AP&&void 0!==AP?AP:PP} volume ${JP.toFixed(2)}`), AP && lP.d.play(AP, JP).rate(RP)
+                 const le = (0, Re.f)(ee);
+                 (0, ae.v)("audio") && (0, ae.p)("audio", `water: play ${null!==le&&void 0!==le?le:ee} volume ${Qe.toFixed(2)}`), le && Ye.e.play(le, Qe).rate(je)
```

#### 2908. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24966` → after: `L24773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24773) · [Before (L24966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24966)

```diff
-                 null === (AP = fP.sound) || void 0 === AP || AP.stop(), fP.sound = lP.d.play(RP, 0, PP, void 0, void 0, !0), (0, sP.h)("audio") && (0, sP.e)("audio", `water: play ${RP} loop`), LP(fP, 0), fP.target = 0
+                 null === (le = Me.sound) || void 0 === le || le.stop(), Me.sound = Ye.e.play(je, 0, ee, void 0, void 0, !0), (0, ae.v)("audio") && (0, ae.p)("audio", `water: play ${je} loop`), me(Me, 0), Me.target = 0
```

#### 2909. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24986` → after: `L24793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24793) · [Before (L24986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24986)

```diff
-               muffle: wP.g,
+               muffle: re.d,
```

#### 2910. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24989` → after: `L24796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24796) · [Before (L24989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24989)

```diff
-             AP = new gP.g({
+             le = new Ke.h({
```

#### 2911. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24991` → after: `L24798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24798) · [Before (L24991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24991)

```diff
-                 (0, sP.h)("audio") && (0, sP.e)("audio", `lava: play ${PP} volume ${JP.toFixed(2)}`), lP.d.play(PP, JP).rate(RP)
+                 (0, ae.v)("audio") && (0, ae.p)("audio", `lava: play ${ee} volume ${Qe.toFixed(2)}`), Ye.e.play(ee, Qe).rate(je)
```

#### 2912. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24998-L24999` → after: `L24805-L24806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24805-L24806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24805-L24806) · [Before (L24998-L24999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L24998-L24999)

```diff
-           }, lP.d.preloadAtIdle(jP.e), JP.volumeWatch = GP.m.subscribe("appManagerUpdated|soundVolume", (() => {
-             for (const PP of vP.b) {
+           }, Ye.e.preloadAtIdle(ie.d), Qe.volumeWatch = ne.i.subscribe("appManagerUpdated|soundVolume", (() => {
+             for (const ee of Ae.e) {
```

#### 2913. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25005` → after: `L24812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24812) · [Before (L25005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L25005)

```diff
-         WK: (PP, JP) => {
+         YH: (ee, Qe) => {
```

#### 2914. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25007` → after: `L24814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24814) · [Before (L25007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L25007)

```diff
-           null === (RP = JP.sounds) || void 0 === RP || RP.water.reset(), null === (AP = JP.sounds) || void 0 === AP || AP.lava.reset(), JP.sounds = null, JP.volumeWatch && (GP.m.unsubscribe(JP.volumeWatch), JP.volumeWatch = null)
+           null === (je = Qe.sounds) || void 0 === je || je.water.reset(), null === (le = Qe.sounds) || void 0 === le || le.lava.reset(), Qe.sounds = null, Qe.volumeWatch && (ne.i.unsubscribe(Qe.volumeWatch), Qe.volumeWatch = null)
```

#### 2915. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25012` → after: `L24819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24819) · [Before (L25012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L25012)

```diff
-             sP = null !== (AP = PP.og.jSP) && void 0 !== AP ? AP : 0;
+             ae = null !== (le = ee.CK.lRe) && void 0 !== le ? le : 0;
```

#### 2916. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25015` → after: `L24822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24822) · [Before (L25015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L25015)

```diff
-               RP = PP.pY.NfP(SP.rV);
+               je = ee.qL.vMe(Re.oV);
```

#### 2917. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25020` → after: `L24827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24827) · [Before (L25020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L25020)

```diff
-             } = JP, wP = PP.pY.R7(SP.rV), IP = PP.pY.YH(SP.rV);
+             } = Qe, re = ee.qL.k_(Re.oV), oe = ee.qL.nG(Re.oV);
```

#### 2918. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25032-L25033` → after: `L24839-L24840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24839-L24840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24839-L24840) · [Before (L25032-L25033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L25032-L25033)

```diff
-               const JP = wP.nj.base,
-                 RP = PP.tj,
+               const Qe = re.yi.base,
+                 je = ee.oA,
```

#### 2919. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25044` → after: `L24851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24851) · [Before (L25044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L25044)

```diff
-               for (const PP of vP.b) lP.d.preload(PP)
+               for (const ee of Ae.e) Ye.e.preload(ee)
```

#### 2920. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25048` → after: `L24855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24855) · [Before (L25048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L25048)

```diff
-               TP = (nP || DP) && xP(PP, SP.rV, RP),
+               he = (ve || Se) && Pe(ee, Re.oV, je),
```

#### 2921. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25051` → after: `L24858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24858) · [Before (L25051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L25051)

```diff
-               YP = wP.Yp,
+               ge = re.TN,
```

#### 2922. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25054` → after: `L24861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24861) · [Before (L25054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L25054)

```diff
-             GP.cg({
+             ne.IK({
```

#### 2923. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25058` → after: `L24865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24865) · [Before (L25058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L25058)

```diff
-               vy: iP,
+               Fy: te,
```

#### 2924. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25061` → after: `L24868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24868) · [Before (L25061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L25061)

```diff
-             }), AP.cg({
+             }), le.IK({
```

#### 2925. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25067` → after: `L24874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24874) · [Before (L25067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L25067)

```diff
-               vy: iP,
+               Fy: te,
```

#### 2926. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25071` → after: `L24878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24878) · [Before (L25071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L25071)

```diff
-               qS: gP,
+               gR: Ke,
```

#### 2927. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25080` → after: `L24887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24887) · [Before (L25080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L25080)

```diff
-       return PP.pY.DsP(JP).isAlive && RP.physicsState.type === fP.s.DEFAULT && !RP._flying && !PP.bloxd.getResolvedPhysicsSettings(JP, RP.physicsState).disableFootstepSounds
+       return ee.qL.iae(Qe).isAlive && je.physicsState.type === Me.r.DEFAULT && !je._flying && !ee.bloxd.getResolvedPhysicsSettings(Qe, je.physicsState).disableFootstepSounds
```

#### 2928. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25088-L25091` → after: `L24895-L24898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24895-L24898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24895-L24898) · [Before (L25088-L25091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L25088-L25091)

```diff
-       const fP = (0, IP.d)(),
-         sP = (0, AP.t)(fP.JH(PP, JP, RP)),
-         SP = (0, AP.t)(fP.JH(PP, JP + 1, RP));
-       return "water" === sP || "water" === SP ? "water" : null !== sP && void 0 !== sP ? sP : SP
+       const Me = (0, oe.e)(),
+         ae = (0, le.p)(Me.Dp(ee, Qe, je)),
+         Re = (0, le.p)(Me.Dp(ee, Qe + 1, je));
+       return "water" === ae || "water" === Re ? "water" : null !== ae && void 0 !== ae ? ae : Re
```

#### 2929. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25094` → after: `L24901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24901) · [Before (L25094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L25094)

```diff
-   43175: (PP, JP, RP) => {
+   43124: (ee, Qe, je) => {
```

#### 2930. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25097` → after: `L24904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24904) · [Before (L25097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L25097)

```diff
-       f: () => HP
+       c: () => pe
```

#### 2931. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25099-L25110` → after: `L24906-L24917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24906-L24917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24906-L24917) · [Before (L25099-L25110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L25099-L25110)

```diff
-     var AP = RP(898),
-       fP = RP(3038),
-       sP = RP(1556),
-       SP = RP(2220),
-       GP = RP(36878),
-       lP = RP(6134),
-       wP = RP(3030),
-       IP = RP(5724),
-       gP = RP(39411),
-       jP = RP(39699),
-       vP = RP(39714),
-       yP = RP(23);
+     var le = je(862),
+       Me = je(2999),
+       ae = je(1539),
+       Re = je(2180),
+       ne = je(36900),
+       Ye = je(6122),
+       re = je(2990),
+       oe = je(5695),
+       Ke = je(39329),
+       ie = je(39633),
+       Ae = je(39643),
+       we = je(28);
```

#### 2932. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25117` → after: `L24924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24924) · [Before (L25117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L25117)

```diff
-       let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : vP.z,
+       let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ae.A,
```

#### 2933. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25132-L25133` → after: `L24939-L24940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24939-L24940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24939-L24940) · [Before (L25132-L25133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L25132-L25133)

```diff
-         HP = new vP.d(SP, (() => 0), (PP => {
-           (0, wP.g)("memory", PP)
+         pe = new Ae.b(Re, (() => 0), (ee => {
+           (0, re.h)("memory", ee)
```

#### 2934. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25137` → after: `L24944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24944) · [Before (L25137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L25137)

```diff
-           const [JP, RP] = PP.dg.Fq, fP = Math.max(AP.d.defaultChunkHorizAddDistance, JP - zP);
+           const [Qe, je] = ee.dK.JC, Me = Math.max(le.h.defaultChunkHorizAddDistance, Qe - fe);
```

#### 2935. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25143` → after: `L24950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24950) · [Before (L25143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L25143)

```diff
-           return (0, lP.p)(fP), (0, lP.d)(PP.dg, sP), (0, jP.u)(...(0, lP.g)(sP))
+           return (0, Ye.n)(Me), (0, Ye.d)(ee.dK, ae), (0, ie.p)(...(0, Ye.f)(ae))
```

#### 2936. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25145` → after: `L24952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24952) · [Before (L25145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L25145)

```diff
-         return null === RP ? (0, vP.m)(JP) && (GP = JP) : sP = -1 / 0, RP
+         return null === je ? (0, Ae.n)(Qe) && (ne = Qe) : ae = -1 / 0, je
```

#### 2937. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25147-L25148` → after: `L24954-L24955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24954-L24955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24954-L24955) · [Before (L25147-L25148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L25147-L25148)

```diff
-         1 === RP ? nP("shed", PP, AP, JP.memoryBytes()) : console.warn(`wasm memory: shed again (${PP}): shed ${RP}`, AP.wasmMemoryShed)
-       }), (() => PP.dg.Fq[0])), (0, fP.Y)((() => {
+         1 === je ? ve("shed", ee, le, Qe.memoryBytes()) : console.warn(`wasm memory: shed again (${ee}): shed ${je}`, le.wasmMemoryShed)
+       }), (() => ee.dK.JC[0])), (0, Me.W)((() => {
```

#### 2938. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25155-L25156` → after: `L24962-L24963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24962-L24963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24962-L24963) · [Before (L25155-L25156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L25155-L25156)

```diff
-       const ZP = yP.m.subscribe("appManagerUpdated|gameState", (PP => {
-         "inGame" === PP && (yP.m.unsubscribe(ZP), (0, IP.i)((() => {
+       const ce = we.i.subscribe("appManagerUpdated|gameState", (ee => {
+         "inGame" === ee && (we.i.unsubscribe(ce), (0, oe.g)((() => {
```

#### 2939. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25181-L25183` → after: `L24988-L24990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24988-L24990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24988-L24990) · [Before (L25181-L25183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L25181-L25183)

```diff
-         lP = `${(0,vP.A)(JP)} (${JP}): ${fP}`,
-         wP = `wasm_memory_${PP}_${JP}_m${(0,gP.k)(AP)}`;
-       (0, sP.kz)(new Error(lP), {
+         Ye = `${(0,Ae.C)(Qe)} (${Qe}): ${Me}`,
+         re = `wasm_memory_${ee}_${Qe}_m${(0,Ke.g)(le)}`;
+       (0, ae.Ef)(new Error(Ye), {
```

#### 2940. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25191` → after: `L24998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L24998) · [Before (L25191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L25191)

```diff
-   42725: (PP, JP, RP) => {
+   42687: (ee, Qe, je) => {
```

#### 2941. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25194` → after: `L25001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L25001) · [Before (L25194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L25194)

```diff
-       g: () => SP
+       e: () => Re
```

#### 2942. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25196-L25197` → after: `L25003-L25004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25003-L25004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L25003-L25004) · [Before (L25196-L25197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L25196-L25197)

```diff
-     var AP = RP(41157),
-       fP = RP(4968);
+     var le = je(41120),
+       Me = je(4961);
```

#### 2943. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25202-L25203` → after: `L25009-L25010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25009-L25010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L25009-L25010) · [Before (L25202-L25203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L25202-L25203)

```diff
-       } = PP.og;
-       return "ey" in JP && JP._gl.isContextLost()
+       } = ee.CK;
+       return "Zw" in Qe && Qe._gl.isContextLost()
```

#### 2944. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25210` → after: `L25017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L25017) · [Before (L25210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L25210)

```diff
-       if (!("PU" in PP)) {
+       if (!("sE" in ee)) {
```

#### 2945. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25216` → after: `L25023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L25023) · [Before (L25216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L25216)

```diff
-           GP = (0, AP.c)(JP);
+           ne = (0, le.e)(Qe);
```

#### 2946. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25221-L25222` → after: `L25028-L25029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25028-L25029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L25028-L25029) · [Before (L25221-L25222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L25221-L25222)

```diff
-       const SP = PP.Ky(),
-         GP = SP.ey.add((() => {
+       const Re = ee.Dw(),
+         ne = Re.Zw.add((() => {
```

#### 2947. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25229-L25230` → after: `L25036-L25037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25036-L25037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L25036-L25037) · [Before (L25229-L25230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L25229-L25230)

```diff
-         lP = PP.PU.addOnce((() => {
-           SP.ey.remove(GP)
+         Ye = ee.sE.addOnce((() => {
+           Re.Zw.remove(ne)
```

#### 2948. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25233` → after: `L25040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L25040) · [Before (L25233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L25233)

```diff
-         SP.ey.remove(GP), PP.PU.remove(lP)
+         Re.Zw.remove(ne), ee.sE.remove(Ye)
```

#### 2949. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25237` → after: `L25044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L25044) · [Before (L25237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L25237)

```diff
-   43299: (PP, JP, RP) => {
+   43241: (ee, Qe, je) => {
```

#### 2950. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25243-L25247` → after: `L25050-L25054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25050-L25054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L25050-L25054) · [Before (L25243-L25247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L25243-L25247)

```diff
-     var AP = RP(756),
-       fP = RP(886),
-       sP = RP(1830),
-       SP = RP(2216),
-       GP = RP(1843),
+     var le = je(713),
+       Me = je(856),
+       ae = je(1832),
+       Re = je(2174),
+       ne = je(1837),
```

#### 2951. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25249-L25250` → after: `L25056-L25057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25056-L25057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L25056-L25057) · [Before (L25249-L25250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L25249-L25250)

```diff
-       wP = RP(1070),
-       IP = RP(4989);
+       re = je(1039),
+       oe = je(4973);
```

#### 2952. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25261` → after: `L25068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L25068) · [Before (L25261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L25261)

```diff
-           } = await RP.e(163).then((() => RP(8749)));
+           } = await je.e(163).then((() => je(8691)));
```

#### 2953. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25271-L25272` → after: `L25078-L25079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25078-L25079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L25078-L25079) · [Before (L25271-L25272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L25271-L25272)

```diff
-         SP = (0, lP.e)();
-       AP && null !== SP && await GP.e.reportShaderPackSession(PP, {
+         Re = (0, Ye.b)();
+       le && null !== Re && await ne.b.reportShaderPackSession(ee, {
```

#### 2954. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25275` → after: `L25082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L25082) · [Before (L25275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L25275)

```diff
-         game: (0, sP.g)(JP, fP.v, "other"),
+         game: (0, ae.e)(Qe, Me.s, "other"),
```

#### 2955. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25281` → after: `L25088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L25088) · [Before (L25281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L25281)

```diff
-   37001: (PP, JP, RP) => {
+   37006: (ee, Qe, je) => {
```

#### 2956. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25286` → after: `L25093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L25093) · [Before (L25286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L25286)

```diff
-       d: () => AP
+       b: () => le
```

#### 2957. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25289` → after: `L25096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L25096) · [Before (L25289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L25289)

```diff
-   43710: (PP, JP, RP) => {
+   43669: (ee, Qe, je) => {
```

#### 2958. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25293` → after: `L25099-L25100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25099-L25100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L25099-L25100) · [Before (L25293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L25293)

```diff
-       h: () => lP
+       h: () => ne,
+       j: () => Ye
```

#### 2959. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25304` → after: `L25111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L25111) · [Before (L25304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L25304)

```diff
-       return AP.set(PP, (null !== (JP = AP.get(PP)) && void 0 !== JP ? JP : 0) + 1), sP(), () => {
+       return le.set(ee, (null !== (Qe = le.get(ee)) && void 0 !== Qe ? Qe : 0) + 1), ae(), () => {
```

#### 2960. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25318` → after: `L25125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L25125) · [Before (L25318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L25318)

```diff
-   43907: (PP, JP, RP) => {
+   43838: (ee, Qe, je) => {
```

#### 2961. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25321-L25322` → after: `L25128-L25129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25128-L25129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L25128-L25129) · [Before (L25321-L25322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L25321-L25322)

```diff
-       e: () => sP,
-       f: () => fP
+       g: () => ae,
+       i: () => Me
```

#### 2962. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25356` → after: `L25163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L25163) · [Before (L25356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L25356)

```diff
-   6825: (PP, JP, RP) => {
+   6819: (ee, Qe, je) => {
```

#### 2963. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25358-L25359` → after: `L25165-L25166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25165-L25166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L25165-L25166) · [Before (L25358-L25359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L25358-L25359)

```diff
-       e: () => ZP,
-       h: () => xP
+       d: () => ce,
+       g: () => Pe
```
