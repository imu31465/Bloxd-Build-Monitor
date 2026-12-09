# Changed — Bundle Modifications Report (Part 007 / 168)

- **Updated at**: `2026-12-09T10:25 JST`
- **Part**: `7 / 168` (**415** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 006](part-006.md) · [Part 008 →](part-008.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/100.js` (i61msn.7a9e44af → pj3onf.6e808522 · continued)

- **File**: `bundles/bloxd.io/chunks/js/100.js` (4948 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13)

#### 2239. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17228-L17229` → after: `L16887-L16888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16887-L16888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L16887-L16888) · [Before (L17228-L17229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17228-L17229)

```diff
-           PP.setInput(SP.m.GroundSpeed, JP), PP.setInput(SP.m.ForwardSpeed, RP), PP.setInput(SP.m.VerticalSpeed, AP), PP.setInput(SP.m.TurnRate, fP), PP.setInput(SP.m.OnGround, Math.abs(AP) < HP ? 1 : 0)
-         }(AP, XP / RP, NP / RP, jP / RP, kP / RP), JP._snapNext ? (JP._snapNext = !1, AP.markDiscontinuity()) : AP.addTravel(NP < ZP * XP ? -XP : XP)
+           ee.setInput(Re.g.GroundSpeed, Qe), ee.setInput(Re.g.ForwardSpeed, je), ee.setInput(Re.g.VerticalSpeed, le), ee.setInput(Re.g.TurnRate, Me), ee.setInput(Re.g.OnGround, Math.abs(le) < pe ? 1 : 0)
+         }(le, Ue / je, Je / je, ie / je, ye / je), Qe._snapNext ? (Qe._snapNext = !1, le.markDiscontinuity()) : le.addTravel(Je < ce * Ue ? -Ue : Ue)
```

#### 2240. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17233-L17234` → after: `L16892-L16893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16892-L16893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L16892-L16893) · [Before (L17233-L17234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17233-L17234)

```diff
-       if (!JP._isVehicle || (0, gP.e)(PP, JP.rV)) return Number.NaN;
-       const RP = PP.pY.getState(JP.rV, "meshRotation");
+       if (!Qe._isVehicle || (0, Ke.e)(ee, Qe.oV)) return Number.NaN;
+       const je = ee.qL.getState(Qe.oV, "meshRotation");
```

#### 2241. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17238` → after: `L16897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L16897) · [Before (L17238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17238)

```diff
-   41678: (PP, JP, RP) => {
+   41601: (ee, Qe, je) => {
```

#### 2242. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17252` → after: `L16911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L16911) · [Before (L17252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17252)

```diff
-     var AP = RP(467),
+     var le = je(458),
```

#### 2243. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17254-L17260` → after: `L16913-L16919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16913-L16919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L16913-L16919) · [Before (L17254-L17260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17254-L17260)

```diff
-       sP = RP(41681),
-       SP = RP(41688),
-       GP = RP(898),
-       lP = RP(41695),
-       wP = RP(41255),
-       IP = RP(40959);
-     const gP = 1e3 / GP.d.serverTicksPerSecond,
+       ae = je(41610),
+       Re = je(41618),
+       ne = je(862),
+       Ye = je(41624),
+       re = je(41212),
+       oe = je(40899);
+     const Ke = 1e3 / ne.h.serverTicksPerSecond,
```

#### 2244. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17290` → after: `L16949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L16949) · [Before (L17290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17290)

```diff
-       return AP > RP ? RP / AP : 1
+       return le > je ? je / le : 1
```

#### 2245. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17356` → after: `L17015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17015) · [Before (L17356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17356)

```diff
-         const fP = PP.pY.getState(JP, "smoothToServerPos");
+         const Me = ee.qL.getState(Qe, "smoothToServerPos");
```

#### 2246. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17358` → after: `L17017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17017) · [Before (L17358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17358)

```diff
-         JP = null === (AP = PP.pY.qsP(JP)) || void 0 === AP ? void 0 : AP.Hy
+         Qe = null === (le = ee.qL.Bae(Qe)) || void 0 === le ? void 0 : le.Jw
```

#### 2247. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17368` → after: `L17027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17027) · [Before (L17368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17368)

```diff
-       return !(null === PP || void 0 === PP || !PP.isEnabled()) && (!("jU" in PP) || PP.isVisible && (null === JP || (0, lP.f)(PP, JP)))
+       return !(null === ee || void 0 === ee || !ee.isEnabled()) && (!("OE" in ee) || ee.isVisible && (null === Qe || (0, Ye.g)(ee, Qe)))
```

#### 2248. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17373-L17375` → after: `L17032-L17034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17032-L17034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17032-L17034) · [Before (L17373-L17375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17373-L17375)

```diff
-       const RP = JP.rV;
-       if (PP.pY.qsP(RP)) return;
-       const AP = PP.pY.FPP(RP).sJP,
+       const je = Qe.oV;
+       if (ee.qL.Bae(je)) return;
+       const le = ee.qL.Iee(je).oQe,
```

#### 2249. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17379` → after: `L17038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17038) · [Before (L17379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17379)

```diff
-       PP.pY.setPosition(RP, aP(JP._skipped, JP._clock.ms, WP)), TP(JP), kP.clear(), qP(PP, RP, AP[0] - fP, AP[1] - sP, AP[2] - SP)
+       ee.qL.setPosition(je, Fe(Qe._skipped, Qe._clock.ms, Be)), he(Qe), ye.clear(), Ie(ee, je, le[0] - Me, le[1] - ae, le[2] - Re)
```

#### 2250. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17383-L17384` → after: `L17042-L17043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17042-L17043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17042-L17043) · [Before (L17383-L17384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17383-L17384)

```diff
-       const AP = PP.pY.getState(JP, "smoothToServerPos");
-       return null !== AP && void 0 !== AP && AP._skipping && !PP.pY.qsP(JP) ? aP(AP._skipped, AP._clock.ms, RP) : (fP().copy(RP, PP.pY.YH(JP)), RP)
+       const le = ee.qL.getState(Qe, "smoothToServerPos");
+       return null !== le && void 0 !== le && le._skipping && !ee.qL.Bae(Qe) ? Fe(le._skipped, le._clock.ms, je) : (Me().copy(je, ee.qL.nG(Qe)), je)
```

#### 2251. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17388` → after: `L17047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17047) · [Before (L17388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17388)

```diff
-       return PP.pY.xfP(JP, "smoothToServerPos") ? cP(PP, JP, RP) : fP().add(RP, PP.pY.FPP(JP).sJP, PP.tj)
+       return ee.qL.aMe(Qe, "smoothToServerPos") ? We(ee, Qe, je) : Me().add(je, ee.qL.Iee(Qe).oQe, ee.oA)
```

#### 2252. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17397-L17400` → after: `L17056-L17059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17056-L17059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17056-L17059) · [Before (L17397-L17400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17397-L17400)

```diff
-         pY: GP
-       } = PP, lP = PP.og.aU, IP = GP.FPP(JP).sJP, gP = GP.tfP(JP);
-       if (null !== gP && void 0 !== gP && gP.ISP) {
-         if (gP.ISP.gSP) {
+         qL: ne
+       } = ee, Ye = ee.CK.XE, oe = ne.Iee(Qe).oQe, Ke = ne.WMe(Qe);
+       if (null !== Ke && void 0 !== Ke && Ke.QRe) {
+         if (Ke.QRe.jRe) {
```

#### 2253. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17404` → after: `L17063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17063) · [Before (L17404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17404)

```diff
-           lP.setPosition(gP.WU, IP[0] + PP[0], IP[1] + PP[1], IP[2] + PP[2])
+           Ye.setPosition(Ke.uE, oe[0] + ee[0], oe[1] + ee[1], oe[2] + ee[2])
```

#### 2254. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17410` → after: `L17069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17069) · [Before (L17410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17410)

```diff
-         (0, wP.t)(PP, PP.position.x + RP, PP.position.y + AP, PP.position.z + fP), PP.LsP()
+         (0, re.o)(ee, ee.position.x + je, ee.position.y + le, ee.position.z + Me), ee.Yae()
```

#### 2255. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17412` → after: `L17071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17071) · [Before (L17412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17412)

```diff
-       const jP = GP.getState(JP, GP.names.kg);
+       const ie = ne.getState(Qe, ne.names.sK);
```

#### 2256. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17415-L17418` → after: `L17074-L17077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17074-L17077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17074-L17077) · [Before (L17415-L17418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17415-L17418)

```diff
-       vP && (0, wP.t)(vP, vP.position.x + RP, vP.position.y + AP, vP.position.z + fP);
-       for (const wP of GP.YV(GP.names.eT))
-         if (wP.Hy === JP) {
-           const JP = GP.FPP(wP.rV).sJP,
+       Ae && (0, re.o)(Ae, Ae.position.x + je, Ae.position.y + le, Ae.position.z + Me);
+       for (const re of ne.rV(ne.names.iL))
+         if (re.Jw === Qe) {
+           const Qe = ne.Iee(re.oV).oQe,
```

#### 2257. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17422` → after: `L17081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17081) · [Before (L17422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17422)

```diff
-           JP[0] += RP, JP[1] += AP, JP[2] += fP, qP(PP, wP.rV, JP[0] - sP, JP[1] - SP, JP[2] - lP)
+           Qe[0] += je, Qe[1] += le, Qe[2] += Me, Ie(ee, re.oV, Qe[0] - ae, Qe[1] - Re, Qe[2] - Ye)
```

#### 2258. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17427-L17428` → after: `L17086-L17087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17086-L17087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17086-L17087) · [Before (L17427-L17428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17427-L17428)

```diff
-       const AP = PP.XfP,
-         fP = PP.sJP,
+       const le = ee.pMe,
+         Me = ee.oQe,
```

#### 2259. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17436-L17437` → after: `L17095-L17096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17095-L17096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17095-L17096) · [Before (L17436-L17437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17436-L17437)

```diff
-       const JP = PP.og.aU,
-         RP = PP.pY.PsP(PP.pY.names.kg),
+       const Qe = ee.CK.XE,
+         je = ee.qL.bMe(ee.qL.names.sK),
```

#### 2260. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17442` → after: `L17101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17101) · [Before (L17442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17442)

```diff
-       }, (() => new SP.b(0, 0, 0, 0)));
+       }, (() => new Re.c(0, 0, 0, 0)));
```

#### 2261. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17464-L17465` → after: `L17123-L17124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17123-L17124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17123-L17124) · [Before (L17464-L17465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17464-L17465)

```diff
-         const AP = PP.pY.tfP(RP);
-         return !!AP && (null !== AP.WU ? JP.has(AP.WU) && JP.getActuallyVisible(AP.WU) : oP(AP.mesh, wP))
+         const le = ee.qL.WMe(je);
+         return !!le && (null !== le.uE ? Qe.has(le.uE) && Qe.getActuallyVisible(le.uE) : qe(le.mesh, re))
```

#### 2262. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17471` → after: `L17130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17130) · [Before (L17471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17471)

```diff
-           AP.add(JP), JP = null === (RP = PP.pY.qsP(JP)) || void 0 === RP ? void 0 : RP.Hy
+           le.add(Qe), Qe = null === (je = ee.qL.Bae(Qe)) || void 0 === je ? void 0 : je.Jw
```

#### 2263. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17479` → after: `L17138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17138) · [Before (L17479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17479)

```diff
-           const RP = PP.og.YM(),
+           const je = ee.CK.yE(),
```

#### 2264. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17482-L17484` → after: `L17141-L17143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17141-L17143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17141-L17143) · [Before (L17482-L17484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17482-L17484)

```diff
-           wP = null, PP.og.ySP() ? wP = null !== (SP = RP.frustumPlanes) && void 0 !== SP ? SP : null : null !== fP && (sP.d.GetPlanesToRef(fP.getTransformationMatrix(), lP), wP = lP), YP(null === (JP = PP.pY.qsP(PP.camera.NPP)) || void 0 === JP ? void 0 : JP.Hy);
-           for (const AP of PP.pY.YV(PP.pY.names.eT)) hP(AP.rV) && YP(AP.Hy);
-           for (const AP of PP.pY.YV("lineToEntity")) oP(AP._line, wP) && (YP(AP.rV), YP(AP._targetEId))
+           re = null, ee.CK.aRe() ? re = null !== (Re = je.frustumPlanes) && void 0 !== Re ? Re : null : null !== Me && (ae.e.GetPlanesToRef(Me.getTransformationMatrix(), Ye), re = Ye), ge(null === (Qe = ee.qL.Bae(ee.camera.Cee)) || void 0 === Qe ? void 0 : Qe.Jw);
+           for (const le of ee.qL.rV(ee.qL.names.iL)) Ge(le.oV) && ge(le.Jw);
+           for (const le of ee.qL.rV("lineToEntity")) qe(le._line, re) && (ge(le.oV), ge(le._targetEId))
```

#### 2265. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17501` → after: `L17160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17160) · [Before (L17501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17501)

```diff
-         RY: function(PP, JP) {
+         cL: function(ee, Qe) {
```

#### 2266. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17504` → after: `L17163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17163) · [Before (L17504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17504)

```diff
-         WK: function(PP, JP) {
+         YH: function(ee, Qe) {
```

#### 2267. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17507` → after: `L17166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17166) · [Before (L17507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17507)

```diff
-         ZY: function(JP, RP) {
+         sL: function(Qe, je) {
```

#### 2268. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17510` → after: `L17169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17169) · [Before (L17510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17510)

```diff
-             sP = PP.tj;
+             ae = ee.oA;
```

#### 2269. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17519` → after: `L17178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17178) · [Before (L17519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17519)

```diff
-               AP._awakeIndex >= 0 || eP(PP.pY.FPP(AP.rV), AP.serverPosition, RP) || TP(AP)
+               le._awakeIndex >= 0 || He(ee.qL.Iee(le.oV), le.serverPosition, je) || he(le)
```

#### 2270. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17526` → after: `L17185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17185) · [Before (L17526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17526)

```diff
-               gP = PP.pY.FPP(RP.rV);
+               Ke = ee.qL.Iee(je.oV);
```

#### 2271. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17532-L17534` → after: `L17191-L17193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17191-L17193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17191-L17193) · [Before (L17532-L17534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17532-L17534)

```diff
-             const vP = PP.pY.tfP(RP.rV);
-             if (!vP || !(null !== (SP = null === (lP = vP.ISP) || void 0 === lP ? void 0 : lP.gSP) && void 0 !== SP ? SP : null === (wP = vP.mesh) || void 0 === wP ? void 0 : wP.isEnabled())) {
-               RP._skipping = !1, PP.pY.setPosition(RP.rV, IP);
+             const Ae = ee.qL.WMe(je.oV);
+             if (!Ae || !(null !== (Re = null === (Ye = Ae.QRe) || void 0 === Ye ? void 0 : Ye.jRe) && void 0 !== Re ? Re : null === (re = Ae.mesh) || void 0 === re ? void 0 : re.isEnabled())) {
+               je._skipping = !1, ee.qL.setPosition(je.oV, oe);
```

#### 2272. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17537-L17538` → after: `L17196-L17197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17196-L17197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17196-L17197) · [Before (L17537-L17538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17537-L17538)

```diff
-             if (null !== vP.WU && WP(RP.rV, vP.WU)) {
-               iP(RP, gP.position, AP, JP), PP.pY.setPosition(RP.rV, IP);
+             if (null !== Ae.uE && Be(je.oV, Ae.uE)) {
+               te(je, Ke.position, le, Qe), ee.qL.setPosition(je.oV, oe);
```

#### 2273. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17544` → after: `L17203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17203) · [Before (L17544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17544)

```diff
-             (pP > 100 || pP < zP) && fP().copy(yP, IP), PP.pY.setPosition(RP.rV, yP)
+             (Ne > 100 || Ne < fe) && Me().copy(we, oe), ee.qL.setPosition(je.oV, we)
```

#### 2274. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17550` → after: `L17209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17209) · [Before (L17550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17550)

```diff
-   41675: (PP, JP, RP) => {
+   41597: (ee, Qe, je) => {
```

#### 2275. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17557-L17560` → after: `L17216-L17219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17216-L17219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17216-L17219) · [Before (L17557-L17560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17557-L17560)

```diff
-     var AP = RP(2356),
-       fP = RP(40959);
-     var sP = RP(41678),
-       SP = RP(41699);
+     var le = je(2311),
+       Me = je(40899);
+     var ae = je(41601),
+       Re = je(41629);
```

#### 2276. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17568-L17569` → after: `L17227-L17228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17227-L17228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17227-L17228) · [Before (L17568-L17569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17568-L17569)

```diff
-           WU: null,
-           ISP: null,
+           uE: null,
+           QRe: null,
```

#### 2277. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17580` → after: `L17239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17239) · [Before (L17580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17580)

```diff
-         RY: function(PP, JP) {
+         cL: function(ee, Qe) {
```

#### 2278. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17583-L17584` → after: `L17242-L17243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17242-L17243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17242-L17243) · [Before (L17583-L17584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17583-L17584)

```diff
-         ZY: function(JP, RP) {
-           for (const AP of RP) PP.pY.xfP(AP.rV, "humanoidMesh") || lP(PP, AP, JP), AP.ISP.gSP && ((0, fP.pausesOutOfView)(PP, AP.rV, AP.WU) ? AP._pausedDt += JP : vP(PP, AP, JP))
+         sL: function(Qe, je) {
+           for (const le of je) ee.qL.aMe(le.oV, "humanoidMesh") || Ye(ee, le, Qe), le.QRe.jRe && ((0, Me.pausesOutOfView)(ee, le.oV, le.uE) ? le._pausedDt += Qe : Ae(ee, le, Qe))
```

#### 2279. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17590` → after: `L17249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17249) · [Before (L17590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17590)

```diff
-       const [AP, fP, SP] = (0, sP.getDrawnPosition)(PP, JP.rV, wP), GP = JP._drawnPosition;
+       const [le, Me, Re] = (0, ae.getDrawnPosition)(ee, Qe.oV, re), ne = Qe._drawnPosition;
```

#### 2280. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17602` → after: `L17261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17261) · [Before (L17602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17602)

```diff
-       const RP = PP.pY.getState(JP, "updateWalkingState");
+       const je = ee.qL.getState(Qe, "updateWalkingState");
```

#### 2281. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17610-L17611` → after: `L17269-L17270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17269-L17270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17269-L17270) · [Before (L17610-L17611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17610-L17611)

```diff
-           const fP = JP.rV,
-             sP = PP.pY.getState(fP, "humanoidMesh");
+           const Me = Qe.oV,
+             ae = ee.qL.getState(Me, "humanoidMesh");
```

#### 2282. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17614` → after: `L17273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17273) · [Before (L17614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17614)

```diff
-             const JP = PP.pY.JsP(fP);
+             const Qe = ee.qL.dMe(Me);
```

#### 2283. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17617-L17619` → after: `L17276-L17278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17276-L17278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17276-L17278) · [Before (L17617-L17619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17617-L17619)

```diff
-               const sP = null === (RP = PP.pY.qsP(JP)) || void 0 === RP ? void 0 : RP.Hy;
-               return null === (AP = null !== (fP = sP ? PP.pY.JsP(sP) : null) && void 0 !== fP ? fP : PP.pY.JsP(JP)) || void 0 === AP ? void 0 : AP.speed
-             }(PP, fP)) && void 0 !== SP ? SP : JP.speed, void(gP = null !== (GP = sP.maxWalkingAngleOverride) && void 0 !== GP ? GP : JP.crouching ? .5 : null)
+               const ae = null === (je = ee.qL.Bae(Qe)) || void 0 === je ? void 0 : je.Jw;
+               return null === (le = null !== (Me = ae ? ee.qL.dMe(ae) : null) && void 0 !== Me ? Me : ee.qL.dMe(Qe)) || void 0 === le ? void 0 : le.speed
+             }(ee, Me)) && void 0 !== Re ? Re : Qe.speed, void(Ke = null !== (ne = ae.maxWalkingAngleOverride) && void 0 !== ne ? ne : Qe.crouching ? .5 : null)
```

#### 2284. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17621` → after: `L17280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17280) · [Before (L17621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17621)

```diff
-           IP = JP.drawnSpeed, gP = null !== (RP = null === (AP = PP.pY.getState(fP, "fourLeggedMesh")) || void 0 === AP ? void 0 : AP.maxWalkingAngleOverride) && void 0 !== RP ? RP : null
+           oe = Qe.drawnSpeed, Ke = null !== (je = null === (le = ee.qL.getState(Me, "fourLeggedMesh")) || void 0 === le ? void 0 : le.maxWalkingAngleOverride) && void 0 !== je ? je : null
```

#### 2285. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17628` → after: `L17287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17287) · [Before (L17628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17628)

```diff
-       const GP = (sP ? AP : 1.3 * SP.b) * RP / (2 * JP.walkingLegSwingDuration);
+       const ne = (ae ? le : 1.3 * Re.d) * je / (2 * Qe.walkingLegSwingDuration);
```

#### 2286. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17633` → after: `L17292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17292) · [Before (L17633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17633)

```diff
-       JP.walkingAngle = fP * Math.sin(lP * Math.PI / 2), JP._walkingSwingCoefficient = lP, sP && (JP.walkCycle = (0, SP.c)(JP.walkCycle, JP.walkWeight, GP, lP, JP._walkingSwingDirection)), JP.walkWeight = (0, SP.f)(JP.walkWeight, sP, GP)
+       Qe.walkingAngle = Me * Math.sin(Ye * Math.PI / 2), Qe._walkingSwingCoefficient = Ye, ae && (Qe.walkCycle = (0, Re.h)(Qe.walkCycle, Qe.walkWeight, ne, Ye, Qe._walkingSwingDirection)), Qe.walkWeight = (0, Re.i)(Qe.walkWeight, ae, ne)
```

#### 2287. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17637` → after: `L17296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17296) · [Before (L17637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17637)

```diff
-       return null !== JP ? JP : (0, AP.e)(.16 * (PP - SP.b) + .9, .9, 1.4)
+       return null !== Qe ? Qe : (0, le.e)(.16 * (ee - Re.d) + .9, .9, 1.4)
```

#### 2288. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17645` → after: `L17304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17304) · [Before (L17645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17645)

```diff
-   41610: (PP, JP, RP) => {
+   41536: (ee, Qe, je) => {
```

#### 2289. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17647-L17648` → after: `L17306-L17307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17306-L17307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17306-L17307) · [Before (L17647-L17648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17647-L17648)

```diff
-       e: () => GP,
-       h: () => SP
+       d: () => ne,
+       f: () => Re
```

#### 2290. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17650` → after: `L17309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17309) · [Before (L17650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17650)

```diff
-     const AP = new(RP(39496).d)(new URL(RP.p + RP.u(62), RP.b), {
+     const le = new(je(39426).e)(new URL(je.p + je.u(62), je.b), {
```

#### 2291. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17654-L17656` → after: `L17313-L17315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17313-L17315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17313-L17315) · [Before (L17654-L17656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17654-L17656)

```diff
-     var fP = RP(41619),
-       sP = RP(5073);
-     const SP = new fP.c((async () => {
+     var Me = je(41542),
+       ae = je(5055);
+     const Re = new Me.d((async () => {
```

#### 2292. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17674` → after: `L17333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17333) · [Before (L17674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17674)

```diff
-         const PP = await RP.e(268).then((() => RP(57581)));
+         const ee = await je.e(268).then((() => je(57363)));
```

#### 2293. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17693` → after: `L17352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17352) · [Before (L17693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17693)

```diff
-   41893: (PP, JP, RP) => {
+   41824: (ee, Qe, je) => {
```

#### 2294. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17695` → after: `L17354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17354) · [Before (L17695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17695)

```diff
-       c: () => sP,
+       b: () => ae,
```

#### 2295. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17699-L17701` → after: `L17357-L17360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17357-L17360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17357-L17360) · [Before (L17699-L17701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17699-L17701)

```diff
-       h: () => gP,
-       l: () => vP,
-       o: () => yP
+       i: () => pe,
+       m: () => Ke,
+       o: () => Ae,
+       r: () => we
```

#### 2296. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17703` → after: `L17362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17362) · [Before (L17703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17703)

```diff
-     var AP = RP(11675);
+     var le = je(11670);
```

#### 2297. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17725` → after: `L17384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17384) · [Before (L17725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17725)

```diff
-         boxes: AP.m.map(fP),
+         boxes: le.p.map(Me),
```

#### 2298. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17730` → after: `L17389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17389) · [Before (L17730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17730)

```diff
-         boxes: AP.q.map(fP),
+         boxes: le.r.map(Me),
```

#### 2299. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17743-L17744` → after: `L17402-L17403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17402-L17403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17402-L17403) · [Before (L17743-L17744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17743-L17744)

```diff
-         inner: wP("innerStairs", AP.o.innerLeft),
-         outer: wP("outerStairs", AP.o.outerLeft)
+         inner: re("innerStairs", le.q.innerLeft),
+         outer: re("outerStairs", le.q.outerLeft)
```

#### 2300. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17747-L17748` → after: `L17406-L17407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17406-L17407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17406-L17407) · [Before (L17747-L17748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17747-L17748)

```diff
-         inner: wP("upsideDownInnerStairs", AP.s.innerLeft),
-         outer: wP("upsideDownOuterStairs", AP.s.outerLeft)
+         inner: re("upsideDownInnerStairs", le.t.innerLeft),
+         outer: re("upsideDownOuterStairs", le.t.outerLeft)
```

#### 2301. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17754` → after: `L17413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17413) · [Before (L17754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17754)

```diff
-           if (null === JP) return PP ? lP : GP;
+           if (null === Qe) return ee ? Ye : ne;
```

#### 2302. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17759` → after: `L17418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17418) · [Before (L17759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17759)

```diff
-       return 0 === fP ? AP : {
+       return 0 === Me ? le : {
```

#### 2303. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17761` → after: `L17420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17420) · [Before (L17761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17761)

```diff
-         key: `${AP.key}|turn${fP}`,
+         key: `${le.key}|turn${Me}`,
```

#### 2304. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17802` → after: `L17461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17461) · [Before (L17802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17802)

```diff
-         throw new Error(`Box face ${JP} has no axis for uv ${PP}`)
+         throw new Error(`Box face ${Qe} has no axis for uv ${ee}`)
```

#### 2305. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17858` → after: `L17517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17517) · [Before (L17858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17858)

```diff
-   41513: (PP, JP, RP) => {
+   41458: (ee, Qe, je) => {
```

#### 2306. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17860` → after: `L17519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17519) · [Before (L17860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17860)

```diff
-       e: () => wP
+       d: () => re
```

#### 2307. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17862` → after: `L17521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17521) · [Before (L17862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17862)

```diff
-     var AP = RP(467),
+     var le = je(458),
```

#### 2308. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17864` → after: `L17523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17523) · [Before (L17864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17864)

```diff
-       sP = RP(41521);
+       ae = je(41460);
```

#### 2309. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17870` → after: `L17529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17529) · [Before (L17870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17870)

```diff
-       return wP.isCameraDetachedFromPlayer(PP) && null !== (JP = SP.get(PP)) && void 0 !== JP ? JP : null
+       return re.isCameraDetachedFromPlayer(ee) && null !== (Qe = Re.get(ee)) && void 0 !== Qe ? Qe : null
```

#### 2310. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17875` → after: `L17534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17534) · [Before (L17875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17875)

```diff
-         return !PP.pY.qsP(PP.camera.NPP)
+         return !ee.qL.Bae(ee.camera.Cee)
```

#### 2311. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17882` → after: `L17541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17541) · [Before (L17882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17882)

```diff
-         const GP = PP.pY.qsP(PP.camera.NPP);
+         const ne = ee.qL.Bae(ee.camera.Cee);
```

#### 2312. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17888` → after: `L17547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17547) · [Before (L17888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17888)

```diff
-           wP = PP.og.iJP().WJP;
+           re = ee.CK.zQe().LQe;
```

#### 2313. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17890-L17891` → after: `L17549-L17550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17549-L17550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17549-L17550) · [Before (L17890-L17891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17890-L17891)

```diff
-           followEntity: GP.Hy,
-           CsP: GP.CsP,
+           followEntity: ne.Jw,
+           Jae: ne.Jae,
```

#### 2314. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17893` → after: `L17552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17552) · [Before (L17893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17893)

```diff
-           savedZoomDistance: PP.camera.kPP,
+           savedZoomDistance: ee.camera.kee,
```

#### 2315. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17895` → after: `L17554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17554) · [Before (L17895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17895)

```diff
-           facingMode: null !== (RP = sP.facingMode) && void 0 !== RP ? RP : "frozen",
+           facingMode: null !== (je = ae.facingMode) && void 0 !== je ? je : "frozen",
```

#### 2316. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17898-L17900` → after: `L17557-L17559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17557-L17559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17557-L17559) · [Before (L17898-L17900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17898-L17900)

```diff
-         }), PP.camera.kPP = 0, PP.camera.ePP = 0, wP[0] = 0, wP[1] = 0, PP.pY.JsP(PP.gM).heading = lP.heading, PP.pY.cV(PP.camera.NPP, PP.pY.names.eT);
-         const IP = null !== (fP = sP.position) && void 0 !== fP ? fP : PP.camera.wJP();
-         return PP.pY.setPosition(PP.camera.NPP, [IP[0], IP[1], IP[2]]), AP(PP), !0
+         }), ee.camera.kee = 0, ee.camera.Xee = 0, re[0] = 0, re[1] = 0, ee.qL.dMe(ee.TE).heading = Ye.heading, ee.qL.cV(ee.camera.Cee, ee.qL.names.iL);
+         const oe = null !== (Me = ae.position) && void 0 !== Me ? Me : ee.camera.fQe();
+         return ee.qL.setPosition(ee.camera.Cee, [oe[0], oe[1], oe[2]]), le(ee), !0
```

#### 2317. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17905` → after: `L17564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17564) · [Before (L17905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17905)

```diff
-         null === (JP = PP.pY.hsP(PP.gM)) || void 0 === JP || JP.CvP()
+         null === (Qe = ee.qL.wae(ee.TE)) || void 0 === Qe || Qe.vAe()
```

#### 2318. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17915` → after: `L17574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17574) · [Before (L17915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17915)

```diff
-         return null !== (JP = null === (RP = lP(PP)) || void 0 === RP ? void 0 : RP.facing.heading) && void 0 !== JP ? JP : PP.camera.heading
+         return null !== (Qe = null === (je = Ye(ee)) || void 0 === je ? void 0 : je.facing.heading) && void 0 !== Qe ? Qe : ee.camera.heading
```

#### 2319. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17920` → after: `L17579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17579) · [Before (L17920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17920)

```diff
-         if (!RP) return fP().copy(JP, PP.camera.pJP());
+         if (!je) return Me().copy(Qe, ee.camera.cQe());
```

#### 2320. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17932-L17933` → after: `L17591-L17592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17591-L17592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17591-L17592) · [Before (L17932-L17933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17932-L17933)

```diff
-         PP.pY.oV(PP.camera.NPP, PP.pY.names.eT, {
-           Hy: RP.followEntity,
+         ee.qL.KV(ee.camera.Cee, ee.qL.names.iL, {
+           Jw: je.followEntity,
```

#### 2321. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17935-L17937` → after: `L17594-L17596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17594-L17596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17594-L17596) · [Before (L17935-L17937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17935-L17937)

```diff
-           CsP: RP.CsP
-         }), PP.camera.kPP = RP.savedZoomDistance, PP.camera.ePP = RP.savedZoomDistance;
-         const fP = PP.og.iJP().WJP;
+           Jae: je.Jae
+         }), ee.camera.kee = je.savedZoomDistance, ee.camera.Xee = je.savedZoomDistance;
+         const Me = ee.CK.zQe().LQe;
```

#### 2322. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17941` → after: `L17600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17600) · [Before (L17941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17941)

```diff
-         return null !== (JP = null === (RP = lP(PP)) || void 0 === RP ? void 0 : RP.savedZoomDistance) && void 0 !== JP ? JP : 0
+         return null !== (Qe = null === (je = Ye(ee)) || void 0 === je ? void 0 : je.savedZoomDistance) && void 0 !== Qe ? Qe : 0
```

#### 2323. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17944` → after: `L17603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17603) · [Before (L17944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17944)

```diff
-         return null !== (JP = null === (RP = lP(PP)) || void 0 === RP ? void 0 : RP.savedRigShift) && void 0 !== JP ? JP : GP
+         return null !== (Qe = null === (je = Ye(ee)) || void 0 === je ? void 0 : je.savedRigShift) && void 0 !== Qe ? Qe : ne
```

#### 2324. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17947-L17948` → after: `L17606-L17607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17606-L17607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17606-L17607) · [Before (L17947-L17948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17947-L17948)

```diff
-           AP = RP && PP.pY.FPP(RP.followEntity);
-         return !!AP && (RP.CsP ? RP.CsP(JP, !0, RP.followOffset) : fP().copy(JP, RP.followOffset), fP().add(JP, AP.sJP, JP), !0)
+           le = je && ee.qL.Iee(je.followEntity);
+         return !!le && (je.Jae ? je.Jae(Qe, !0, je.followOffset) : Me().copy(Qe, je.followOffset), Me().add(Qe, le.oQe, Qe), !0)
```

#### 2325. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17957` → after: `L17616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17616) · [Before (L17957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17957)

```diff
-         return null !== (JP = null === (RP = lP(PP)) || void 0 === RP ? void 0 : RP.facing.pitch) && void 0 !== JP ? JP : PP.camera.pitch
+         return null !== (Qe = null === (je = Ye(ee)) || void 0 === je ? void 0 : je.facing.pitch) && void 0 !== Qe ? Qe : ee.camera.pitch
```

#### 2326. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17961` → after: `L17620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17620) · [Before (L17961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17961)

```diff
-         return jP(PP) ? gP(PP, JP) : fP().copy(JP, PP.camera.pJP())
+         return ie(ee) ? Ke(ee, Qe) : Me().copy(Qe, ee.camera.cQe())
```

#### 2327. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17970` → after: `L17629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17629) · [Before (L17970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17970)

```diff
-         JP(PP) ? PP.pY.setPosition(PP.camera.NPP, AP) : RP(PP, {
+         Qe(ee) ? ee.qL.setPosition(ee.camera.Cee, le) : je(ee, {
```

#### 2328. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17975` → after: `L17634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17634) · [Before (L17975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17975)

```diff
-         const lP = PP.pY.JsP(PP.gM);
+         const Ye = ee.qL.dMe(ee.TE);
```

#### 2329. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17980` → after: `L17639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17639) · [Before (L17980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17980)

```diff
-   41707: (PP, JP, RP) => {
+   41637: (ee, Qe, je) => {
```

#### 2330. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17982` → after: `L17641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17641) · [Before (L17982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17982)

```diff
-       c: () => gP,
+       d: () => Ke,
```

#### 2331. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17984` → after: `L17643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17643) · [Before (L17984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17984)

```diff
-       h: () => wP
+       i: () => re
```

#### 2332. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17986` → after: `L17645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17645) · [Before (L17986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17986)

```diff
-     var AP = RP(41715);
+     var le = je(41641);
```

#### 2333. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L17995` → after: `L17654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17654) · [Before (L17995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L17995)

```diff
-         Yp: AP
+         TN: le
```

#### 2334. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18029` → after: `L17688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17688) · [Before (L18029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18029)

```diff
-       return (JP, RP, fP) => PP.dg.yPP(JP, RP, fP) ? "ground" : PP.dg.lRP(JP, RP, fP) ? "water" === (0, AP.t)(PP.dg.vPP(JP, RP, fP)) ? "ground" : "hazard" : "empty"
+       return (Qe, je, Me) => ee.dK.Nee(Qe, je, Me) ? "ground" : ee.dK.Yje(Qe, je, Me) ? "water" === (0, le.p)(ee.dK.wee(Qe, je, Me)) ? "ground" : "hazard" : "empty"
```

#### 2335. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18032` → after: `L17691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17691) · [Before (L18032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18032)

```diff
-   42369: (PP, JP, RP) => {
+   42326: (ee, Qe, je) => {
```

#### 2336. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18036-L18037` → after: `L17695-L17696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17695-L17696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17695-L17696) · [Before (L18036-L18037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18036-L18037)

```diff
-     var AP = RP(42164),
-       fP = RP(467),
+     var le = je(42099),
+       Me = je(458),
```

#### 2337. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18039-L18047` → after: `L17698-L17706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17698-L17706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17698-L17706) · [Before (L18039-L18047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18039-L18047)

```diff
-       SP = RP(898),
-       GP = RP(42378),
-       lP = RP(42191),
-       wP = RP(4e4),
-       IP = RP(40004),
-       gP = RP(3007),
-       jP = RP(3127),
-       vP = RP(759),
-       yP = RP(3587);
+       Re = je(862),
+       ne = je(42328),
+       Ye = je(42129),
+       re = je(39972),
+       oe = je(39981),
+       Ke = je(2960),
+       ie = je(3077),
+       Ae = je(718),
+       we = je(3600);
```

#### 2338. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18071` → after: `L17730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17730) · [Before (L18071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18071)

```diff
-           blendMode: yP.g.Standard
+           blendMode: we.e.Standard
```

#### 2339. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18074` → after: `L17733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17733) · [Before (L18074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18074)

```diff
-           PP.playParticleEffect(JP, GP ? RP : null)
+           ee.playParticleEffect(Qe, ne ? je : null)
```

#### 2340. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18136-L18138` → after: `L17795-L17797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17795-L17797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17795-L17797) · [Before (L18136-L18138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18136-L18138)

```diff
-     var LP = RP(465),
-       HP = RP(762),
-       ZP = RP(457);
+     var me = je(452),
+       pe = je(726),
+       ce = je(450);
```

#### 2341. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18165` → after: `L17824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17824) · [Before (L18165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18165)

```diff
-         Cj: 2.5,
+         nA: 2.5,
```

#### 2342. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18196` → after: `L17855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17855) · [Before (L18196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18196)

```diff
-           blendMode: yP.g.OneOne
+           blendMode: we.e.OneOne
```

#### 2343. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18315` → after: `L17974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17974) · [Before (L18315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18315)

```diff
-           Cj: 0,
+           nA: 0,
```

#### 2344. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18333` → after: `L17992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R17992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L17992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L17992) · [Before (L18333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18333)

```diff
-           Cj: 0,
+           nA: 0,
```

#### 2345. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18353` → after: `L18012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18012) · [Before (L18353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18353)

```diff
-           Cj: 0,
+           nA: 0,
```

#### 2346. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18412` → after: `L18071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18071) · [Before (L18412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18412)

```diff
-         ...Object.fromEntries(HP.s.map((PP => [(0, ZP.pc)(PP), {
+         ...Object.fromEntries(pe.w.map((ee => [(0, ce.kc)(ee), {
```

#### 2347. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18532` → after: `L18191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18191) · [Before (L18532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18532)

```diff
-         ...Object.fromEntries(LP.g.map((PP => [PP, WP]))),
+         ...Object.fromEntries(me.h.map((ee => [ee, Be]))),
```

#### 2348. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18537` → after: `L18196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18196) · [Before (L18537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18537)

```diff
-           Cj: 0,
+           nA: 0,
```

#### 2349. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18546` → after: `L18205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18205) · [Before (L18546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18546)

```diff
-           Cj: 0,
+           nA: 0,
```

#### 2350. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18572` → after: `L18231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18231) · [Before (L18572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18572)

```diff
-           Cj: .05,
+           nA: .05,
```

#### 2351. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18588` → after: `L18247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18247) · [Before (L18588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18588)

```diff
-         this.bloxd = PP, this.eId = JP, this.mj = void 0, this.type = void 0, this.spawnTime = void 0, this.distToPlayerInterval = void 0, this.autoRemoveTimeout = void 0, this.mj = PP.mj, this.type = (0, AP.e)(RP).item, this.spawnTime = Date.now()
+         this.bloxd = ee, this.eId = Qe, this.xi = void 0, this.type = void 0, this.spawnTime = void 0, this.distToPlayerInterval = void 0, this.autoRemoveTimeout = void 0, this.xi = ee.xi, this.type = (0, le.h)(je).item, this.spawnTime = Date.now()
```

#### 2352. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18592` → after: `L18251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18251) · [Before (L18592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18592)

```diff
-         this.mj.pY.deleteEntity(this.eId)
+         this.xi.qL.deleteEntity(this.eId)
```

#### 2353. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18599` → after: `L18258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18258) · [Before (L18599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18599)

```diff
-           mj: JP
+           xi: Qe
```

#### 2354. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18601` → after: `L18260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18260) · [Before (L18601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18601)

```diff
-           pY: RP
+           qL: je
```

#### 2355. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18606` → after: `L18265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18265) · [Before (L18606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18606)

```diff
-         RP.add([PP.x, PP.y, PP.z], fP, sP, null, null, !1, !1, this.eId), RP.oV(this.eId, RP.names.smoothToServerPos);
+         je.add([ee.x, ee.y, ee.z], Me, ae, null, null, !1, !1, this.eId), je.KV(this.eId, je.names.smoothToServerPos);
```

#### 2356. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18609` → after: `L18268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18268) · [Before (L18609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18609)

```diff
-         } = (0, AP.e)(PP.type);
+         } = (0, le.h)(ee.type);
```

#### 2357. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18611-L18612` → after: `L18270-L18271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18270-L18271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18270-L18271) · [Before (L18611-L18612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18611-L18612)

```diff
-           if (SP === JP.uC) return;
-           const PP = JP.bp[JP.gM][SP];
+           if (Re === Qe.Ix) return;
+           const ee = Qe.DN[Qe.TE][Re];
```

#### 2358. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18615` → after: `L18274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18274) · [Before (L18615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18615)

```diff
-         RP.oV(this.eId, "doOnFirstTick", {
+         je.KV(this.eId, "doOnFirstTick", {
```

#### 2359. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18617` → after: `L18276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18276) · [Before (L18617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18617)

```diff
-             RP.oV(this.eId, "hidingMeshManager", {
+             je.KV(this.eId, "hidingMeshManager", {
```

#### 2360. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18619` → after: `L18278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18278) · [Before (L18619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18619)

```diff
-                 RP.oV(this.eId, RP.names.mesh, {
+                 je.KV(this.eId, je.names.mesh, {
```

#### 2361. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18621` → after: `L18280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18280) · [Before (L18621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18621)

```diff
-                   TgP: !1
+                   uoe: !1
```

#### 2362. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18636` → after: `L18295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18295) · [Before (L18636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18636)

```diff
-           mj: AP
+           xi: le
```

#### 2363. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18638-L18639` → after: `L18297-L18298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18297-L18298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18297-L18298) · [Before (L18638-L18639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18638-L18639)

```diff
-           pY: fP
-         } = AP, yP = AP.gM, LP = this.getSpawnPos(yP), HP = {
+           qL: Me
+         } = le, we = le.TE, me = this.getSpawnPos(we), pe = {
```

#### 2364. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18645` → after: `L18304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18304) · [Before (L18645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18645)

```diff
-               } = mP[this.type], lP = fP.YH(this.eId), LP = this.bloxd.getClosestSolidBlock(lP), [HP, ZP, nP] = lP;
+               } = ze[this.type], Ye = Me.nG(this.eId), me = this.bloxd.getClosestSolidBlock(Ye), [pe, ce, ve] = Ye;
```

#### 2365. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18649-L18652` → after: `L18308-L18311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18308-L18311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18308-L18311) · [Before (L18649-L18652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18649-L18652)

```diff
-                 return void(0, gP.sendColyMessage)(jP.Og, {
-                   wG: this.eId,
-                   vG: lP,
-                   yG: PP
+                 return void(0, Ke.sendColyMessage)(ie.Ug, {
+                   VR: this.eId,
+                   Qn: Ye,
+                   jn: ee
```

#### 2366. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18655` → after: `L18314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18314) · [Before (L18655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18655)

```diff
-               const DP = null !== (PP = GP.type) && void 0 !== PP ? PP : zP.Boom;
+               const Se = null !== (ee = ne.type) && void 0 !== ee ? ee : fe.Boom;
```

#### 2367. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18657` → after: `L18316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18316) · [Before (L18657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18657)

```diff
-               const TP = fP.YH(yP),
+               const he = Me.nG(we),
```

#### 2368. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18662` → after: `L18321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18321) · [Before (L18662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18662)

```diff
-               sP().qS(TP, hP) < aP + 1 && wP.d.play((0, IP.h)("cannonFire"), null !== (iP = null !== (WP = GP.volume) && void 0 !== WP ? WP : mP[this.type].volume) && void 0 !== iP ? iP : 1, hP, aP, YP).rate(.8 + .2 * Math.random());
+               ae().gR(he, Ge) < Fe + 1 && re.e.play((0, oe.f)("cannonFire"), null !== (te = null !== (Be = ne.volume) && void 0 !== Be ? Be : ze[this.type].volume) && void 0 !== te ? te : 1, Ge, Fe, ge).rate(.8 + .2 * Math.random());
```

#### 2369. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18666` → after: `L18325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18325) · [Before (L18666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18666)

```diff
-                 if (sP().set(pP, 0, 0, 0), lP && !vP.f.includes(RP) && "Mesh" !== RP) return {
+                 if (ae().set(Ne, 0, 0, 0), Ye && !Ae.h.includes(je) && "Mesh" !== je) return {
```

#### 2370. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18670` → after: `L18329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18329) · [Before (L18670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18670)

```diff
-                 const wP = PP.bloxd.isClient ? [...PP.pY.YH(JP)] : PP.room.api.YH(JP);
+                 const re = ee.bloxd.isClient ? [...ee.qL.nG(Qe)] : ee.room.api.nG(Qe);
```

#### 2371. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18676` → after: `L18335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18335) · [Before (L18676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18676)

```diff
-                   const fP = PP.pY.R7(JP);
+                   const Me = ee.qL.k_(Qe);
```

#### 2372. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18678` → after: `L18337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18337) · [Before (L18678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18678)

```diff
-                   fP && (sP = fP.nj.vec[1] / 2);
+                   Me && (ae = Me.yi.vec[1] / 2);
```

#### 2373. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18685` → after: `L18344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18344) · [Before (L18685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18685)

```diff
-                   return AP >= GP ? SP : sP + (AP - RP) / (GP - RP) * (SP - sP)
+                   return le >= ne ? Re : ae + (le - je) / (ne - je) * (Re - ae)
```

#### 2374. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18695-L18699` → after: `L18354-L18358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18354-L18358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18354-L18358) · [Before (L18695-L18699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18695-L18699)

```diff
-               }(this.mj, yP, "Player", DP, null !== (JP = null === (RP = GP.knockbackFactor) || void 0 === RP ? void 0 : RP.terrain) && void 0 !== JP ? JP : 1, 2 * GP.power, hP, GP.ignoreProjectiles);
-               sP().scale(rP, rP, 1 / SP.d.clientTicksPerSecond), fP.R7(AP.gM).applyImpulse([rP[0], rP[1], rP[2]]), (0, gP.sendColyMessage)(jP.Og, {
-                 wG: this.eId,
-                 vG: lP,
-                 yG: rP
+               }(this.xi, we, "Player", Se, null !== (Qe = null === (je = ne.knockbackFactor) || void 0 === je ? void 0 : je.terrain) && void 0 !== Qe ? Qe : 1, 2 * ne.power, Ge, ne.ignoreProjectiles);
+               ae().scale(Te, Te, 1 / Re.h.clientTicksPerSecond), Me.k_(le.TE).applyImpulse([Te[0], Te[1], Te[2]]), (0, Ke.sendColyMessage)(ie.Ug, {
+                 VR: this.eId,
+                 Qn: Ye,
+                 jn: Te
```

#### 2375. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18705` → after: `L18364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18364) · [Before (L18705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18705)

```diff
-           fP.oV(this.eId, "doOnFirstTick", {
+           Me.KV(this.eId, "doOnFirstTick", {
```

#### 2376. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18714-L18719` → after: `L18373-L18378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18373-L18378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18373-L18378) · [Before (L18714-L18719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18714-L18719)

```diff
-         this.eId = fP.add(LP, nP, DP, null, null, !0, !1).toString(), (0, gP.sendColyMessage)(jP.Qg, {
-             wG: this.eId,
-             IG: this.type,
-             gG: PP,
-             QS: this.mj.camera.CPP
-           }), wP.d.play((0, IP.h)("bow"), .6 * (null !== (JP = mP[this.type].volume) && void 0 !== JP ? JP : 1)).rate(.6 + .2 * Math.random()), fP.oV(this.eId, "doOnFirstTick", {
+         this.eId = Me.add(me, ve, Se, null, null, !0, !1).toString(), (0, Ke.sendColyMessage)(ie.Vg, {
+             VR: this.eId,
+             uR: this.type,
+             ZR: ee,
+             UR: this.xi.camera.Zee
+           }), re.e.play((0, oe.f)("bow"), .6 * (null !== (Qe = ze[this.type].volume) && void 0 !== Qe ? Qe : 1)).rate(.6 + .2 * Math.random()), Me.KV(this.eId, "doOnFirstTick", {
```

#### 2377. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18721` → after: `L18380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18380) · [Before (L18721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18721)

```diff
-               fP.oV(this.eId, "hidingMeshManager", {
+               Me.KV(this.eId, "hidingMeshManager", {
```

#### 2378. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18723` → after: `L18382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18382) · [Before (L18723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18723)

```diff
-                   fP.oV(this.eId, fP.names.mesh, {
+                   Me.KV(this.eId, Me.names.mesh, {
```

#### 2379. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18725` → after: `L18384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18384) · [Before (L18725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18725)

```diff
-                     TgP: !0
+                     uoe: !0
```

#### 2380. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18737-L18738` → after: `L18396-L18397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18396-L18397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18396-L18397) · [Before (L18737-L18738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18737-L18738)

```diff
-             sP().sqrDist(fP.YH(this.eId), fP.YH(yP)) > 1e4 && ((0, gP.sendColyMessage)(jP.Rg, {
-               wG: this.eId
+             ae().sqrDist(Me.nG(this.eId), Me.nG(we)) > 1e4 && ((0, Ke.sendColyMessage)(ie.Xg, {
+               VR: this.eId
```

#### 2381. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18741-L18742` → after: `L18400-L18401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18400-L18401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18400-L18401) · [Before (L18741-L18742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18741-L18742)

```diff
-             (0, gP.sendColyMessage)(jP.Rg, {
-               wG: this.eId
+             (0, Ke.sendColyMessage)(ie.Xg, {
+               VR: this.eId
```

#### 2382. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18744` → after: `L18403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18403) · [Before (L18744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18744)

```diff
-           }), null !== (RP = mP[this.type].autoRemoveAfterTime) && void 0 !== RP ? RP : 6e4, this.eId), fP.oV(this.eId, "collideTerrain", {
+           }), null !== (je = ze[this.type].autoRemoveAfterTime) && void 0 !== je ? je : 6e4, this.eId), Me.KV(this.eId, "collideTerrain", {
```

#### 2383. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18747` → after: `L18406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18406) · [Before (L18747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18747)

```diff
-               (0, lP.NgP)(fP.getState(this.eId, "physics"), fP.FPP(this.eId)), fP.UgP(this.eId, fP.FPP(this.eId));
+               (0, Ye.YKe)(Me.getState(this.eId, "physics"), Me.Iee(this.eId)), Me.pKe(this.eId, Me.Iee(this.eId));
```

#### 2384. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18749-L18750` → after: `L18408-L18409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18408-L18409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18408-L18409) · [Before (L18749-L18750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18749-L18750)

```diff
-                 AP = fP.R7(this.eId);
-               sP().length(AP.Yp) > .1 && RP && ((0, GP.f)(this.mj, this.eId), !fP.xfP(this.eId, "collideTerrain")) || (null === (PP = (JP = HP[this.type]).onHitTerrain) || void 0 === PP || PP.call(JP), RP && ZP())
+                 le = Me.k_(this.eId);
+               ae().length(le.TN) > .1 && je && ((0, ne.g)(this.xi, this.eId), !Me.aMe(this.eId, "collideTerrain")) || (null === (ee = (Qe = pe[this.type]).onHitTerrain) || void 0 === ee || ee.call(Qe), je && ce())
```

#### 2385. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18752` → after: `L18411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18411) · [Before (L18752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18752)

```diff
-           }), fP.oV(this.eId, "collideEntitiesProjectile", {
+           }), Me.KV(this.eId, "collideEntitiesProjectile", {
```

#### 2386. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18759-L18760` → after: `L18418-L18419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18418-L18419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18418-L18419) · [Before (L18759-L18760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18759-L18760)

```diff
-             const IP = PP.pY.R7(JP),
-               gP = sP().copy(IP.Yp, AP),
+             const oe = ee.qL.k_(Qe),
+               Ke = ae().copy(oe.TN, le),
```

#### 2387. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18762-L18763` → after: `L18421-L18422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18421-L18422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18421-L18422) · [Before (L18762-L18763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18762-L18763)

```diff
-             sP().normalize(gP, gP), sP().scale(gP, gP, jP.speed * lP), IP.gravityMultiplier = (null !== (fP = jP.gravityMult) && void 0 !== fP ? fP : 1) * wP, IP.Rg = .02, IP.Cj = (null !== (SP = jP.Cj) && void 0 !== SP ? SP : .1) * IP.Rg, IP.fluidDrag = null !== (GP = jP.fluidDr … [truncated]
-           }(this.mj, this.eId, this.type, this.mj.camera.CPP)
+             ae().normalize(Ke, Ke), ae().scale(Ke, Ke, ie.speed * Ye), oe.gravityMultiplier = (null !== (Me = ie.gravityMult) && void 0 !== Me ? Me : 1) * re, oe.RK = .02, oe.nA = (null !== (Re = ie.nA) && void 0 !== Re ? Re : .1) * oe.RK, oe.fluidDrag = null !== (ne = ie.fluidDr … [truncated]
+           }(this.xi, this.eId, this.type, this.xi.camera.Zee)
```

#### 2388. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18767` → after: `L18426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18426) · [Before (L18767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18767)

```diff
-         if ("torso" === mP[this.type].spawnOffset) JP = sP().clone(this.mj.pY.YH(PP)), JP[1] += SP.d.nx / 2;
+         if ("torso" === ze[this.type].spawnOffset) Qe = ae().clone(this.xi.qL.nG(ee)), Qe[1] += Re.h.hP / 2;
```

#### 2389. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18774-L18775` → after: `L18433-L18434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18433-L18434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18433-L18434) · [Before (L18774-L18775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18774-L18775)

```diff
-           width: null !== (PP = null !== (JP = null === (RP = mP[this.type]) || void 0 === RP ? void 0 : RP.collisionWidth) && void 0 !== JP ? JP : null === (AP = mP[this.type]) || void 0 === AP ? void 0 : AP.collisionHeight) && void 0 !== PP ? PP : .1,
-           height: null !== (fP = null !== (sP = null === (SP = mP[this.type]) || void 0 === SP ? void 0 : SP.collisionHeight) && void 0 !== sP ? sP : null === (GP = mP[this.type]) || void 0 === GP ? void 0 : GP.collisionWidth) && void 0 !== fP ? fP : .1
+           width: null !== (ee = null !== (Qe = null === (je = ze[this.type]) || void 0 === je ? void 0 : je.collisionWidth) && void 0 !== Qe ? Qe : null === (le = ze[this.type]) || void 0 === le ? void 0 : le.collisionHeight) && void 0 !== ee ? ee : .1,
+           height: null !== (Me = null !== (ae = null === (Re = ze[this.type]) || void 0 === Re ? void 0 : Re.collisionHeight) && void 0 !== ae ? ae : null === (ne = ze[this.type]) || void 0 === ne ? void 0 : ne.collisionWidth) && void 0 !== Me ? Me : .1
```

#### 2390. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18780` → after: `L18439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18439) · [Before (L18780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18780)

```diff
-   41503: (PP, JP, RP) => {
+   41441: (ee, Qe, je) => {
```

#### 2391. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18784-L18785` → after: `L18443-L18444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18443-L18444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18443-L18444) · [Before (L18784-L18785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18784-L18785)

```diff
-       i: () => fP,
-       m: () => GP
+       h: () => Me,
+       i: () => ne
```

#### 2392. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18787` → after: `L18446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18446) · [Before (L18787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18787)

```diff
-     var AP = RP(3016);
+     var le = je(2981);
```

#### 2393. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18791-L18792` → after: `L18450-L18451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18450-L18451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18450-L18451) · [Before (L18791-L18792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18791-L18792)

```diff
-       const fP = (0, AP.h)();
-       return null !== (JP = null === (RP = fP.bp[fP.gM][PP]) || void 0 === RP ? void 0 : RP.canAttack) && void 0 !== JP && JP || SP(PP)
+       const Me = (0, le.i)();
+       return null !== (Qe = null === (je = Me.DN[Me.TE][ee]) || void 0 === je ? void 0 : je.canAttack) && void 0 !== Qe && Qe || Re(ee)
```

#### 2394. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18797-L18798` → after: `L18456-L18457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18456-L18457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18456-L18457) · [Before (L18797-L18798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18797-L18798)

```diff
-       const fP = (0, AP.h)();
-       return null !== (JP = null === (RP = fP.bp[fP.gM][PP]) || void 0 === RP ? void 0 : RP.interactionPrompt) && void 0 !== JP ? JP : null
+       const Me = (0, le.i)();
+       return null !== (Qe = null === (je = Me.DN[Me.TE][ee]) || void 0 === je ? void 0 : je.interactionPrompt) && void 0 !== Qe ? Qe : null
```

#### 2395. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18804-L18805` → after: `L18463-L18464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18463-L18464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18463-L18464) · [Before (L18804-L18805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18804-L18805)

```diff
-       const fP = (0, AP.h)();
-       return null !== (JP = null === (RP = fP.bp[fP.gM][PP]) || void 0 === RP ? void 0 : RP.interactable) && void 0 !== JP && JP
+       const Me = (0, le.i)();
+       return null !== (Qe = null === (je = Me.DN[Me.TE][ee]) || void 0 === je ? void 0 : je.interactable) && void 0 !== Qe && Qe
```

#### 2396. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18811-L18812` → after: `L18470-L18471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18470-L18471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18470-L18471) · [Before (L18811-L18812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18811-L18812)

```diff
-           const PP = (0, AP.h)(),
-             JP = PP.bp[PP.gM];
+           const ee = (0, le.i)(),
+             Qe = ee.DN[ee.TE];
```

#### 2397. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18819` → after: `L18478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18478) · [Before (L18819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18819)

```diff
-       const sP = null !== PP && void 0 !== PP ? PP : AP.i.localPlayerPickActionHelper;
+       const ae = null !== ee && void 0 !== ee ? ee : le.k.localPlayerPickActionHelper;
```

#### 2398. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18821-L18823` → after: `L18480-L18482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18480-L18482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18480-L18482) · [Before (L18821-L18823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18821-L18823)

```diff
-       const GP = (0, AP.h)(),
-         lP = null !== (RP = sP.getPickEntityResult(null !== (fP = null !== JP && void 0 !== JP ? JP : GP.nfP) && void 0 !== fP ? fP : GP.camera.pJP())) && void 0 !== RP ? RP : null;
-       return SP(lP) ? lP : null
+       const ne = (0, le.i)(),
+         Ye = null !== (je = ae.getPickEntityResult(null !== (Me = null !== Qe && void 0 !== Qe ? Qe : ne.YMe) && void 0 !== Me ? Me : ne.camera.cQe())) && void 0 !== je ? je : null;
+       return Re(Ye) ? Ye : null
```

#### 2399. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18826` → after: `L18485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18485) · [Before (L18826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18826)

```diff
-   41031: (PP, JP, RP) => {
+   40978: (ee, Qe, je) => {
```

#### 2400. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18828` → after: `L18487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18487) · [Before (L18828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18828)

```diff
-       d: () => IP
+       c: () => oe
```

#### 2401. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18830-L18832` → after: `L18489-L18491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18489-L18491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18489-L18491) · [Before (L18830-L18832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18830-L18832)

```diff
-     var AP = RP(3587),
-       fP = RP(41029),
-       sP = RP(41034);
+     var le = je(3600),
+       Me = je(40971),
+       ae = je(40982);
```

#### 2402. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18836` → after: `L18495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18495) · [Before (L18836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18836)

```diff
-         this.mj = PP, this.now = JP, this.animations = new Map, this.warned = new Set
+         this.xi = ee, this.now = Qe, this.animations = new Map, this.warned = new Set
```

#### 2403. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18845` → after: `L18504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18504) · [Before (L18845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18845)

```diff
-         "clip" === (null === gP || void 0 === gP ? void 0 : gP.kind) && (null === IP || void 0 === IP || null === (jP = IP.getRigController()) || void 0 === jP || jP.stopClip(gP.xP));
+         "clip" === (null === Ke || void 0 === Ke ? void 0 : Ke.kind) && (null === oe || void 0 === oe || null === (ie = oe.getRigController()) || void 0 === ie || ie.stopClip(Ke.Se));
```

#### 2404. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18847-L18848` → after: `L18506-L18507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18506-L18507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18506-L18507) · [Before (L18847-L18848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18847-L18848)

```diff
-           zP: AP,
-           pP: Math.max(sP, 0),
+           pe: le,
+           ce: Math.max(ae, 0),
```

#### 2405. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18856` → after: `L18515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18515) · [Before (L18856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18856)

```diff
-         if (null === IP || void 0 === IP || IP.stopAnimation(JP), null === lP || JP !== fP.i.Custom) return void this.forget(PP, JP);
+         if (null === oe || void 0 === oe || oe.stopAnimation(Qe), null === Ye || Qe !== Me.f.Custom) return void this.forget(ee, Qe);
```

#### 2406. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18859-L18860` → after: `L18518-L18519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18518-L18519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18518-L18519) · [Before (L18859-L18860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18859-L18860)

```diff
-           xP: lP,
-           LP: Math.max(wP, 0),
+           Se: Ye,
+           he: Math.max(re, 0),
```

#### 2407. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18864` → after: `L18523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18523) · [Before (L18864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18864)

```diff
-         const zP = null !== (GP = null === IP || void 0 === IP ? void 0 : IP.getRigController()) && void 0 !== GP ? GP : null;
+         const fe = null !== (ne = null === oe || void 0 === oe ? void 0 : oe.getRigController()) && void 0 !== ne ? ne : null;
```

#### 2408. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18875-L18876` → after: `L18534-L18535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18534-L18535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18534-L18535) · [Before (L18875-L18876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18875-L18876)

```diff
-             pP: GP,
-             zP: lP,
+             ce: ne,
+             pe: Ye,
```

#### 2409. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18878` → after: `L18537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18537) · [Before (L18878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18878)

```diff
-           } = SP, IP = (0, sP.d)(RP, lP, AP - wP, GP);
+           } = Re, oe = (0, ae.b)(je, Ye, le - re, ne);
```

#### 2410. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18884` → after: `L18543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18543) · [Before (L18884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18884)

```diff
-         const AP = null === (RP = this.animations.get(PP)) || void 0 === RP ? void 0 : RP.get(fP.i.Custom);
+         const le = null === (je = this.animations.get(ee)) || void 0 === je ? void 0 : je.get(Me.f.Custom);
```

#### 2411. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18889` → after: `L18548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18548) · [Before (L18889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18889)

```diff
-         return [...null !== (JP = null === (RP = this.animations.get(PP)) || void 0 === RP ? void 0 : RP.keys()) && void 0 !== JP ? JP : []]
+         return [...null !== (Qe = null === (je = this.animations.get(ee)) || void 0 === je ? void 0 : je.keys()) && void 0 !== Qe ? Qe : []]
```

#### 2412. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18893` → after: `L18552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18552) · [Before (L18893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18893)

```diff
-         for (const [AP, fP] of null !== (RP = this.animations.get(PP)) && void 0 !== RP ? RP : []) {
+         for (const [le, Me] of null !== (je = this.animations.get(ee)) && void 0 !== je ? je : []) {
```

#### 2413. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18897` → after: `L18556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18556) · [Before (L18897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18897)

```diff
-             pP: fP.pP
+             ce: Me.ce
```

#### 2414. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18899-L18900` → after: `L18558-L18559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18558-L18559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18558-L18559) · [Before (L18899-L18900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18899-L18900)

```diff
-             xP: fP.xP,
-             pP: fP.pP
+             Se: Me.Se,
+             ce: Me.ce
```

#### 2415. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18913` → after: `L18572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18572) · [Before (L18913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18913)

```diff
-             if (null === AP || void 0 === AP || AP.stopAnimation(JP), "clip" === fP.kind) null === AP || void 0 === AP || null === (PP = AP.getRigController()) || void 0 === PP || PP.stopClip(fP.xP)
+             if (null === le || void 0 === le || le.stopAnimation(Qe), "clip" === Me.kind) null === le || void 0 === le || null === (ee = le.getRigController()) || void 0 === ee || ee.stopClip(Me.Se)
```

#### 2416. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18920` → after: `L18579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18579) · [Before (L18920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18920)

```diff
-         return null !== (JP = this.mj.pY.getState(PP, "animator")) && void 0 !== JP ? JP : null
+         return null !== (Qe = this.xi.qL.getState(ee, "animator")) && void 0 !== Qe ? Qe : null
```

#### 2417. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18932-L18935` → after: `L18591-L18594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18591-L18594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18591-L18594) · [Before (L18932-L18935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18932-L18935)

```diff
-           xP: RP,
-           zP: AP,
-           pP: fP,
-           LP: sP,
+           Se: je,
+           pe: le,
+           ce: Me,
+           he: ae,
```

#### 2418. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18938` → after: `L18597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18597) · [Before (L18938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18938)

```diff
-         "noClip" === lP ? this.warnOnce(`${RP}|${wP}`, `Can't play "${RP}": ${wP} has no clip by that name`) : "ambiguous" === lP && this.warnOnce(`${RP}|${wP}`, `Can't play "${RP}" on ${wP}: several clips are called that, so give its full name`)
+         "noClip" === Ye ? this.warnOnce(`${je}|${re}`, `Can't play "${je}": ${re} has no clip by that name`) : "ambiguous" === Ye && this.warnOnce(`${je}|${re}`, `Can't play "${je}" on ${re}: several clips are called that, so give its full name`)
```

#### 2419. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18949` → after: `L18608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18608) · [Before (L18949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18949)

```diff
-         this.now = JP, this.animations = void 0, this.attachments = new Map, this.attachmentGenerations = new Map, this.nextAttachmentGeneration = 0, this.meshRevisions = new Map, this.nextMeshRevision = 0, this.particleSystemUpdates = new Map, this.effects = new Map, this.floati … [truncated]
+         this.now = Qe, this.animations = void 0, this.attachments = new Map, this.attachmentGenerations = new Map, this.nextAttachmentGeneration = 0, this.meshRevisions = new Map, this.nextMeshRevision = 0, this.particleSystemUpdates = new Map, this.effects = new Map, this.floati … [truncated]
```

#### 2420. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18952` → after: `L18611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18611) · [Before (L18952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18952)

```diff
-         gP(this.attachments, PP).set(JP.GR, JP), this.bumpMeshRevision(PP)
+         Ke(this.attachments, ee).set(Qe.fj, Qe), this.bumpMeshRevision(ee)
```

#### 2421. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18959` → after: `L18618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18618) · [Before (L18959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18959)

```diff
-         return [...null !== (JP = null === (RP = this.attachments.get(PP)) || void 0 === RP ? void 0 : RP.values()) && void 0 !== JP ? JP : []]
+         return [...null !== (Qe = null === (je = this.attachments.get(ee)) || void 0 === je ? void 0 : je.values()) && void 0 !== Qe ? Qe : []]
```

#### 2422. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L18977` → after: `L18636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18636) · [Before (L18977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L18977)

```diff
-         fP || (fP = Object.create(null), this.particleSystemUpdates.set(PP, fP)), (0, AP.q)(fP[JP] ??= {}, RP), this.bumpMeshRevision(PP)
+         Me || (Me = Object.create(null), this.particleSystemUpdates.set(ee, Me)), (0, le.p)(Me[Qe] ??= {}, je), this.bumpMeshRevision(ee)
```

#### 2423. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19008` → after: `L18667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18667) · [Before (L19008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19008)

```diff
-         return null !== (JP = this.effects.get(PP)) && void 0 !== JP ? JP : GP
+         return null !== (Qe = this.effects.get(ee)) && void 0 !== Qe ? Qe : ne
```

#### 2424. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19016` → after: `L18675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18675) · [Before (L19016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19016)

```diff
-           xJ: JP ? RP : null
+           GQ: Qe ? je : null
```

#### 2425. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19023` → after: `L18682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18682) · [Before (L19023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19023)

```diff
-         JP ? this.AR.add(PP) : this.AR.delete(PP)
+         Qe ? this.ij.add(ee) : this.ij.delete(ee)
```

#### 2426. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19026` → after: `L18685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18685) · [Before (L19026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19026)

```diff
-         return this.AR.has(PP)
+         return this.ij.has(ee)
```

#### 2427. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19033` → after: `L18692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18692) · [Before (L19033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19033)

```diff
-         return null !== (JP = this.healthFracs.get(PP)) && void 0 !== JP ? JP : null
+         return null !== (Qe = this.healthFracs.get(ee)) && void 0 !== Qe ? Qe : null
```

#### 2428. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19036` → after: `L18695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18695) · [Before (L19036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19036)

```diff
-         this.animations.remove(PP), this.attachments.delete(PP), this.attachmentGenerations.delete(PP), this.particleSystemUpdates.delete(PP), this.meshRevisions.delete(PP), this.effects.delete(PP), this.floating.delete(PP), this.AR.delete(PP), this.healthFracs.delete(PP)
+         this.animations.remove(ee), this.attachments.delete(ee), this.attachmentGenerations.delete(ee), this.particleSystemUpdates.delete(ee), this.meshRevisions.delete(ee), this.effects.delete(ee), this.floating.delete(ee), this.ij.delete(ee), this.healthFracs.delete(ee)
```

#### 2429. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19039` → after: `L18698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18698) · [Before (L19039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19039)

```diff
-         this.animations.clear(), this.attachments.clear(), this.attachmentGenerations.clear(), this.particleSystemUpdates.clear(), this.meshRevisions.clear(), this.effects.clear(), this.floating.clear(), this.AR.clear(), this.healthFracs.clear()
+         this.animations.clear(), this.attachments.clear(), this.attachmentGenerations.clear(), this.particleSystemUpdates.clear(), this.meshRevisions.clear(), this.effects.clear(), this.floating.clear(), this.ij.clear(), this.healthFracs.clear()
```

#### 2430. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19052-L19055` → after: `L18711-L18714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18711-L18714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18711-L18714) · [Before (L19052-L19055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19052-L19055)

```diff
-               GR: JP,
-               lR: RP,
-               wR: AP,
-               IR: fP
+               fj: Qe,
+               Nj: je,
+               Pj: le,
+               mj: Me
```

#### 2431. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19058-L19060` → after: `L18717-L18719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18717-L18719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18717-L18719) · [Before (L19058-L19060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19058-L19060)

```diff
-               lR: RP,
-               wR: AP,
-               IR: fP
+               Nj: je,
+               Pj: le,
+               mj: Me
```

#### 2432. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19064` → after: `L18723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18723) · [Before (L19064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19064)

```diff
-           jW: JSON.parse(JSON.stringify(null !== (JP = this.particleSystemUpdates.get(PP)) && void 0 !== JP ? JP : {})),
+           pT: JSON.parse(JSON.stringify(null !== (Qe = this.particleSystemUpdates.get(ee)) && void 0 !== Qe ? Qe : {})),
```

#### 2433. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19066-L19068` → after: `L18725-L18727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18725-L18727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18725-L18727) · [Before (L19066-L19068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19066-L19068)

```diff
-           floating: null !== (RP = this.floating.get(PP)) && void 0 !== RP ? RP : null,
-           AR: this.AR.has(PP),
-           Zs: this.getHealthFrac(PP)
+           floating: null !== (je = this.floating.get(ee)) && void 0 !== je ? je : null,
+           ij: this.ij.has(ee),
+           Pa: this.getHealthFrac(ee)
```

#### 2434. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19072` → after: `L18731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18731) · [Before (L19072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19072)

```diff
-         return this.animations.retainedTypes(PP).length > 0 || this.attachments.has(PP) || this.attachmentGenerations.has(PP) || this.particleSystemUpdates.has(PP) || this.effects.has(PP) || this.floating.has(PP) || this.AR.has(PP) || this.healthFracs.has(PP)
+         return this.animations.retainedTypes(ee).length > 0 || this.attachments.has(ee) || this.attachmentGenerations.has(ee) || this.particleSystemUpdates.has(ee) || this.effects.has(ee) || this.floating.has(ee) || this.ij.has(ee) || this.healthFracs.has(ee)
```

#### 2435. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19092` → after: `L18751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18751) · [Before (L19092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19092)

```diff
-   42042: (PP, JP, RP) => {
+   41962: (ee, Qe, je) => {
```

#### 2436. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19097-L19098` → after: `L18755-L18757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18755-L18757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18755-L18757) · [Before (L19097-L19098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19097-L19098)

```diff
-       h: () => aJ,
-       k: () => oJ,
+       f: () => TQ,
+       i: () => FQ,
+       l: () => qQ,
```

#### 2437. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19100-L19102` → after: `L18759-L18761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18759-L18761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18759-L18761) · [Before (L19100-L19102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19100-L19102)

```diff
-       q: () => iJ,
-       u: () => TJ,
-       v: () => cJ,
+       r: () => tQ,
+       s: () => hQ,
+       t: () => WQ,
```

#### 2438. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19105-L19125` → after: `L18764-L18784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18764-L18784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18764-L18784) · [Before (L19105-L19125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19105-L19125)

```diff
-     var AP = RP(41084),
-       fP = RP(40965),
-       sP = RP(3007),
-       SP = RP(40022),
-       GP = RP(42046),
-       lP = RP(42051),
-       wP = RP(40948),
-       IP = RP(41031),
-       gP = RP(41669),
-       jP = RP(41571),
-       vP = RP(759),
-       yP = RP(756),
-       zP = RP(42078),
-       pP = RP(2951),
-       xP = RP(4154),
-       LP = RP(2962),
- ... (5 more removed lines; see GitHub link above)
+     var le = je(41040),
+       Me = je(40907),
+       ae = je(2960),
+       Re = je(39995),
+       ne = je(41970),
+       Ye = je(41976),
+       re = je(40886),
+       oe = je(40978),
+       Ke = je(41589),
+       ie = je(41503),
+       Ae = je(718),
+       we = je(713),
+       fe = je(42005),
+       Ne = je(2913),
+       Pe = je(4140),
+       me = je(2917),
+ ... (5 more added lines; see GitHub link above)
```

#### 2439. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19153` → after: `L18812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18812) · [Before (L19153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19153)

```diff
-             DP = PP => PP === xP ? !LP : !sP(zP, PP, pP),
+             Se = ee => ee === Pe ? !me : !ae(fe, ee, Ne),
```

#### 2440. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19186-L19196` → after: `L18845-L18855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18845-L18855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18845-L18855) · [Before (L19186-L19196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19186-L19196)

```diff
-       return lP >= 0 && lP < wP && lP < 1 ? lP : 1 / 0
-     }
-     var iP = RP(42393),
-       WP = RP(795),
-       mP = RP(42405),
-       OP = RP(457),
-       rP = RP(3587),
-       XP = RP(5357),
-       oP = RP(6131),
-       NP = RP(416),
-       cP = RP(467),
+       return Ye >= 0 && Ye < re && Ye < 1 ? Ye : 1 / 0
+     }
+     var te = je(42342),
+       Be = je(767),
+       ze = je(42356),
+       Le = je(450),
+       Te = je(3600),
+       Ue = je(5345),
+       qe = je(6118),
+       Je = je(409),
+       We = je(458),
```

#### 2441. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19198-L19204` → after: `L18857-L18863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18857-L18863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18857-L18863) · [Before (L19198-L19204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19198-L19204)

```diff
-       kP = RP(2437);
-     var qP = RP(23),
-       eP = RP(5319),
-       dP = RP(766),
-       KP = RP(5324),
-       BP = RP(41074),
-       QP = RP(5370);
+       ye = je(2407);
+     var Ie = je(28),
+       He = je(5312),
+       se = je(735),
+       be = je(5315),
+       de = je(41029),
+       ke = je(5354);
```

#### 2442. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19206-L19228` → after: `L18865-L18887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18865-L18887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18865-L18887) · [Before (L19206-L19228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19206-L19228)

```diff
-     var MP = RP(3016),
-       UP = RP(40957),
-       tP = RP(41506),
-       bP = RP(42057),
-       VP = RP(41059),
-       EP = RP(42059),
-       uP = RP(42070),
-       PJ = RP(41224),
-       JJ = RP(41229),
-       RJ = RP(41950),
-       AJ = RP(41785),
-       fJ = RP(41207),
-       sJ = RP(41117),
-       SJ = RP(41174),
-       GJ = RP(41055),
-       lJ = RP(42084),
- ... (7 more removed lines; see GitHub link above)
+     var Xe = je(2981),
+       xe = je(40895),
+       Ee = je(41449),
+       Ve = je(41984),
+       ue = je(41004),
+       Ze = je(41991),
+       De = je(41996),
+       eQ = je(41177),
+       QQ = je(41183),
+       jQ = je(41874),
+       lQ = je(41725),
+       MQ = je(41170),
+       aQ = je(41080),
+       RQ = je(41137),
+       nQ = je(40997),
+       YQ = je(42014),
+ ... (7 more added lines; see GitHub link above)
```

#### 2443. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19231` → after: `L18890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18890) · [Before (L19231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19231)

```diff
-         this.mj = PP, this.vehicleEId = null, this.previousHeading = 0
+         this.xi = ee, this.vehicleEId = null, this.previousHeading = 0
```

#### 2444. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19236` → after: `L18895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18895) · [Before (L19236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19236)

```diff
-       PJP() {
+       RQe() {
```

#### 2445. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19239` → after: `L18898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18898) · [Before (L19239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19239)

```diff
-           pY: fP,
+           qL: Me,
```

#### 2446. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19241` → after: `L18900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18900) · [Before (L19241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19241)

```diff
-           gM: SP,
+           TE: Re,
```

#### 2447. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19243-L19245` → after: `L18902-L18904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18902-L18904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18902-L18904) · [Before (L19243-L19245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19243-L19245)

```diff
-         } = this.mj, lP = null === (PP = fP.JsP(SP)) || void 0 === PP ? void 0 : PP.ridingVehicleEId, wP = lP && (null === (JP = fP.qsP(SP)) || void 0 === JP ? void 0 : JP.Hy) === lP, IP = (null === (RP = fP.qsP(sP.NPP)) || void 0 === RP ? void 0 : RP.Hy) === SP;
-         if (!wP || !IP || null !== sP.uPP || null !== (AP = GP.client) && void 0 !== AP && AP.isReplayMode()) return this.reset(), 0;
-         const gP = (0, zJ.getCaughtUpMeshRotation)(this.mj, lP);
+         } = this.xi, Ye = null === (ee = Me.dMe(Re)) || void 0 === ee ? void 0 : ee.ridingVehicleEId, re = Ye && (null === (Qe = Me.Bae(Re)) || void 0 === Qe ? void 0 : Qe.Jw) === Ye, oe = (null === (je = Me.Bae(ae.Cee)) || void 0 === je ? void 0 : je.Jw) === Re;
+         if (!re || !oe || null !== ae.aQe || null !== (le = ne.client) && void 0 !== le && le.isReplayMode()) return this.reset(), 0;
+         const Ke = (0, fQ.getCaughtUpMeshRotation)(this.xi, Ye);
```

#### 2448. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19248` → after: `L18907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18907) · [Before (L19248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19248)

```diff
-           vP = this.vehicleEId === lP ? OP.b.computeShortestRotation(this.previousHeading, jP) : 0;
+           Ae = this.vehicleEId === Ye ? Le.c.computeShortestRotation(this.previousHeading, ie) : 0;
```

#### 2449. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19252-L19254` → after: `L18911-L18913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18911-L18913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18911-L18913) · [Before (L19252-L19254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19252-L19254)

```diff
-     var xJ = RP(41503),
-       LJ = RP(42018),
-       HJ = RP(6362);
+     var PQ = je(41441),
+       mQ = je(41939),
+       pQ = je(6355);
```

#### 2450. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19257-L19258` → after: `L18916-L18917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18916-L18917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18916-L18917) · [Before (L19257-L19258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19257-L19258)

```diff
-       LJ.f.setPlayerRigCheck((PP => vP.f.includes(PP) && FJ(PP))), (0, SJ.k)(), await eP.c.requiredAssetsAreGenerated();
-       const JP = eP.c.getGenerationFailure();
+       mQ.e.setPlayerRigCheck((ee => Ae.h.includes(ee) && CQ(ee))), (0, RQ.m)(), await He.d.requiredAssetsAreGenerated();
+       const Qe = He.d.getGenerationFailure();
```

#### 2451. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19260` → after: `L18919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18919) · [Before (L19260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19260)

```diff
-       const RP = PP.og.YM();
+       const je = ee.CK.yE();
```

#### 2452. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19262-L19264` → after: `L18921-L18923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18921-L18923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18921-L18923) · [Before (L19262-L19264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19262-L19264)

```diff
-       const fP = await Promise.all(vP.f.map((PP => {
-           const JP = AP.then((() => (0, HJ.r)(`lifeform ${PP}`)));
-           return AP = JP, JP.then((() => TJ(PP, RP))).then((PP => (qP.m.lg("matchmakeAndPlayStepCompleted", {
+       const Me = await Promise.all(Ae.h.map((ee => {
+           const Qe = le.then((() => (0, pQ.s)(`lifeform ${ee}`)));
+           return le = Qe, Qe.then((() => hQ(ee, je))).then((ee => (Ie.i.iK("matchmakeAndPlayStepCompleted", {
```

#### 2453. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19266` → after: `L18925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18925) · [Before (L19266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19266)

```diff
-             totalSubSteps: vP.f.length
+             totalSubSteps: Ae.h.length
```

#### 2454. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19270-L19271` → after: `L18929-L18930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18929-L18930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18929-L18930) · [Before (L19270-L19271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19270-L19271)

```diff
-       for (let sP = 0; sP < vP.f.length; sP++) {
-         SP[vP.f[sP]] = fP[sP]
+       for (let ae = 0; ae < Ae.h.length; ae++) {
+         Re[Ae.h[ae]] = Me[ae]
```

#### 2455. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19273` → after: `L18932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18932) · [Before (L19273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19273)

```diff
-       return ZJ = SP, await (0, HJ.r)("local player"),
+       return cQ = Re, await (0, pQ.s)("local player"),
```

#### 2456. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19277-L19278` → after: `L18936-L18937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18936-L18937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18936-L18937) · [Before (L19277-L19278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19277-L19278)

```diff
-               pY: RP,
-               gM: AP
+               qL: je,
+               TE: le
```

#### 2457. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19280-L19283` → after: `L18939-L18942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18939-L18942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18939-L18942) · [Before (L19280-L19283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19280-L19283)

```diff
-           iJ(JP, PP, AP), (0, VP.r)(PP, AP), RP.oV(AP, RP.names.movementInputs), RP.oV(AP, RP.names.movement), RP.oV(AP, RP.names.updateServerOfMovement), RP.oV(AP, RP.names.playerCameraAdjustment), RP.oV(AP, RP.names.crouchingHandler), RP.oV(AP, "stepSoundOnWalk"), RP.oV(AP, "wa … [truncated]
-           const fP = RP.R7(AP);
-           fP.alwaysApplyHorizFriction = !0, fP.Cj = 0;
-           const SP = RP.qsP(PP.camera.NPP),
+           tQ(Qe, ee, le), (0, ue.o)(ee, le), je.KV(le, je.names.movementInputs), je.KV(le, je.names.movement), je.KV(le, je.names.updateServerOfMovement), je.KV(le, je.names.playerCameraAdjustment), je.KV(le, je.names.crouchingHandler), je.KV(le, "stepSoundOnWalk"), je.KV(le, "wa … [truncated]
+           const Me = je.k_(le);
+           Me.alwaysApplyHorizFriction = !0, Me.nA = 0;
+           const Re = je.Bae(ee.camera.Cee),
```

#### 2458. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19285` → after: `L18944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18944) · [Before (L19285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19285)

```diff
-           PP.camera.PJP = () => GP.PJP();
+           ee.camera.RQe = () => ne.RQe();
```

#### 2459. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19287-L19288` → after: `L18946-L18947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18946-L18947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18946-L18947) · [Before (L19287-L19288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19287-L19288)

```diff
-             wP = (JP, RP, AP) => PP.dg.yPP(JP, RP, AP);
-           SP.CsP = (JP, fP, sP) => {
+             re = (Qe, je, le) => ee.dK.Nee(Qe, je, le);
+           Re.Jae = (Qe, Me, ae) => {
```

#### 2460. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19290-L19295` → after: `L18949-L18954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18949-L18954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18949-L18954) · [Before (L19290-L19295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19290-L19295)

```diff
-             const SP = RP.JsP(AP).ridingVehicleEId;
-             if (SP && !RP.xfP(AP, RP.names.eT)) {
-               const sP = RP.FPP(AP),
-                 GP = fP ? sP.sJP : sP.position,
-                 IP = fP ? PP.tj : YJ;
-               lP[0] = GP[0] + IP[0], lP[1] = GP[1] + IP[1] + PP.bloxd.getLifeformEyeHeight(AP), lP[2] = GP[2] + IP[2], aP(JP, RP.JsP(AP).meshOffset, PP.bloxd.getEntityHeading(SP, fP), lP, wP)
+             const Re = je.dMe(le).ridingVehicleEId;
+             if (Re && !je.aMe(le, je.names.iL)) {
+               const ae = je.Iee(le),
+                 ne = Me ? ae.oQe : ae.position,
+                 oe = Me ? ee.oA : gQ;
+               Ye[0] = ne[0] + oe[0], Ye[1] = ne[1] + oe[1] + ee.bloxd.getLifeformEyeHeight(le), Ye[2] = ne[2] + oe[2], Fe(Qe, je.dMe(le).meshOffset, ee.bloxd.getEntityHeading(Re, Me), Ye, re)
```

#### 2461. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19298` → after: `L18957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18957) · [Before (L19298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19298)

```diff
-             (0, gP.tickMovementInputsPrePhysics)(PP, JP), RP.xfP(AP, RP.names.eT) || (0, jP.tickMovementPrePhysics)(PP, JP)
+             (0, Ke.tickMovementInputsPrePhysics)(ee, Qe), je.aMe(le, je.names.iL) || (0, ie.tickMovementPrePhysics)(ee, Qe)
```

#### 2462. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19302` → after: `L18961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18961) · [Before (L19302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19302)

```diff
-           } = (0, wJ.b)(JP);
+           } = (0, rQ.e)(Qe);
```

#### 2463. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19304` → after: `L18963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18963) · [Before (L19304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19304)

```diff
-             GP.reset(), FP().set(fP.Yp, 0, 0, 0), FP().set(fP.q_, 0, 0, 0), FP().set(fP.e_, 0, 0, 0), PP.bloxd.takeHeldPlayerBodySize(AP), RP.tgP(AP, RP.names.movement), RP.tgP(AP, RP.names.moveState);
+             ne.reset(), Ce().set(Me.TN, 0, 0, 0), Ce().set(Me.p_, 0, 0, 0), Ce().set(Me.v_, 0, 0, 0), ee.bloxd.takeHeldPlayerBodySize(le), je.cKe(le, je.names.movement), je.cKe(le, je.names.moveState);
```

#### 2464. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19308-L19309` → after: `L18967-L18968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18967-L18968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18967-L18968) · [Before (L19308-L19309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19308-L19309)

```diff
-                   WU: JP,
-                   ISP: fP,
+                   uE: Qe,
+                   QRe: Me,
```

#### 2465. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19316-L19318` → after: `L18975-L18977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18975-L18977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18975-L18977) · [Before (L19316-L19318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19316-L19318)

```diff
-               if (RP.tgP(AP, PP, {
-                   WU: JP,
-                   ISP: fP,
+               if (je.cKe(le, ee, {
+                   uE: Qe,
+                   QRe: Me,
```

#### 2466. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19321-L19323` → after: `L18980-L18982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18980-L18982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18980-L18982) · [Before (L19321-L19323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19321-L19323)

```diff
-                 }), RP.tgP(AP, "animator", {
-                   WU: JP,
-                   ISP: fP,
+                 }), je.cKe(le, "animator", {
+                   uE: Qe,
+                   QRe: Me,
```

#### 2467. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19325` → after: `L18984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18984) · [Before (L19325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19325)

```diff
-                 }), RP.xfP(AP, "rigAnimation")) {
+                 }), je.aMe(le, "rigAnimation")) {
```

#### 2468. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19329` → after: `L18988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18988) · [Before (L19329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19329)

```diff
-                 RP.tgP(AP, "rigAnimation", {
+                 je.cKe(le, "rigAnimation", {
```

#### 2469. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19331` → after: `L18990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18990) · [Before (L19331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19331)

```diff
-                   WU: JP
+                   uE: Qe
```

#### 2470. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19335-L19336` → after: `L18994-L18995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18994-L18995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18994-L18995) · [Before (L19335-L19336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19335-L19336)

```diff
-             RP.tgP(AP, RP.names.meshAttachments)
-           })), RP.oV(AP, RP.names.cameraShake), RP.oV(AP, "forcedCameraTransition"),
+             je.cKe(le, je.names.meshAttachments)
+           })), je.KV(le, je.names.cameraShake), je.KV(le, "forcedCameraTransition"),
```

#### 2471. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19338-L19340` → after: `L18997-L18999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R18997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L18997-L18999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L18997-L18999) · [Before (L19338-L19340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19338-L19340)

```diff
-               const JP = PP.gM;
-               kP.b.subscribe("useInventory", (RP => {
-                 if (!0 === RP && !PP.pY.SsP(JP)) {
+               const Qe = ee.TE;
+               ye.e.subscribe("useInventory", (je => {
+                 if (!0 === je && !ee.qL.xMe(Qe)) {
```

#### 2472. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19342-L19343` → after: `L19001-L19002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19001-L19002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19001-L19002) · [Before (L19342-L19343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19342-L19343)

```diff
-                     const AP = PP.pY.AsP(JP);
-                     qP.m.lg("updatedInventory", AP.getItems())
+                     const le = ee.qL.OMe(Qe);
+                     Ie.i.iK("updatedInventory", le.getItems())
```

#### 2473. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19345` → after: `L19004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19004) · [Before (L19345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19345)

```diff
-                   PP.pY.oV(JP, PP.pY.names.inventory, {
+                   ee.qL.KV(Qe, ee.qL.names.inventory, {
```

#### 2474. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19348-L19353` → after: `L19007-L19012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19007-L19012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19007-L19012) · [Before (L19348-L19353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19348-L19353)

```diff
-                   }), PP.pY.ssP(PP.gM).inCreative = PP.HZ.creative, qP.m.lg("playerInventoryComponentChanged")
-                 }!1 === RP && PP.pY.SsP(JP) && (PP.pY.cV(JP, PP.pY.names.inventory), qP.m.lg("playerInventoryComponentChanged"))
-               })), kP.b.subscribe("creative", (RP => {
-                 PP.pY.xfP(JP, "inventory") && (PP.pY.ssP(PP.gM).inCreative = RP)
-               })), qP.m.subscribe("leaveGame", (() => {
-                 PP.pY.SsP(JP) && PP.pY.cV(JP, PP.pY.names.inventory)
+                   }), ee.qL.XMe(ee.TE).inCreative = ee.pG.creative, Ie.i.iK("playerInventoryComponentChanged")
+                 }!1 === je && ee.qL.xMe(Qe) && (ee.qL.cV(Qe, ee.qL.names.inventory), Ie.i.iK("playerInventoryComponentChanged"))
+               })), ye.e.subscribe("creative", (je => {
+                 ee.qL.aMe(Qe, "inventory") && (ee.qL.XMe(ee.TE).inCreative = je)
+               })), Ie.i.subscribe("leaveGame", (() => {
+                 ee.qL.xMe(Qe) && ee.qL.cV(Qe, ee.qL.names.inventory)
```

#### 2475. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19361` → after: `L19020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19020) · [Before (L19361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19361)

```diff
-               pY: AP
+               qL: le
```

#### 2476. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19363` → after: `L19022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19022) · [Before (L19363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19363)

```diff
-           kP.b.subscribe("numClosestPlayersVisible", (RP => {
+           ye.e.subscribe("numClosestPlayersVisible", (je => {
```

#### 2477. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19366-L19367` → after: `L19025-L19026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19025-L19026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19025-L19026) · [Before (L19366-L19367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19366-L19367)

```diff
-               const JP = PP.pY.YV("genericLifeformState");
-               for (const PP of JP) PP.meshEnabledCombinator.removeBoolean("closestVisibleX"), AP.getState(PP.rV, AP.names.kg).enabledCombinator.removeBoolean("closestVisibleX")
+               const Qe = ee.qL.rV("genericLifeformState");
+               for (const ee of Qe) ee.meshEnabledCombinator.removeBoolean("closestVisibleX"), le.getState(ee.oV, le.names.sK).enabledCombinator.removeBoolean("closestVisibleX")
```

#### 2478. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19378` → after: `L19037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19037) · [Before (L19378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19378)

```diff
-             const GP = AP.YH(PP.gM);
+             const ne = le.nG(ee.TE);
```

#### 2479. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19380` → after: `L19039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19039) · [Before (L19380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19380)

```diff
-             const lP = AP.YV("genericLifeformState");
+             const Ye = le.rV("genericLifeformState");
```

#### 2480. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19382` → after: `L19041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19041) · [Before (L19382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19382)

```diff
-             RP.length = lP.length, RP.sort(((PP, JP) => FP().qS(AP.YH(PP.rV), GP) - FP().qS(AP.YH(JP.rV), GP)));
+             je.length = Ye.length, je.sort(((ee, Qe) => Ce().gR(le.nG(ee.oV), ne) - Ce().gR(le.nG(Qe.oV), ne)));
```

#### 2481. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19384` → after: `L19043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19043) · [Before (L19384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19384)

```diff
-             for (const fP of RP) fP.rV !== PP.gM && (wP < JP ? (fP.meshEnabledCombinator.setBooleanType("closestVisibleX", !0), AP.getState(fP.rV, AP.names.kg).enabledCombinator.setBooleanType("closestVisibleX", !0), wP++) : (fP.meshEnabledCombinator.setBooleanType("closestVisibl … [truncated]
+             for (const Me of je) Me.oV !== ee.TE && (re < Qe ? (Me.meshEnabledCombinator.setBooleanType("closestVisibleX", !0), le.getState(Me.oV, le.names.sK).enabledCombinator.setBooleanType("closestVisibleX", !0), re++) : (Me.meshEnabledCombinator.setBooleanType("closestVisibl … [truncated]
```

#### 2482. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19386-L19388` → after: `L19045-L19047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19045-L19047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19045-L19047) · [Before (L19386-L19388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19386-L19388)

```diff
-           PP.on("cg", (function(JP) {
-             const RP = AP.YH(PP.gM),
-               GP = FP().qS(RP, fP);
+           ee.on("IK", (function(Qe) {
+             const je = le.nG(ee.TE),
+               ne = Ce().gR(je, Me);
```

#### 2483. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19417-L19418` → after: `L19076-L19077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19076-L19077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19076-L19077) · [Before (L19417-L19418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19417-L19418)

```diff
-       const SP = (0, wJ.b)(PP),
-         GP = null !== (RP = SP.meshMetadata.lifeformTypeForModelOverride) && void 0 !== RP ? RP : PP,
+       const Re = (0, rQ.e)(ee),
+         ne = null !== (je = Re.meshMetadata.lifeformTypeForModelOverride) && void 0 !== je ? je : ee,
```

#### 2484. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19422-L19423` → after: `L19081-L19082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19081-L19082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19081-L19082) · [Before (L19422-L19423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19422-L19423)

```diff
-         for (const PP of zP.b) lP.push(pP.f[PP][(0, xP.b)(PP)].atlasIdx);
-         wP = LP.h
+         for (const ee of fe.c) Ye.push(Ne.g[ee][(0, Pe.d)(ee)].atlasIdx);
+         re = me.e
```

#### 2485. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19426-L19427` → after: `L19085-L19086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19085-L19086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19085-L19086) · [Before (L19426-L19427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19426-L19427)

```diff
-           RP = (0, HP.e)(JP, "default");
-         for (lP.push(RP.atlasIdx1), lP.push(RP.atlasIdx2), lP.push(RP.atlasIdx3); wP * wP < ZP.o[JP].length;) wP *= 2
+           je = (0, pe.c)(Qe, "default");
+         for (Ye.push(je.atlasIdx1), Ye.push(je.atlasIdx2), Ye.push(je.atlasIdx3); re * re < ce.t[Qe].length;) re *= 2
```

#### 2486. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19437` → after: `L19096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19096) · [Before (L19437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19437)

```diff
-         } = (0, wJ.b)(PP), AP = (0, NP.f)() || !1, fP = null !== (JP = RP.lifeformTypeForModelOverride) && void 0 !== JP ? JP : PP, sP = AP ? eP.c.getModel(`${fP}_Model`, KP.h.LIFEFORM) : null, SP = sP && !sP.notFound;
+         } = (0, rQ.e)(ee), le = (0, Je.g)() || !1, Me = null !== (Qe = je.lifeformTypeForModelOverride) && void 0 !== Qe ? Qe : ee, ae = le ? He.d.getModel(`${Me}_Model`, be.h.LIFEFORM) : null, Re = ae && !ae.notFound;
```

#### 2487. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19441-L19443` → after: `L19100-L19102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19100-L19102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19100-L19102) · [Before (L19441-L19443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19441-L19443)

```diff
-           GP = eP.c.getTexture("Player_Atlas", PP).url
-         } else GP = eP.c.getTexture(`${PP}_Atlas`, KP.k.LIFEFORM_ATLAS).url;
-         let lP = SP ? sP.url : (0, VP.l)(fP, `${fP}_Model.glb`);
+           ne = He.d.getTexture("Player_Atlas", ee).url
+         } else ne = He.d.getTexture(`${ee}_Atlas`, be.k.LIFEFORM_ATLAS).url;
+         let Ye = Re ? ae.url : (0, ue.m)(Me, `${Me}_Model.glb`);
```

#### 2488. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19445` → after: `L19104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19104) · [Before (L19445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19445)

```diff
-         const wP = (0, nP.e)(fP),
+         const re = (0, ve.d)(Me),
```

#### 2489. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19449` → after: `L19108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19108) · [Before (L19449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19449)

```diff
-               AP = (0, VP.l)(PP, `${PP}${CP}`)
+               le = (0, ue.m)(ee, `${ee}${Oe}`)
```

#### 2490. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19453-L19459` → after: `L19112-L19118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19112-L19118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19112-L19118) · [Before (L19453-L19459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19453-L19459)

```diff
-             const fP = (0, QP.i)(AP);
-             if (!fP) return console.error(`Pre-reconstructed GLB for ${PP} is no longer base64-inlined - cannot verify its build hash. Falling back to runtime reconstruction.`), null;
-             const sP = (0, QP.i)(JP);
-             if (!sP) return console.error(`GLB for ${PP} is no longer base64-inlined - cannot verify the pre-reconstructed build hash. Falling back to runtime reconstruction.`), null;
-             const SP = (0, QP.c)(fP.base64),
-               GP = (0, BP.m)(RP, sP.base64);
-             if ((0, BP.H)(SP) !== GP) return console.error(`Stale pre-reconstructed model for ${PP} - re-run \`npm run buildMeshes\`. Falling back to runtime reconstruction.`), null;
+             const Me = (0, ke.h)(le);
+             if (!Me) return console.error(`Pre-reconstructed GLB for ${ee} is no longer base64-inlined - cannot verify its build hash. Falling back to runtime reconstruction.`), null;
+             const ae = (0, ke.h)(Qe);
+             if (!ae) return console.error(`GLB for ${ee} is no longer base64-inlined - cannot verify the pre-reconstructed build hash. Falling back to runtime reconstruction.`), null;
+             const Re = (0, ke.d)(Me.base64),
+               ne = (0, de.l)(je, ae.base64);
+             if ((0, de.y)(Re) !== ne) return console.error(`Stale pre-reconstructed model for ${ee} - re-run \`npm run buildMeshes\`. Falling back to runtime reconstruction.`), null;
```

#### 2491. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19468` → after: `L19127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19127) · [Before (L19468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19468)

```diff
-       await (0, HJ.r)(`lifeform ${PP} materials`);
+       await (0, pQ.s)(`lifeform ${ee} materials`);
```

#### 2492. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19479` → after: `L19138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19138) · [Before (L19479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19479)

```diff
-       if (!(0, dP.J)(SP.getArmourMetadata)) {
+       if (!(0, se.F)(Re.getArmourMetadata)) {
```

#### 2493. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19486` → after: `L19145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19145) · [Before (L19486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19486)

```diff
-           return (0, sJ.d)({
+           return (0, aQ.c)({
```

#### 2494. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19488` → after: `L19147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19147) · [Before (L19488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19488)

```diff
-             Rp: RP,
+             KN: je,
```

#### 2495. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19490` → after: `L19149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19149) · [Before (L19490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19490)

```diff
-               transparencyMode: IJ.d.MATERIAL_OPAQUE,
+               transparencyMode: oQ.e.MATERIAL_OPAQUE,
```

#### 2496. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19495` → after: `L19154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19154) · [Before (L19495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19495)

```diff
-                 samplingMode: jJ.d.nearest,
+                 samplingMode: iQ.h.nearest,
```

#### 2497. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19505` → after: `L19164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19164) · [Before (L19505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19505)

```diff
-               (0, vJ.s)(PP, RJ.c, {
+               (0, AQ.p)(ee, jQ.e, {
```

#### 2498. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19507` → after: `L19166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19166) · [Before (L19507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19507)

```diff
-               }), (0, JJ.b)(PP, (0, MP.h)().og), (0, fJ.e)(PP), (0, vJ.s)(PP, AJ.e), (0, vJ.O)(PP)
+               }), (0, QQ.b)(ee, (0, Xe.i)().CK), (0, MQ.c)(ee), (0, AQ.p)(ee, lQ.f), (0, AQ.N)(ee)
```

#### 2499. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19511` → after: `L19170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19170) · [Before (L19511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19511)

```diff
-         }(`${PP}ArmourMaterial`, RP, JP), YP = RP.textureOffsets, iP = RP.isArmourVisibleByDefault
+         }(`${ee}ArmourMaterial`, je, Qe), ge = je.textureOffsets, te = je.isArmourVisibleByDefault
```

#### 2500. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19513` → after: `L19172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19172) · [Before (L19513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19513)

```diff
-       const WP = (0, nP.e)(GP);
+       const Be = (0, ve.d)(ne);
```

#### 2501. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19515` → after: `L19174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19174) · [Before (L19515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19515)

```diff
-         const fP = await (0, SJ.f)(RP, AP, {}).catch((PP => (console.error(`Failed to parse pre-reconstructed model for ${JP} - falling back to runtime reconstruction.`, PP, ...null !== PP && void 0 !== PP && PP.innerError ? [PP.innerError] : []), null)));
+         const Me = await (0, RQ.h)(je, le, {}).catch((ee => (console.error(`Failed to parse pre-reconstructed model for ${Qe} - falling back to runtime reconstruction.`, ee, ...null !== ee && void 0 !== ee && ee.innerError ? [ee.innerError] : []), null)));
```

#### 2502. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19517-L19519` → after: `L19176-L19178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19176-L19178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19176-L19178) · [Before (L19517-L19519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19517-L19519)

```diff
-         await (0, HJ.r)(`lifeform ${PP} model`), fP.addAllToScene();
-         const sP = (0, lJ.f)(fP, AP);
-         if (!sP) return fP.dispose(), console.error(`Corrupt pre-reconstructed model for ${JP} (no __root__) - falling back to runtime reconstruction.`), null;
+         await (0, pQ.s)(`lifeform ${ee} model`), Me.addAllToScene();
+         const ae = (0, YQ.h)(Me, le);
+         if (!ae) return Me.dispose(), console.error(`Corrupt pre-reconstructed model for ${Qe} (no __root__) - falling back to runtime reconstruction.`), null;
```

#### 2503. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19523` → after: `L19182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19182) · [Before (L19523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19523)

```diff
-         const RP = await (0, SJ.f)("", JP, {
+         const je = await (0, RQ.h)("", Qe, {
```

#### 2504. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19526` → after: `L19185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19185) · [Before (L19526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19526)

```diff
-         await (0, HJ.r)(`lifeform ${PP} model`), mP = WP ? lJ.e.reconstructModel(RP, WP.reconstructionSchema, JP, gP) : {
+         await (0, pQ.s)(`lifeform ${ee} model`), ze = Be ? YQ.e.reconstructModel(je, Be.reconstructionSchema, Qe, Ke) : {
```

#### 2505. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19531-L19532` → after: `L19190-L19191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19190-L19191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19190-L19191) · [Before (L19531-L19532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19531-L19532)

```diff
-       await (0, HJ.r)(`lifeform ${PP} meshes`);
-       const OP = (0, MP.h)(),
+       await (0, pQ.s)(`lifeform ${ee} meshes`);
+       const Le = (0, Xe.i)(),
```

#### 2506. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19534` → after: `L19193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19193) · [Before (L19534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19534)

```diff
-           og: rP
+           CK: Te
```

#### 2507. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19536-L19537` → after: `L19195-L19196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19195-L19196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19195-L19196) · [Before (L19536-L19537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19536-L19537)

```diff
-         XP = rP.aU,
-         oP = sP || !rP.jz;
+         Ue = Te.XE,
+         qe = ae || !Te.hf;
```

#### 2508. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19540-L19541` → after: `L19199-L19200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19199-L19200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19199-L19200) · [Before (L19540-L19541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19540-L19541)

```diff
-         const PP = (0, VP.j)(fP) ? aP : null !== (cP = null !== vP && void 0 !== vP && vP.includes(fP.name) ? hP : null) && void 0 !== cP ? cP : TP;
-         PP && oP && (sP ? JP.JGP(fP, !1) : rP.yV(fP)), (0, BP.x)(fP) || (0, BP.F)(fP, 1 / 512), fP.KU(), fP.material = PP, fP.sideOrientation = IJ.d.CounterClockWiseSideOrientation, (0, gJ.f)(fP) ? null !== yP && void 0 !== yP && yP.includes(fP.name) && (fP.noSunShadowVertices =  … [truncated]
+         const ee = (0, ue.e)(Me) ? Fe : null !== (We = null !== Ae && void 0 !== Ae && Ae.includes(Me.name) ? Ge : null) && void 0 !== We ? We : he;
+         ee && qe && (ae ? Qe.dRe(Me, !1) : Te.YV(Me)), (0, de.u)(Me) || (0, de.x)(Me, 1 / 512), Me.QV(), Me.material = ee, Me.sideOrientation = oQ.e.CounterClockWiseSideOrientation, (0, KQ.h)(Me) ? null !== we && void 0 !== we && we.includes(Me.name) && (Me.noSunShadowVertices =  … [truncated]
```

#### 2509. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19544` → after: `L19203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19203) · [Before (L19544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19544)

```diff
-         ((0, gJ.f)(fP) ? !fP.material : !fP.YM().meshes.includes(fP)) && 0 === fP.getChildMeshes().length && fP.lD(!1)
+         ((0, KQ.h)(Me) ? !Me.material : !Me.yE().meshes.includes(Me)) && 0 === Me.getChildMeshes().length && Me.sG(!1)
```

#### 2510. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19550` → after: `L19209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19209) · [Before (L19550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19550)

```diff
-           "ArmLeftMesh" === zP.name && zP.translate(fP.Cy.LeftReadOnly, PP), "ArmRightMesh" === zP.name && zP.translate(fP.Cy.RightReadOnly, PP), "HeadMesh" === zP.name && zP.translate(fP.Cy.DownReadOnly, PP), "LegLeftMesh" === zP.name && zP.translate(fP.Cy.UpReadOnly, PP), "LegR … [truncated]
+           "ArmLeftMesh" === fe.name && fe.translate(Me.Qf.LeftReadOnly, ee), "ArmRightMesh" === fe.name && fe.translate(Me.Qf.RightReadOnly, ee), "HeadMesh" === fe.name && fe.translate(Me.Qf.DownReadOnly, ee), "LegLeftMesh" === fe.name && fe.translate(Me.Qf.UpReadOnly, ee), "LegR … [truncated]
```

#### 2511. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19557` → after: `L19216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19216) · [Before (L19557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19557)

```diff
-         for (const fP of qP) fP.material && rP.yV(fP);
+         for (const Me of Ie) Me.material && Te.YV(Me);
```

#### 2512. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19559-L19560` → after: `L19218-L19219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19218-L19219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19218-L19219) · [Before (L19559-L19560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19559-L19560)

```diff
-         const PP = (0, VP.l)("Player", "cape_cuboid_18_12.glb").replace("model/gltf-binary;", ""),
-           RP = await (0, SJ.d)("", JP, {
+         const ee = (0, ue.m)("Player", "cape_cuboid_18_12.glb").replace("model/gltf-binary;", ""),
+           je = await (0, RQ.e)("", Qe, {
```

#### 2513. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19566-L19568` → after: `L19225-L19227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19225-L19227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19225-L19227) · [Before (L19566-L19568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19566-L19568)

```diff
-           } = JP.yE();
-           if (fP.Cy.DistanceSquared(PP.minimum, PP.maximum)) {
-             (0, BP.x)(JP) || (0, BP.F)(JP, 1 / 128), JP.name = "Cape", JP.rg = JP.rg.scale(.12), JP.sp = !1, FP = JP;
+           } = Qe.wZ();
+           if (Me.Qf.DistanceSquared(ee.minimum, ee.maximum)) {
+             (0, de.u)(Qe) || (0, de.x)(Qe, 1 / 128), Qe.name = "Cape", Qe.JK = Qe.JK.scale(.12), Qe.AN = !1, Ce = Qe;
```

#### 2514. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19575` → after: `L19234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19234) · [Before (L19575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19575)

```diff
-           Rp: JP,
+           KN: Qe,
```

#### 2515. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19581` → after: `L19240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19240) · [Before (L19581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19581)

```diff
-           meshGroupsWithDifferentAtlases: Object.fromEntries(Object.entries(null !== (AP = SP.meshMetadata.meshGroupsWithDifferentAtlases) && void 0 !== AP ? AP : {}).map((JP => {
+           meshGroupsWithDifferentAtlases: Object.fromEntries(Object.entries(null !== (le = Re.meshMetadata.meshGroupsWithDifferentAtlases) && void 0 !== le ? le : {}).map((Qe => {
```

#### 2516. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19584` → after: `L19243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19243) · [Before (L19584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19584)

```diff
-               numTexturesInAtlas: "default" === AP.numTexturesInAtlas ? "Player" === GP ? wP : ZP.o[PP].length : AP.numTexturesInAtlas
+               numTexturesInAtlas: "default" === le.numTexturesInAtlas ? "Player" === ne ? re : ce.t[ee].length : le.numTexturesInAtlas
```

#### 2517. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19588` → after: `L19247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19247) · [Before (L19588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19588)

```diff
-         tP = sP ? `${PP}Preview` : PP;
+         Ee = ae ? `${ee}Preview` : ee;
```

#### 2518. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19614` → after: `L19273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19273) · [Before (L19614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19614)

```diff
-       }), XP.setPickableForType(tP, !sP), XP.setCullableForType(tP, !sP), (0, GJ.t)(kP), {
+       }), Ue.setPickableForType(Ee, !ae), Ue.setCullableForType(Ee, !ae), (0, nQ.p)(ye), {
```

#### 2519. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19622-L19624` → after: `L19281-L19283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19281-L19283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19281-L19283) · [Before (L19622-L19624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19622-L19624)

```diff
-       return (0, sJ.d)({
-         name: `${PP}SpriteSheet${sP?"":"WithVisibleBackFaces"}`,
-         Rp: JP,
+       return (0, aQ.c)({
+         name: `${ee}SpriteSheet${ae?"":"WithVisibleBackFaces"}`,
+         KN: Qe,
```

#### 2520. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19632` → after: `L19291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19291) · [Before (L19632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19632)

```diff
-             samplingMode: jJ.d.nearest
+             samplingMode: iQ.h.nearest
```

#### 2521. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19643` → after: `L19302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19302) · [Before (L19643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19643)

```diff
-           (0, uP.e)(PP, AP, AP, fP), (0, vJ.s)(PP, PJ.e), (0, JJ.b)(PP, (0, MP.h)().og), (0, fJ.e)(PP), (0, vJ.O)(PP)
+           (0, De.c)(ee, le, le, Me), (0, AQ.p)(ee, eQ.d), (0, QQ.b)(ee, (0, Xe.i)().CK), (0, MQ.c)(ee), (0, AQ.N)(ee)
```

#### 2522. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19653-L19655` → after: `L19312-L19314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19312-L19314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19312-L19314) · [Before (L19653-L19655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19653-L19655)

```diff
-       const sP = (0, MP.h)().og.aU,
-         SP = fP ? `${PP}Preview` : PP;
-       if (!sP.hasType(SP)) throw new Error(`Thin instance manager not set up for ${PP}`);
+       const ae = (0, Xe.i)().CK.XE,
+         Re = Me ? `${ee}Preview` : ee;
+       if (!ae.hasType(Re)) throw new Error(`Thin instance manager not set up for ${ee}`);
```

#### 2523. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19657` → after: `L19316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19316) · [Before (L19657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19657)

```diff
-       RP && sP.lD(GP, !0);
+       je && ae.sG(ne, !0);
```

#### 2524. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19661` → after: `L19320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19320) · [Before (L19661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19661)

```diff
-       return sP.setGroupEnabled(GP, "armour", lP), lP && sP.setGroup(GP, "armour", "aArmourTint", 1, 1, 1, 0), ZJ[PP].meshApi.updateMeshOverlayColour(GP, new AP.c(0, 0, 0, 0)), ZJ[PP].meshApi.updateMeshLightLevels(GP, yJ.d), sP.getScale(GP).scaleInPlace(JP), sP.setDirty(GP, 0), G … [truncated]
+       return ae.setGroupEnabled(ne, "armour", Ye), Ye && ae.setGroup(ne, "armour", "aArmourTint", 1, 1, 1, 0), cQ[ee].meshApi.updateMeshOverlayColour(ne, new le.e(0, 0, 0, 0)), cQ[ee].meshApi.updateMeshLightLevels(ne, wQ.b), ae.getScale(ne).scaleInPlace(Qe), ae.setDirty(ne, 0), n … [truncated]
```

#### 2525. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19668` → after: `L19327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19327) · [Before (L19668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19668)

```diff
-         pY: nP
+         qL: ve
```

#### 2526. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19671` → after: `L19330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19330) · [Before (L19671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19671)

```diff
-       } = (0, wJ.b)(PP), TP = JP.og.aU, hP = aJ(PP), aP = TP.hSP(hP, 0);
+       } = (0, rQ.e)(ee), he = Qe.CK.XE, Ge = FQ(ee), Fe = he.wRe(Ge, 0);
```

#### 2527. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19673` → after: `L19332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19332) · [Before (L19673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19673)

```diff
-       "humanoidMesh" === DP.type ? (YP = iP.m, XP = iP.i) : (YP = iP.g, XP = iP.f), nP.oV(RP, nP.names.moveState), nP.oV(RP, "genericLifeformState"), nP.oV(RP, "genericLifeform", {
+       "humanoidMesh" === Se.type ? (ge = te.o, Ue = te.m) : (ge = te.i, Ue = te.f), ve.KV(je, ve.names.moveState), ve.KV(je, "genericLifeformState"), ve.KV(je, "genericLifeform", {
```

#### 2528. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19675-L19677` → after: `L19334-L19336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19334-L19336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19334-L19336) · [Before (L19675-L19677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19675-L19677)

```diff
-           WU: hP,
-           ISP: aP
-         }), nP.oV(RP, "XT"), nP.oV(RP, "meshRotation", {
+           uE: Ge,
+           QRe: Fe
+         }), ve.KV(je, "YL"), ve.KV(je, "meshRotation", {
```

#### 2529. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19683` → after: `L19342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19342) · [Before (L19683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19683)

```diff
-           modelYRotationOffset: null !== (fP = DP.modelYRotationOffset) && void 0 !== fP ? fP : 0
+           modelYRotationOffset: null !== (Me = Se.modelYRotationOffset) && void 0 !== Me ? Me : 0
```

#### 2530. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19686` → after: `L19345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19345) · [Before (L19686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19686)

```diff
-           const RP = PP.pY.DsP(JP),
+           const je = ee.qL.iae(Qe),
```

#### 2531. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19688` → after: `L19347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19347) · [Before (L19688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19688)

```diff
-             fP = PP.HZ.showPlayersInUnloadedChunks || !1;
+             Me = ee.pG.showPlayersInUnloadedChunks || !1;
```

#### 2532. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19692` → after: `L19351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19351) · [Before (L19692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19692)

```diff
-           PP.pY.oV(JP, "inLoadedChunk", {
+           ee.qL.KV(Qe, "inLoadedChunk", {
```

#### 2533. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19694` → after: `L19353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19353) · [Before (L19694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19694)

```diff
-               sP = fP, SP || (AP.setBooleanType("inLoadedChunk", fP), JP !== PP.gM && (RP.isLifeformMeshEnabled = fP))
+               ae = Me, Re || (le.setBooleanType("inLoadedChunk", Me), Qe !== ee.TE && (je.isLifeformMeshEnabled = Me))
```

#### 2534. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19697-L19698` → after: `L19356-L19357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19356-L19357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19356-L19357) · [Before (L19697-L19698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19697-L19698)

```diff
-           const GP = kP.b.subscribe("showPlayersInUnloadedChunks", (fP => {
-               SP = fP, SP ? (AP.setBooleanType("inLoadedChunk", !0), RP.isLifeformMeshEnabled = !0) : (AP.setBooleanType("inLoadedChunk", sP), JP !== PP.gM && (RP.isLifeformMeshEnabled = sP))
+           const ne = ye.e.subscribe("showPlayersInUnloadedChunks", (Me => {
+               Re = Me, Re ? (le.setBooleanType("inLoadedChunk", !0), je.isLifeformMeshEnabled = !0) : (le.setBooleanType("inLoadedChunk", ae), Qe !== ee.TE && (je.isLifeformMeshEnabled = ae))
```

#### 2535. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19700-L19701` → after: `L19359-L19360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19359-L19360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19359-L19360) · [Before (L19700-L19701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19700-L19701)

```diff
-             lP = qP.m.subscribe(`lifeformDisposed|${JP}`, (() => {
-               GP(), qP.m.unsubscribe(lP)
+             Ye = Ie.i.subscribe(`lifeformDisposed|${Qe}`, (() => {
+               ne(), Ie.i.unsubscribe(Ye)
```

#### 2536. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19703-L19705` → after: `L19362-L19364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19362-L19364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19362-L19364) · [Before (L19703-L19705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19703-L19705)

```diff
-         }(JP, RP), nP.oV(RP, "updateWalkingState", {
-           WU: hP,
-           ISP: aP,
+         }(Qe, je), ve.KV(je, "updateWalkingState", {
+           uE: Ge,
+           QRe: Fe,
```

#### 2537. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19707-L19716` → after: `L19366-L19375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19366-L19375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19366-L19375) · [Before (L19707-L19716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19707-L19716)

```diff
-         }), nP.oV(RP, nP.names[DP.type], {
-           WU: hP,
-           ISP: aP,
-           heldItemPositionParams: null !== (sP = DP.heldItemPositionParams) && void 0 !== sP ? sP : {},
-           maxWalkingAngleOverride: null !== (gP = DP.walkingLegSwingAngle) && void 0 !== gP ? gP : null
-         }), nP.oV(RP, "animator", {
-           WU: hP,
-           ISP: aP,
-           modelLifeformType: null !== (jP = DP.lifeformTypeForModelOverride) && void 0 !== jP ? jP : PP
-         }), LJ.f.hasAnimation(PP) && nP.oV(RP, "rigAnimation", {
+         }), ve.KV(je, ve.names[Se.type], {
+           uE: Ge,
+           QRe: Fe,
+           heldItemPositionParams: null !== (ae = Se.heldItemPositionParams) && void 0 !== ae ? ae : {},
+           maxWalkingAngleOverride: null !== (Ke = Se.walkingLegSwingAngle) && void 0 !== Ke ? Ke : null
+         }), ve.KV(je, "animator", {
+           uE: Ge,
+           QRe: Fe,
+           modelLifeformType: null !== (ie = Se.lifeformTypeForModelOverride) && void 0 !== ie ? ie : ee
+         }), mQ.e.hasAnimation(ee) && ve.KV(je, "rigAnimation", {
```

#### 2538. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19718` → after: `L19377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19377) · [Before (L19718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19718)

```diff
-           WU: hP
+           uE: Ge
```

#### 2539. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19722-L19723` → after: `L19381-L19382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19381-L19382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19381-L19382) · [Before (L19722-L19723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19722-L19723)

```diff
-             pY: AP
-           } = JP, fP = (0, wJ.b)(PP), sP = AP.DsP(RP), lP = AP.getState(RP, AP.names.kg);
+             qL: le
+           } = Qe, Me = (0, rQ.e)(ee), ae = le.iae(je), Ye = le.getState(je, le.names.sK);
```

#### 2540. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19726` → after: `L19385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19385) · [Before (L19726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19726)

```diff
-               sP.meshEnabledCombinator.setBooleanType(PP, JP), AP.getState(RP, AP.names.kg).enabledCombinator.setBooleanType(PP, JP)
+               ae.meshEnabledCombinator.setBooleanType(ee, Qe), le.getState(je, le.names.sK).enabledCombinator.setBooleanType(ee, Qe)
```

#### 2541. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19729` → after: `L19388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19388) · [Before (L19729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19729)

```diff
-               const sP = AP.getState((0, SP.b)(RP), fP.meshMetadata.type);
+               const ae = le.getState((0, Re.c)(je), Me.meshMetadata.type);
```

#### 2542. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19731` → after: `L19390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19390) · [Before (L19731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19731)

```diff
-                 JP.og.aU.setVisibility(sP.WU, PP)
+                 Qe.CK.XE.setVisibility(ae.uE, ee)
```

#### 2543. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19733` → after: `L19392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19392) · [Before (L19733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19733)

```diff
-               const GP = (0, MP.d)().getFollowingEntities(RP);
+               const ne = (0, Xe.e)().getFollowingEntities(je);
```

#### 2544. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19735` → after: `L19394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19394) · [Before (L19735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19735)

```diff
-                 const fP = AP.tfP(RP);
+                 const Me = le.WMe(je);
```

#### 2545. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19738` → after: `L19397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19397) · [Before (L19738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19738)

```diff
-                     WU: RP
+                     uE: je
```

#### 2546. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19741-L19742` → after: `L19400-L19401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19400-L19401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19400-L19401) · [Before (L19741-L19742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19741-L19742)

```diff
-                     JP.og.aU.lD(RP, PP)
-                   } else fP.mesh.name !== rP.d.SKYBOX && (fP.mesh.isVisible = PP)
+                     Qe.CK.XE.sG(je, ee)
+                   } else Me.mesh.name !== Te.c.SKYBOX && (Me.mesh.isVisible = ee)
```

#### 2547. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19745` → after: `L19404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19404) · [Before (L19745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19745)

```diff
-               AP.getState(RP, AP.names.kg).enabledCombinator.setBooleanType("visible", PP)
+               le.getState(je, le.names.sK).enabledCombinator.setBooleanType("visible", ee)
```

#### 2548. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19748-L19749` → after: `L19407-L19408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19407-L19408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19407-L19408) · [Before (L19748-L19749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19748-L19749)

```diff
-               const sP = (0, GP.b)("meshScaling", AP),
-                 lP = JP.pY.getState((0, SP.b)(RP), fP.meshMetadata.type);
+               const ae = (0, ne.e)("meshScaling", le),
+                 Ye = Qe.qL.getState((0, Re.c)(je), Me.meshMetadata.type);
```

#### 2549. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19751` → after: `L19410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19410) · [Before (L19751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19751)

```diff
-               const wP = (0, MP.h)().og.aU,
+               const re = (0, Xe.i)().CK.XE,
```

#### 2550. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19753` → after: `L19412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19412) · [Before (L19753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19753)

```diff
-                   WU: IP
+                   uE: oe
```

#### 2551. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19756` → after: `L19415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19415) · [Before (L19756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19756)

```diff
-               const gP = JP.pY.getState((0, SP.b)(RP), "animator"),
+               const Ke = Qe.qL.getState((0, Re.c)(je), "animator"),
```

#### 2552. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19758` → after: `L19417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19417) · [Before (L19758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19758)

```diff
-                 yP = jP ? vP.h : wP.getNodeNames(IP);
+                 we = ie ? Ae.l : re.getNodeNames(oe);
```

#### 2553. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19763` → after: `L19422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19422) · [Before (L19763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19763)

```diff
-                   RP = null !== (zP = sP[PP]) && void 0 !== zP ? zP : [1, 1, 1];
+                   je = null !== (fe = ae[ee]) && void 0 !== fe ? fe : [1, 1, 1];
```

#### 2554. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19767-L19770` → after: `L19426-L19429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19426-L19429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19426-L19429) · [Before (L19767-L19770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19767-L19770)

```diff
-             jP = JP.bp[JP.gM][RP];
-           jP && (wP("notDead", (0, GP.b)("_isAlive", jP._isAlive)), wP("canSeeSetting", (0, GP.b)("canSee", jP.canSee)), IP(!jP._invisibleEffect), gP(jP.meshScaling));
-           const yP = qP.m.subscribe(`otherEntitySettingsClientifiedEId|${RP}|_isAlive`, (PP => {
-               wP("notDead", (0, GP.b)("_isAlive", PP))
+             ie = Qe.DN[Qe.TE][je];
+           ie && (re("notDead", (0, ne.e)("_isAlive", ie._isAlive)), re("canSeeSetting", (0, ne.e)("canSee", ie.canSee)), oe(!ie._invisibleEffect), Ke(ie.meshScaling));
+           const we = Ie.i.subscribe(`otherEntitySettingsClientifiedEId|${je}|_isAlive`, (ee => {
+               re("notDead", (0, ne.e)("_isAlive", ee))
```

#### 2555. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19772-L19773` → after: `L19431-L19432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19431-L19432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19431-L19432) · [Before (L19772-L19773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19772-L19773)

```diff
-             zP = qP.m.subscribe(`otherEntitySettingsClientifiedEId|${RP}|canSee`, (PP => {
-               wP("canSeeSetting", (0, GP.b)("canSee", PP))
+             fe = Ie.i.subscribe(`otherEntitySettingsClientifiedEId|${je}|canSee`, (ee => {
+               re("canSeeSetting", (0, ne.e)("canSee", ee))
```

#### 2556. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19775` → after: `L19434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19434) · [Before (L19775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19775)

```diff
-             pP = qP.m.subscribe(`otherEntitySettingsClientifiedEId|${RP}|_invisibleEffect`, (PP => {
+             Ne = Ie.i.subscribe(`otherEntitySettingsClientifiedEId|${je}|_invisibleEffect`, (ee => {
```

#### 2557. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19778` → after: `L19437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19437) · [Before (L19778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19778)

```diff
-             xP = qP.m.subscribe(`otherEntitySettingsClientifiedEId|${RP}|meshScaling`, (PP => {
+             Pe = Ie.i.subscribe(`otherEntitySettingsClientifiedEId|${je}|meshScaling`, (ee => {
```

#### 2558. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19782` → after: `L19441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19441) · [Before (L19782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19782)

```diff
-           if (RP === JP.gM) {
+           if (je === Qe.TE) {
```

#### 2559. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19786-L19788` → after: `L19445-L19447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19445-L19447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19445-L19447) · [Before (L19786-L19788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19786-L19788)

```diff
-             LP = qP.m.subscribe(`otherEntitySettingsClientifiedEId|${JP.gM}|_isAlive`, (RP => {
-               const AP = JP.pY.R7(JP.gM);
-               if ((0, GP.b)("_isAlive", RP)) {
+             me = Ie.i.subscribe(`otherEntitySettingsClientifiedEId|${Qe.TE}|_isAlive`, (je => {
+               const le = Qe.qL.k_(Qe.TE);
+               if ((0, ne.e)("_isAlive", je)) {
```

#### 2560. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19791` → after: `L19450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19450) · [Before (L19791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19791)

```diff
-               } else PP.gravityMultiplier = AP.gravityMultiplier, AP.gravityMultiplier = 0, AP.Yp[0] = 0, AP.Yp[1] = 0, AP.Yp[2] = 0, AP.q_[0] = 0, AP.q_[1] = 0, AP.q_[2] = 0, AP.e_[0] = 0, AP.e_[1] = 0, AP.e_[2] = 0
+               } else ee.gravityMultiplier = le.gravityMultiplier, le.gravityMultiplier = 0, le.TN[0] = 0, le.TN[1] = 0, le.TN[2] = 0, le.p_[0] = 0, le.p_[1] = 0, le.p_[2] = 0, le.v_[0] = 0, le.v_[1] = 0, le.v_[2] = 0
```

#### 2561. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19794-L19795` → after: `L19453-L19454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19453-L19454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19453-L19454) · [Before (L19794-L19795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19794-L19795)

```diff
-           const HP = qP.m.subscribe(`lifeformDisposed|${RP}`, (() => {
-             qP.m.unsubscribe(yP), qP.m.unsubscribe(zP), qP.m.unsubscribe(pP), qP.m.unsubscribe(xP), qP.m.unsubscribe(LP), qP.m.unsubscribe(HP)
+           const pe = Ie.i.subscribe(`lifeformDisposed|${je}`, (() => {
+             Ie.i.unsubscribe(we), Ie.i.unsubscribe(fe), Ie.i.unsubscribe(Ne), Ie.i.unsubscribe(Pe), Ie.i.unsubscribe(me), Ie.i.unsubscribe(pe)
```

#### 2562. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19797-L19798` → after: `L19456-L19457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19456-L19457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19456-L19457) · [Before (L19797-L19798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19797-L19798)

```diff
-         }(PP, JP, RP), nP.oV(RP, nP.names.mesh, {
-           DgP: "humanoidMesh" === DP.type ? PP => {
+         }(ee, Qe, je), ve.KV(je, ve.names.mesh, {
+           Voe: "humanoidMesh" === Se.type ? ee => {
```

#### 2563. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19800` → after: `L19459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19459) · [Before (L19800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19800)

```diff
-             const fP = nP.JsP(RP),
+             const Me = ve.dMe(je),
```

#### 2564. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19804` → after: `L19463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19463) · [Before (L19804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19804)

```diff
-               SP = null !== (AP = fP.ridingVehicleEId) && void 0 !== AP ? AP : null;
+               Re = null !== (le = Me.ridingVehicleEId) && void 0 !== le ? le : null;
```

#### 2565. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19807-L19808` → after: `L19466-L19467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19466-L19467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19466-L19467) · [Before (L19807-L19808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19807-L19808)

```diff
-               const AP = JP.bloxd.getEntityHeading(null !== SP && void 0 !== SP ? SP : RP, !0);
-               FP().gp(PP, sP, FP().ZERO, AP)
+               const le = Qe.bloxd.getEntityHeading(null !== Re && void 0 !== Re ? Re : je, !0);
+               Ce().GA(ee, ae, Ce().ZERO, le)
```

#### 2566. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19810` → after: `L19469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19469) · [Before (L19810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19810)

```diff
-             null !== SP && (0, bP.e)(JP, SP, PP)
+             null !== Re && (0, Ve.b)(Qe, Re, ee)
```

#### 2567. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19812-L19813` → after: `L19471-L19472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19471-L19472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19471-L19472) · [Before (L19812-L19813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19812-L19813)

```diff
-           WU: hP,
-           ISP: aP,
+           uE: Ge,
+           QRe: Fe,
```

#### 2568. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19815-L19819` → after: `L19474-L19478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19474-L19478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19474-L19478) · [Before (L19815-L19819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19815-L19819)

```diff
-           sp: !1,
-           hgP: !1
-         }), nP.oV(RP, nP.names.cape);
-       const oP = (0, IP.d)(JP).getFloating((0, SP.b)(RP));
-       nP.oV(RP, "floating", oP ? {
+           AN: !1,
+           Zoe: !1
+         }), ve.KV(je, ve.names.cape);
+       const qe = (0, oe.c)(Qe).getFloating((0, Re.c)(je));
+       ve.KV(je, "floating", qe ? {
```

#### 2569. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19821` → after: `L19480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19480) · [Before (L19821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19821)

```diff
-         xJ: oP.xJ
+         GQ: qe.GQ
```

#### 2570. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19823-L19825` → after: `L19482-L19484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19482-L19484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19482-L19484) · [Before (L19823-L19825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19823-L19825)

```diff
-       const NP = nP.DsP(RP).meshEnabledCombinator.getTotalBooleanVal();
-       if (TP.lD(hP, NP), TP.setEntityId(hP, RP), TP.setPickable(hP, (0, xJ.i)(RP)), FJ(PP)) {
-         nP.oV(RP, nP.names.meshAttachments);
+       const Je = ve.iae(je).meshEnabledCombinator.getTotalBooleanVal();
+       if (he.sG(Ge, Je), he.setEntityId(Ge, je), he.setPickable(Ge, (0, PQ.h)(je)), CQ(ee)) {
+         ve.KV(je, ve.names.meshAttachments);
```

#### 2571. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19828` → after: `L19487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19487) · [Before (L19828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19828)

```diff
-           for (const JP of vP.c) {
+           for (const Qe of Ae.d) {
```

#### 2572. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19833` → after: `L19492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19492) · [Before (L19833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19833)

```diff
-       if ((0, wP.k)(JP, (0, SP.b)(RP)), "Player" === PP) {
+       if ((0, re.k)(Qe, (0, Re.c)(je)), "Player" === ee) {
```

#### 2573. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19835-L19836` → after: `L19494-L19495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19494-L19495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19494-L19495) · [Before (L19835-L19836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19835-L19836)

```diff
-         if (lP.d[RP]) {
-           const JP = (0, SP.b)(RP),
+         if (Ye.c[je]) {
+           const Qe = (0, Re.c)(je),
```

#### 2574. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19838` → after: `L19497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19497) · [Before (L19838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19838)

```diff
-           for (const PP of WP.p) lP.d[RP][PP] && AP.updatePlayerCosmetic(JP, hP, PP, lP.d[RP][PP])
+           for (const ee of Be.v) Ye.c[je][ee] && le.updatePlayerCosmetic(Qe, Ge, ee, Ye.c[je][ee])
```

#### 2575. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19840-L19841` → after: `L19499-L19500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19499-L19500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19499-L19500) · [Before (L19840-L19841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19840-L19841)

```diff
-         RP === JP.gM || null !== (cP = (0, MP.d)().client) && void 0 !== cP && cP.isReplayMode() || (nP.oV(RP, "proximityHide"), qP.m.lg(`otherPlayerTeleported|${RP}`, {
-           pos: JP.pY.YH(RP)
+         je === Qe.TE || null !== (We = (0, Xe.e)().client) && void 0 !== We && We.isReplayMode() || (ve.KV(je, "proximityHide"), Ie.i.iK(`otherPlayerTeleported|${je}`, {
+           pos: Qe.qL.nG(je)
```

#### 2576. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19844-L19845` → after: `L19503-L19504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19503-L19504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19503-L19504) · [Before (L19844-L19845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19844-L19845)

```diff
-       nP.getState(RP, nP.names.kg).size = mP.b, nP.oV(RP, "proximityFade", {
-         serverOpacity: null !== (yP = null === (zP = JP.bp[JP.gM][RP]) || void 0 === zP ? void 0 : zP.opacity) && void 0 !== yP ? yP : 1
+       ve.getState(je, ve.names.sK).size = ze.e, ve.KV(je, "proximityFade", {
+         serverOpacity: null !== (we = null === (fe = Qe.DN[Qe.TE][je]) || void 0 === fe ? void 0 : fe.opacity) && void 0 !== we ? we : 1
```

#### 2577. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19848-L19849` → after: `L19507-L19508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19507-L19508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19507-L19508) · [Before (L19848-L19849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19848-L19849)

```diff
-       RP === JP.gM && (eP = JP.uC, qP.m.subscribe("initInfoReceived", (() => {
-         eP = JP.uC
+       je === Qe.TE && (He = Qe.Ix, Ie.i.subscribe("initInfoReceived", (() => {
+         He = Qe.Ix
```

#### 2578. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19851-L19853` → after: `L19510-L19512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19510-L19512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19510-L19512) · [Before (L19851-L19853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19851-L19853)

```diff
-       const dP = (0, MP.d)().GJP(RP);
-       OJ[(0, SP.b)(RP)] = dP, EP(JP, RP, PP, dP);
-       const KP = qP.m.subscribe("otherEntitySettings|opacity", (PP => {
+       const se = (0, Xe.e)().iQe(je);
+       LQ[(0, Re.c)(je)] = se, Ze(Qe, je, ee, se);
+       const be = Ie.i.subscribe("otherEntitySettings|opacity", (ee => {
```

#### 2579. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19859-L19860` → after: `L19518-L19519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19518-L19519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19518-L19519) · [Before (L19859-L19860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19859-L19860)

```diff
-           const sP = JP.pY.msP(RP);
-           sP && (sP.serverOpacity = (0, GP.b)("opacity", fP))
+           const ae = Qe.qL.pae(je);
+           ae && (ae.serverOpacity = (0, ne.e)("opacity", Me))
```

#### 2580. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19862` → after: `L19521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19521) · [Before (L19862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19862)

```diff
-         BP = qP.m.subscribe(`otherEntitySettingsClientifiedEId|${RP}|_invincible`, (PP => {
+         de = Ie.i.subscribe(`otherEntitySettingsClientifiedEId|${je}|_invincible`, (ee => {
```

#### 2581. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19867` → after: `L19526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19526) · [Before (L19867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19867)

```diff
-         !PP && nP.xfP(RP, "flashingMeshOverlay") && nP.cV(RP, "flashingMeshOverlay"), PP && !nP.xfP(RP, "flashingMeshOverlay") && nP.oV(RP, "flashingMeshOverlay")
+         !ee && ve.aMe(je, "flashingMeshOverlay") && ve.cV(je, "flashingMeshOverlay"), ee && !ve.aMe(je, "flashingMeshOverlay") && ve.KV(je, "flashingMeshOverlay")
```

#### 2582. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19869-L19870` → after: `L19528-L19529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19528-L19529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19528-L19529) · [Before (L19869-L19870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19869-L19870)

```diff
-       QP(null === (pP = JP.bp[JP.gM][RP]) || void 0 === pP ? void 0 : pP._invincible);
-       const CP = qP.m.subscribe(`otherEntitySettingsClientifiedEId|${RP}|zIndex`, (PP => {
+       ke(null === (Ne = Qe.DN[Qe.TE][je]) || void 0 === Ne ? void 0 : Ne._invincible);
+       const Oe = Ie.i.subscribe(`otherEntitySettingsClientifiedEId|${je}|zIndex`, (ee => {
```

#### 2583. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19873-L19874` → after: `L19532-L19533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19532-L19533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19532-L19533) · [Before (L19873-L19874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19873-L19874)

```diff
-       TP.setRenderingGroupId(hP, null !== (xP = null === (LP = JP.bp[JP.gM][RP]) || void 0 === LP ? void 0 : LP.zIndex) && void 0 !== xP ? xP : 0);
-       const UP = qP.m.subscribe(`otherEntitySettingsClientifiedEId|${RP}|overlayColour`, (PP => {
+       he.setRenderingGroupId(Ge, null !== (Pe = null === (me = Qe.DN[Qe.TE][je]) || void 0 === me ? void 0 : me.zIndex) && void 0 !== Pe ? Pe : 0);
+       const xe = Ie.i.subscribe(`otherEntitySettingsClientifiedEId|${je}|overlayColour`, (ee => {
```

#### 2584. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19881-L19882` → after: `L19540-L19541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19540-L19541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19540-L19541) · [Before (L19881-L19882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19881-L19882)

```diff
-           const JP = (0, OP._)(PP);
-           fP = new AP.c(JP[0] / 255, JP[1] / 255, JP[2] / 255, .5)
+           const Qe = (0, Le.W)(ee);
+           Me = new le.e(Qe[0] / 255, Qe[1] / 255, Qe[2] / 255, .5)
```

#### 2585. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19884` → after: `L19543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19543) · [Before (L19884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19884)

```diff
-         JP.pY.xsP(RP).overlayColourOverride = fP
+         Qe.qL.nae(je).overlayColourOverride = Me
```

#### 2586. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19886-L19888` → after: `L19545-L19547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19545-L19547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19545-L19547) · [Before (L19886-L19888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19886-L19888)

```diff
-       tP(null !== (HP = null === (ZP = JP.bp[JP.gM][RP]) || void 0 === ZP ? void 0 : ZP.overlayColour) && void 0 !== HP ? HP : null);
-       const VP = qP.m.subscribe(`entityScale|${RP}`, (AP => {
-         OJ[(0, SP.b)(RP)] = AP, EP(JP, RP, PP, AP)
+       Ee(null !== (pe = null === (ce = Qe.DN[Qe.TE][je]) || void 0 === ce ? void 0 : ce.overlayColour) && void 0 !== pe ? pe : null);
+       const ue = Ie.i.subscribe(`entityScale|${je}`, (le => {
+         LQ[(0, Re.c)(je)] = le, Ze(Qe, je, ee, le)
```

#### 2587. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19893-L19894` → after: `L19552-L19553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19552-L19553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19552-L19553) · [Before (L19893-L19894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19893-L19894)

```diff
-         const sP = (0, wJ.b)(RP),
-           GP = PP.pY.getState((0, SP.b)(JP), sP.meshMetadata.type);
+         const ae = (0, rQ.e)(je),
+           ne = ee.qL.getState((0, Re.c)(Qe), ae.meshMetadata.type);
```

#### 2588. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19897` → after: `L19556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19556) · [Before (L19897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19897)

```diff
-           WU: lP
+           uE: Ye
```

#### 2589. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19902` → after: `L19561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19561) · [Before (L19902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19902)

```diff
-         } = (0, mP.d)(AP, RP), IP = PP.og.aU, gP = (0, SP.b)(JP);
+         } = (0, ze.g)(le, je), oe = ee.CK.XE, Ke = (0, Re.c)(Qe);
```

#### 2590. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19905` → after: `L19564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19564) · [Before (L19905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19905)

```diff
-           const PP = IP.hSP(lP, 0).scale;
+           const ee = oe.wRe(Ye, 0).scale;
```

#### 2591. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19908-L19910` → after: `L19567-L19569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19567-L19569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19567-L19569) · [Before (L19908-L19910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19908-L19910)

```diff
-         const vP = AP * (null !== (fP = sP.modelScale) && void 0 !== fP ? fP : 1);
-         PP.pY.getState(gP, "animator").setNodeOwnScale(0, jP[0] * vP, jP[1] * vP, jP[2] * vP);
-         const yP = PP.pY.getState(gP, PP.pY.names.kg);
+         const Ae = le * (null !== (Me = ae.modelScale) && void 0 !== Me ? Me : 1);
+         ee.qL.getState(Ke, "animator").setNodeOwnScale(0, ie[0] * Ae, ie[1] * Ae, ie[2] * Ae);
+         const we = ee.qL.getState(Ke, ee.qL.names.sK);
```

#### 2592. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19913-L19914` → after: `L19572-L19573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19572-L19573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19572-L19573) · [Before (L19913-L19914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19913-L19914)

```diff
-       const uP = qP.m.subscribe(`lifeformDisposed|${RP}`, (() => {
-         qP.m.unsubscribe(KP), qP.m.unsubscribe(BP), qP.m.unsubscribe(CP), qP.m.unsubscribe(UP), qP.m.unsubscribe(VP), qP.m.unsubscribe(uP), RP !== JP.gM && delete mJ[RP]
+       const De = Ie.i.subscribe(`lifeformDisposed|${je}`, (() => {
+         Ie.i.unsubscribe(be), Ie.i.unsubscribe(de), Ie.i.unsubscribe(Oe), Ie.i.unsubscribe(xe), Ie.i.unsubscribe(ue), Ie.i.unsubscribe(De), je !== Qe.TE && delete zQ[je]
```

#### 2593. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19916` → after: `L19575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19575) · [Before (L19916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19916)

```diff
-       qP.m.lg(`lifeformSetupFinished|${RP}`)
+       Ie.i.iK(`lifeformSetupFinished|${je}`)
```

#### 2594. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19922-L19924` → after: `L19581-L19583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19581-L19583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19581-L19583) · [Before (L19922-L19924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19922-L19924)

```diff
-         aA: RP,
-         YA: AP,
-         iA: fP
+         Tl: je,
+         Ul: le,
+         ql: Me
```

#### 2595. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19926-L19928` → after: `L19585-L19587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19585-L19587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19585-L19587) · [Before (L19926-L19928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19926-L19928)

```diff
-       const sP = (0, SP.b)(RP);
-       lP.d[RP] = {
-         ...lP.d[RP],
+       const ae = (0, Re.c)(je);
+       Ye.c[je] = {
+         ...Ye.c[je],
```

#### 2596. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19930-L19931` → after: `L19589-L19590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19589-L19590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19589-L19590) · [Before (L19930-L19931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19930-L19931)

```diff
-       }, lP.d[sP] = {
-         ...lP.d[sP],
+       }, Ye.c[ae] = {
+         ...Ye.c[ae],
```

#### 2597. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19934` → after: `L19593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19593) · [Before (L19934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19934)

```diff
-       const GP = (0, MP.h)().pY.isP(sP);
+       const ne = (0, Xe.i)().qL.Pae(ae);
```

#### 2598. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19936-L19938` → after: `L19595-L19597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19595-L19597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19595-L19597) · [Before (L19936-L19938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19936-L19938)

```diff
-       const wP = null !== (JP = GP.WU) && void 0 !== JP ? JP : null;
-       null !== wP && ZJ ? ZJ.Player.meshApi.updatePlayerCosmetic(sP, GP.WU, AP, fP) : console.error(`Error: ${sP} not ready for updateIngamePlayerCustomisation, ${null!==wP} ${!!ZJ}`)
-     }(0, sP.onGameReset)(lP.e);
+       const re = null !== (Qe = ne.uE) && void 0 !== Qe ? Qe : null;
+       null !== re && cQ ? cQ.Player.meshApi.updatePlayerCosmetic(ae, ne.uE, le, Me) : console.error(`Error: ${ae} not ready for updateIngamePlayerCustomisation, ${null!==re} ${!!cQ}`)
+     }(0, ae.onGameReset)(Ye.f);
```

#### 2599. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19944` → after: `L19603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19603) · [Before (L19944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19944)

```diff
-       return null !== (JP = mJ[(0, SP.b)(PP)]) && void 0 !== JP ? JP : {}
+       return null !== (Qe = zQ[(0, Re.c)(ee)]) && void 0 !== Qe ? Qe : {}
```

#### 2600. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19949` → after: `L19608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19608) · [Before (L19949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19949)

```diff
-       return null !== (JP = OJ[(0, SP.b)(PP)]) && void 0 !== JP ? JP : 1
+       return null !== (Qe = LQ[(0, Re.c)(ee)]) && void 0 !== Qe ? Qe : 1
```

#### 2601. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19954` → after: `L19613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19613) · [Before (L19954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19954)

```diff
-       return null !== (JP = null === (RP = mJ[(0, SP.b)(PP)]) || void 0 === RP || null === (AP = RP.Helmet) || void 0 === AP ? void 0 : AP.itemName) && void 0 !== JP ? JP : null
+       return null !== (Qe = null === (je = zQ[(0, Re.c)(ee)]) || void 0 === je || null === (le = je.Helmet) || void 0 === le ? void 0 : le.itemName) && void 0 !== Qe ? Qe : null
```

#### 2602. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19960-L19961` → after: `L19619-L19620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19619-L19620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19619-L19620) · [Before (L19960-L19961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19960-L19961)

```diff
-       const sP = (0, MP.h)(),
-         GP = (0, SP.b)(PP);
+       const ae = (0, Xe.i)(),
+         ne = (0, Re.c)(ee);
```

#### 2603. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19969-L19971` → after: `L19628-L19630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19628-L19630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19628-L19630) · [Before (L19969-L19971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19969-L19971)

```diff
-       const lP = sP.pY.isP(GP);
-       if (null === (null !== (fP = null === lP || void 0 === lP ? void 0 : lP.WU) && void 0 !== fP ? fP : null) || !ZJ) return;
-       const wP = (0, MP.d)().getLifeformType(GP),
+       const Ye = ae.qL.Pae(ne);
+       if (null === (null !== (Me = null === Ye || void 0 === Ye ? void 0 : Ye.uE) && void 0 !== Me ? Me : null) || !cQ) return;
+       const re = (0, Xe.e)().getLifeformType(ne),
```

#### 2604. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19973-L19974` → after: `L19632-L19633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19632-L19633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19632-L19633) · [Before (L19973-L19974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19973-L19974)

```diff
-       if (!(IP instanceof EP.e)) return;
-       const gP = RP ? XP.i[RP] : void 0;
+       if (!(oe instanceof Ze.c)) return;
+       const Ke = je ? Ue.o[je] : void 0;
```

#### 2605. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19978-L19979` → after: `L19637-L19638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19637-L19638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19637-L19638) · [Before (L19978-L19979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19978-L19979)

```diff
-         const PP = RP ? (0, XP.h)(RP) : null,
-           fP = RP ? (0, oP.f)(RP) : null;
+         const ee = je ? (0, Ue.m)(je) : null,
+           Me = je ? (0, qe.h)(je) : null;
```

#### 2606. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19985` → after: `L19644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19644) · [Before (L19985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19985)

```diff
-       return "Player" === PP || "Player" === (0, wJ.b)(PP).meshMetadata.lifeformTypeForModelOverride
+       return "Player" === ee || "Player" === (0, rQ.e)(ee).meshMetadata.lifeformTypeForModelOverride
```

#### 2607. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19988-L19990` → after: `L19647-L19649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19647-L19649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19647-L19649) · [Before (L19988-L19990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19988-L19990)

```diff
-         gM: PP
-       } = (0, MP.h)();
-       for (const JP of vP.c) cJ(PP, JP, null, null);
+         TE: ee
+       } = (0, Xe.i)();
+       for (const Qe of Ae.d) WQ(ee, Qe, null, null);
```

#### 2608. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19994` → after: `L19653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19653) · [Before (L19994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19994)

```diff
-   42064: (PP, JP, RP) => {
+   41994: (ee, Qe, je) => {
```

#### 2609. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19996` → after: `L19655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19655) · [Before (L19996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19996)

```diff
-       e: () => wP
+       c: () => re
```

#### 2610. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L19998-L20002` → after: `L19657-L19661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19657-L19661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19657-L19661) · [Before (L19998-L20002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L19998-L20002)

```diff
-     var AP = RP(41084),
-       fP = RP(3016),
-       sP = RP(41394),
-       SP = RP(40965),
-       GP = RP(42070);
+     var le = je(41040),
+       Me = je(2981),
+       ae = je(41344),
+       Re = je(40907),
+       ne = je(41996);
```

#### 2611. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20016` → after: `L19675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19675) · [Before (L20016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20016)

```diff
-           if (void 0 !== RP[lP.name]) lP.VV("aAtlasIdx1", 1), lP.VV("aArmourTint", 4), lP.VV("aEnchantmentColour", 3), lP.VV("aEnchantmentSpeed", 1), lP.sE.aAtlasIdx1 = 0, lP.sE.aArmourTint = new AP.c(1, 1, 1, 0), lP.sE.aEnchantmentColour = new AP.Color3(0, 0, 0), lP.sE.aEnchantm … [truncated]
+           if (void 0 !== je[Ye.name]) Ye.VV("aAtlasIdx1", 1), Ye.VV("aArmourTint", 4), Ye.VV("aEnchantmentColour", 3), Ye.VV("aEnchantmentSpeed", 1), Ye.eZ.aAtlasIdx1 = 0, Ye.eZ.aArmourTint = new le.e(1, 1, 1, 0), Ye.eZ.aEnchantmentColour = new le.Color3(0, 0, 0), Ye.eZ.aEnchantm … [truncated]
```

#### 2612. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20018-L20020` → after: `L19677-L19679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19677-L19679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19677-L19679) · [Before (L20018-L20020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20018-L20020)

```diff
-             const PP = (0, GP.l)(fP.length);
-             for (let JP = 1; JP <= PP; JP++) lP.VV((0, GP.i)(JP), 4);
-             for (let JP = 1; JP <= PP; JP++) lP.sE[(0, GP.i)(JP)] = SP.Vector4.FromArray(fP, 4 * (JP - 1))
+             const ee = (0, ne.g)(Me.length);
+             for (let Qe = 1; Qe <= ee; Qe++) Ye.VV((0, ne.e)(Qe), 4);
+             for (let Qe = 1; Qe <= ee; Qe++) Ye.eZ[(0, ne.e)(Qe)] = Re.Vector4.FromArray(Me, 4 * (Qe - 1))
```

#### 2613. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20022` → after: `L19681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19681) · [Before (L20022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20022)

```diff
-           lP.VV("aOpacity", 1), lP.sE.aOpacity = 1, lP.VV("aLightLevels", 4), lP.sE.aLightLevels = (0, sP.m)()
+           Ye.VV("aOpacity", 1), Ye.eZ.aOpacity = 1, Ye.VV("aLightLevels", 4), Ye.eZ.aLightLevels = (0, ae.m)()
```

#### 2614. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20026` → after: `L19685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19685) · [Before (L20026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20026)

```diff
-         const RP = (0, fP.h)().og.aU;
+         const je = (0, Me.i)().CK.XE;
```

#### 2615. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20031` → after: `L19690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19690) · [Before (L20031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20031)

```diff
-         (0, fP.h)().og.aU.setGroupEnabled(PP, JP, RP)
+         (0, Me.i)().CK.XE.setGroupEnabled(ee, Qe, je)
```

#### 2616. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20034-L20035` → after: `L19693-L19694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19693-L19694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19693-L19694) · [Before (L20034-L20035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20034-L20035)

```diff
-         const RP = (0, fP.h)().og.aU;
-         RP.set(PP, "aOpacity", JP), RP.TE(PP, "aOpacity", JP)
+         const je = (0, Me.i)().CK.XE;
+         je.set(ee, "aOpacity", Qe), je.sZ(ee, "aOpacity", Qe)
```

#### 2617. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20038-L20039` → after: `L19697-L19698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19697-L19698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19697-L19698) · [Before (L20038-L20039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20038-L20039)

```diff
-         const RP = (0, fP.h)().og.aU;
-         RP.set(PP, "aLightLevels", JP), RP.TE(PP, "aLightLevels", JP)
+         const je = (0, Me.i)().CK.XE;
+         je.set(ee, "aLightLevels", Qe), je.sZ(ee, "aLightLevels", Qe)
```

#### 2618. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20042` → after: `L19701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19701) · [Before (L20042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20042)

```diff
-         const RP = (0, fP.h)().og.aU;
+         const je = (0, Me.i)().CK.XE;
```

#### 2619. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20048-L20049` → after: `L19707-L19708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19707-L19708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19707-L19708) · [Before (L20048-L20049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20048-L20049)

```diff
-           } = (0, GP.j)(Number(AP));
-           this.playerAtlasVec4s[PP][fP - 1][sP] = JP[AP], RP.setGroup(PP, "notArmour", `aAtlasIdx${fP}`, this.playerAtlasVec4s[PP][fP - 1])
+           } = (0, ne.f)(Number(le));
+           this.playerAtlasVec4s[ee][Me - 1][ae] = Qe[le], je.setGroup(ee, "notArmour", `aAtlasIdx${Me}`, this.playerAtlasVec4s[ee][Me - 1])
```

#### 2620. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20054` → after: `L19713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19713) · [Before (L20054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20054)

```diff
-   42059: (PP, JP, RP) => {
+   41991: (ee, Qe, je) => {
```

#### 2621. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20056` → after: `L19715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19715) · [Before (L20056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20056)

```diff
-       e: () => LP
+       c: () => me
```

#### 2622. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20058` → after: `L19717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19717) · [Before (L20058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20058)

```diff
-     var AP = RP(467),
+     var le = je(458),
```

#### 2623. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20060-L20071` → after: `L19719-L19730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19719-L19730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19719-L19730) · [Before (L20060-L20071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20060-L20071)

```diff
-       sP = RP(5357),
-       SP = RP(41791),
-       GP = RP(2951),
-       lP = RP(42064),
-       wP = RP(3016),
-       IP = RP(457),
-       gP = RP(42078),
-       jP = RP(4154),
-       vP = RP(40957),
-       yP = RP(41506),
-       zP = RP(41789),
-       pP = RP(42072);
+       ae = je(5345),
+       Re = je(41745),
+       ne = je(2913),
+       Ye = je(41994),
+       re = je(2981),
+       oe = je(450),
+       Ke = je(42005),
+       ie = je(4140),
+       Ae = je(40895),
+       we = je(41449),
+       fe = je(41736),
+       Ne = je(41998);
```

#### 2624. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20073` → after: `L19732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19732) · [Before (L20073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20073)

```diff
-     class LP extends lP.e {
+     class me extends Ye.c {
```

#### 2625. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20081` → after: `L19740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19740) · [Before (L20081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20081)

```diff
-           const JP = null === PP || fP ? null : (0, wP.h)().pY.isP(PP);
+           const Qe = null === ee || Me ? null : (0, re.i)().qL.Pae(ee);
```

#### 2626. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20083` → after: `L19742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19742) · [Before (L20083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20083)

```diff
-           if (JP) JP.walk = (0, pP.b)(null !== (sP = AP) && void 0 !== sP ? sP : (0, jP.b)("walk"));
+           if (Qe) Qe.walk = (0, Ne.d)(null !== (ae = le) && void 0 !== ae ? ae : (0, ie.d)("walk"));
```

#### 2627. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20086-L20089` → after: `L19745-L19748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19745-L19748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19745-L19748) · [Before (L20086-L20089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20086-L20089)

```diff
-         AP ??= (0, jP.b)(RP);
-         const SP = (0, GP.j)(RP, AP);
-         if (!SP) return void console.error(`Error: ${AP} not a valid cosmetic of type ${RP}`);
-         const lP = (0, wP.h)();
+         le ??= (0, ie.d)(je);
+         const Re = (0, ne.m)(je, le);
+         if (!Re) return void console.error(`Error: ${le} not a valid cosmetic of type ${je}`);
+         const Ye = (0, re.i)();
```

#### 2628. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20091` → after: `L19750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19750) · [Before (L20091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20091)

```diff
-         const zP = gP.b.indexOf(RP);
+         const fe = Ke.c.indexOf(je);
```

#### 2629. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20094` → after: `L19753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19753) · [Before (L20094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20094)

```diff
-           const PP = null !== (xP = SP.atlasIdx) && void 0 !== xP ? xP : (0, GP.j)(RP, `${RP}_none`).atlasIdx;
+           const ee = null !== (Pe = Re.atlasIdx) && void 0 !== Pe ? Pe : (0, ne.m)(je, `${je}_none`).atlasIdx;
```

#### 2630. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20101` → after: `L19760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19760) · [Before (L20101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20101)

```diff
-             pY: JP
+             qL: Qe
```

#### 2631. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20114-L20116` → after: `L19773-L19775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19773-L19775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19773-L19775) · [Before (L20114-L20116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20114-L20116)

```diff
-         const lP = (0, wP.h)(),
-           gP = lP.pY.isP(PP);
-         if (!gP) return void console.error(`Error: ${PP} not ready for updatePlayerArmour, ${gP}`);
+         const Ye = (0, re.i)(),
+           Ke = Ye.qL.Pae(ee);
+         if (!Ke) return void console.error(`Error: ${ee} not ready for updatePlayerArmour, ${Ke}`);
```

#### 2632. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20118` → after: `L19777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19777) · [Before (L20118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20118)

```diff
-           vP = lP.og.aU,
+           Ae = Ye.CK.XE,
```

#### 2633. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20120` → after: `L19779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19779) · [Before (L20120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20120)

```diff
-             WU: yP
+             uE: we
```

#### 2634. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20126-L20127` → after: `L19785-L19786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19785-L19786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19785-L19786) · [Before (L20126-L20127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20126-L20127)

```diff
-             vP.setNode(yP, PP, "aAtlasIdx1", sP.f[RP]);
-             const JP = (0, zP.d)(fP);
+             Ae.setNode(we, ee, "aAtlasIdx1", ae.h[je]);
+             const Qe = (0, fe.e)(Me);
```

#### 2635. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20129` → after: `L19788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19788) · [Before (L20129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20129)

```diff
-             const GP = null !== (pP = SP.m[fP]) && void 0 !== pP ? pP : SP.m.None;
+             const ne = null !== (Ne = Re.o[Me]) && void 0 !== Ne ? Ne : Re.o.None;
```

#### 2636. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20131` → after: `L19790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19790) · [Before (L20131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20131)

```diff
-             const lP = null !== (xP = IP.vb[fP]) && void 0 !== xP ? xP : IP.vb.None;
+             const Ye = null !== (Pe = oe.tb[Me]) && void 0 !== Pe ? Pe : oe.tb.None;
```

#### 2637. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20138` → after: `L19797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19797) · [Before (L20138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20138)

```diff
-         const RP = (0, wP.h)(),
+         const je = (0, re.i)(),
```

#### 2638. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20140` → after: `L19799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19799) · [Before (L20140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20140)

```diff
-             pY: AP
+             qL: le
```

#### 2639. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20142-L20144` → after: `L19801-L19803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19801-L19803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19801-L19803) · [Before (L20142-L20144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20142-L20144)

```diff
-           sP = PP === RP.gM ? AP.FPP(PP).sJP : AP.YH(PP),
-           SP = PP === RP.gM ? fP().ZERO : RP.tj,
-           GP = RP.og.aU;
+           ae = ee === je.TE ? le.Iee(ee).oQe : le.nG(ee),
+           Re = ee === je.TE ? Me().ZERO : je.oA,
+           ne = je.CK.XE;
```

#### 2640. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20149` → after: `L19808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19808) · [Before (L20149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20149)

```diff
-           sP = PP.hSP(JP, 0);
+           ae = ee.wRe(Qe, 0);
```

#### 2641. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20177` → after: `L19836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19836) · [Before (L20177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20177)

```diff
-   42087: (PP, JP, RP) => {
+   42020: (ee, Qe, je) => {
```

#### 2642. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20179` → after: `L19838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19838) · [Before (L20179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20179)

```diff
-       b: () => SJ
+       e: () => MQ
```

#### 2643. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20181-L20188` → after: `L19840-L19847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19840-L19847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19840-L19847) · [Before (L20181-L20188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20181-L20188)

```diff
-     var AP = RP(42393),
-       fP = RP(42399),
-       sP = RP(40022),
-       SP = RP(42042),
-       GP = RP(42089),
-       lP = RP(23),
-       wP = RP(41059),
-       IP = RP(41503);
+     var le = je(42342),
+       Me = je(42347),
+       ae = je(39995),
+       Re = je(41962),
+       ne = je(42022),
+       Ye = je(28),
+       re = je(41004),
+       oe = je(41441);
```

#### 2644. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20191` → after: `L19850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19850) · [Before (L20191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20191)

```diff
-         this.bloxd = PP, this.eId = JP, this.lifeformType = void 0, this.mj = void 0, this.canAttackSub = void 0, this.interactableSub = void 0, this.multilineTextBoxSub = void 0, this.lifeformType = RP, this.mj = PP.mj
+         this.bloxd = ee, this.eId = Qe, this.lifeformType = void 0, this.xi = void 0, this.canAttackSub = void 0, this.interactableSub = void 0, this.multilineTextBoxSub = void 0, this.lifeformType = je, this.xi = ee.xi
```

#### 2645. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20195` → after: `L19854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19854) · [Before (L20195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20195)

```diff
-         !this.bloxd.getEntityName(this.eId) && JP.defaultName && this.bloxd.setEntityName(this.eId, JP.defaultName), this.mj.pY.add([PP.x, PP.y, PP.z], JP.physicsBodyDimensions.width, JP.physicsBodyDimensions.height, null, null, !1, !0, this.eId), this.mj.pY.oV(this.eId, this.mj. … [truncated]
+         !this.bloxd.getEntityName(this.eId) && Qe.defaultName && this.bloxd.setEntityName(this.eId, Qe.defaultName), this.xi.qL.add([ee.x, ee.y, ee.z], Qe.physicsBodyDimensions.width, Qe.physicsBodyDimensions.height, null, null, !1, !0, this.eId), this.xi.qL.KV(this.eId, this.xi. … [truncated]
```

#### 2646. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20198-L20201` → after: `L19857-L19860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19857-L19860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19857-L19860) · [Before (L20198-L20201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20198-L20201)

```diff
-           const RP = this.mj.og.aU,
-             AP = null !== (PP = null === (JP = this.mj.pY.tfP(this.eId)) || void 0 === JP ? void 0 : JP.WU) && void 0 !== PP ? PP : null,
-             fP = (0, IP.i)(this.eId);
-           null === AP && console.error(`Error: ${this.eId} not ready for pickability change to ${fP}`), RP.setPickable(AP, fP)
+           const je = this.xi.CK.XE,
+             le = null !== (ee = null === (Qe = this.xi.qL.WMe(this.eId)) || void 0 === Qe ? void 0 : Qe.uE) && void 0 !== ee ? ee : null,
+             Me = (0, oe.h)(this.eId);
+           null === le && console.error(`Error: ${this.eId} not ready for pickability change to ${Me}`), je.setPickable(le, Me)
```

#### 2647. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20203` → after: `L19862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19862) · [Before (L20203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20203)

```diff
-         this.canAttackSub = lP.m.subscribe(`otherEntitySettings|${this.eId}|canAttack`, RP), this.interactableSub = lP.m.subscribe(`otherEntitySettings|${this.eId}|interactable`, RP), this.multilineTextBoxSub = (0, wP.r)(this.mj, this.eId), (0, SP.q)(this.lifeformType, this.mj, t … [truncated]
+         this.canAttackSub = Ye.i.subscribe(`otherEntitySettings|${this.eId}|canAttack`, je), this.interactableSub = Ye.i.subscribe(`otherEntitySettings|${this.eId}|interactable`, je), this.multilineTextBoxSub = (0, re.o)(this.xi, this.eId), (0, Re.r)(this.lifeformType, this.xi, t … [truncated]
```

#### 2648. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20206` → after: `L19865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19865) · [Before (L20206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20206)

```diff
-         const RP = this.mj.pY.JsP(this.eId);
+         const je = this.xi.qL.dMe(this.eId);
```

#### 2649. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20210-L20211` → after: `L19869-L19870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19869-L19870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19869-L19870) · [Before (L20210-L20211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20210-L20211)

```diff
-             if ("yRotation" === PP ? RP.heading = JP : void 0 !== RP[PP] && (RP[PP] = JP), "armSwinging" === PP && JP) {
-               const PP = this.mj.pY.isP(this.eId);
+             if ("yRotation" === ee ? je.heading = Qe : void 0 !== je[ee] && (je[ee] = Qe), "armSwinging" === ee && Qe) {
+               const ee = this.xi.qL.Pae(this.eId);
```

#### 2650. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20213` → after: `L19872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19872) · [Before (L20213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20213)

```diff
-             } else if ("xRotation" === PP || "yRotation" === PP || "zRotation" === PP)(0, wP.t)(this.mj, this.eId, PP, JP);
+             } else if ("xRotation" === ee || "yRotation" === ee || "zRotation" === ee)(0, re.s)(this.xi, this.eId, ee, Qe);
```

#### 2651. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20216-L20217` → after: `L19875-L19876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19875-L19876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19875-L19876) · [Before (L20216-L20217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20216-L20217)

```diff
-               const PP = this.mj.pY.TsP(this.eId);
-               PP.networkedHeldItemName = JP, (0, GP.updateHeldItemState)(this.mj, PP)
+               const ee = this.xi.qL.Aae(this.eId);
+               ee.networkedHeldItemName = Qe, (0, ne.updateHeldItemState)(this.xi, ee)
```

#### 2652. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20219-L20220` → after: `L19878-L19879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19878-L19879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19878-L19879) · [Before (L20219-L20220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20219-L20220)

```diff
-               const PP = this.mj.pY.TsP(this.eId);
-               PP.networkedHeldItemEnchantmentTier = JP, (0, GP.updateHeldItemState)(this.mj, PP)
+               const ee = this.xi.qL.Aae(this.eId);
+               ee.networkedHeldItemEnchantmentTier = Qe, (0, ne.updateHeldItemState)(this.xi, ee)
```

#### 2653. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20226` → after: `L19885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19885) · [Before (L20226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20226)

```diff
-         this.mj.pY.deleteEntity(this.eId), lP.m.lg(`lifeformDisposed|${(0,sP.b)(this.eId)}`), "Player" === this.lifeformType && lP.m.lg("playerNamesUpdated"), lP.m.unsubscribe(this.canAttackSub), lP.m.unsubscribe(this.interactableSub), lP.m.unsubscribe(this.multilineTextBoxSub)
+         this.xi.qL.deleteEntity(this.eId), Ye.i.iK(`lifeformDisposed|${(0,ae.c)(this.eId)}`), "Player" === this.lifeformType && Ye.i.iK("playerNamesUpdated"), Ye.i.unsubscribe(this.canAttackSub), Ye.i.unsubscribe(this.interactableSub), Ye.i.unsubscribe(this.multilineTextBoxSub)
```
