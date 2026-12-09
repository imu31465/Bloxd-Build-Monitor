# Changed — Bundle Modifications Report (Part 009 / 133)

- **Updated at**: `2026-12-10T00:50 JST`
- **Part**: `9 / 133` (**400** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 008](part-008.md) · [Part 010 →](part-010.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/100.js` (i61msn.7a9e44af → 8wx45.6e265ffb · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/100.js` (4927 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3)

#### 2210. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17198` → after: `L16748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R16748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L16748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L16748) · [Before (L17198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17198)

```diff
-         RP && !JP._occupied && (JP._turnHeldSeconds = YP), JP._occupied = RP, AP.setInput(SP.m.Occupied, RP ? 1 : 0), mP[OP++] = RP ? sP.j : sP.k
+         ht && !pt._occupied && (pt._turnHeldSeconds = Ct), pt._occupied = ht, Lt.setInput(bt.l.Occupied, ht ? 1 : 0), Xt[st++] = ht ? At.k : At.l
```

#### 2211. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17201-L17203` → after: `L16751-L16753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R16751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L16751-L16753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L16751-L16753) · [Before (L17201-L17203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17201-L17203)

```diff
-         const RP = PP.pY.JsP(lP),
-           fP = null !== (rP = null === RP || void 0 === RP ? void 0 : RP.pose) && void 0 !== rP ? rP : "standing";
-         AP.setInput(SP.m.Crouching, null !== RP && void 0 !== RP && RP.crouching ? 1 : 0), AP.setInput(SP.m.Aiming, (0, zP.c)(PP, lP) ? 1 : 0), "standing" !== fP && (mP[OP++] = fP), null !== RP && void 0 !== RP && RP.crouching && (mP[OP++] = sP.e), null !== JP._aiState && (mP[OP+ … [truncated]
+         const ht = tt.fC.zRt(Gt),
+           Rt = null !== (dt = null === ht || void 0 === ht ? void 0 : ht.pose) && void 0 !== dt ? dt : "standing";
+         Lt.setInput(bt.l.Crouching, null !== ht && void 0 !== ht && ht.crouching ? 1 : 0), Lt.setInput(bt.l.Aiming, (0, ft.c)(tt, Gt) ? 1 : 0), "standing" !== Rt && (Xt[st++] = Rt), null !== ht && void 0 !== ht && ht.crouching && (Xt[st++] = At.d), null !== pt._aiState && (Xt[st+ … [truncated]
```

#### 2212. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17211` → after: `L16761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R16761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L16761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L16761) · [Before (L17211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17211)

```diff
-         return JP._sentHeadingLastFrame = RP, JP._catchingUp = !Number.isNaN(RP) && Math.abs(GP.b.computeShortestRotation(IP, RP)) > aP, void(JP._catchingUp && (JP._turnHeldSeconds = YP))
+         return pt._sentHeadingLastFrame = ht, pt._catchingUp = !Number.isNaN(ht) && Math.abs(Ut.d.computeShortestRotation(kt, ht)) > Mt, void(pt._catchingUp && (pt._turnHeldSeconds = Ct))
```

#### 2213. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17220` → after: `L16770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R16770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L16770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L16770) · [Before (L17220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17220)

```diff
-         !Number.isNaN(sP) && Math.abs(GP.b.computeShortestRotation(sP, fP)) > SP ? JP._catchingUp = !0 : JP._catchingUp && Math.abs(GP.b.computeShortestRotation(RP, fP)) <= aP && (JP._catchingUp = !1);
+         !Number.isNaN(At) && Math.abs(Ut.d.computeShortestRotation(At, Rt)) > bt ? pt._catchingUp = !0 : pt._catchingUp && Math.abs(Ut.d.computeShortestRotation(ht, Rt)) <= Mt && (pt._catchingUp = !1);
```

#### 2214. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17228-L17229` → after: `L16778-L16779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R16778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L16778-L16779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L16778-L16779) · [Before (L17228-L17229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17228-L17229)

```diff
-           PP.setInput(SP.m.GroundSpeed, JP), PP.setInput(SP.m.ForwardSpeed, RP), PP.setInput(SP.m.VerticalSpeed, AP), PP.setInput(SP.m.TurnRate, fP), PP.setInput(SP.m.OnGround, Math.abs(AP) < HP ? 1 : 0)
-         }(AP, XP / RP, NP / RP, jP / RP, kP / RP), JP._snapNext ? (JP._snapNext = !1, AP.markDiscontinuity()) : AP.addTravel(NP < ZP * XP ? -XP : XP)
+           tt.setInput(bt.l.GroundSpeed, pt), tt.setInput(bt.l.ForwardSpeed, ht), tt.setInput(bt.l.VerticalSpeed, Lt), tt.setInput(bt.l.TurnRate, Rt), tt.setInput(bt.l.OnGround, Math.abs(Lt) < ot ? 1 : 0)
+         }(Lt, Wt / ht, Pt / ht, Tt / ht, nt / ht), pt._snapNext ? (pt._snapNext = !1, Lt.markDiscontinuity()) : Lt.addTravel(Pt < It * Wt ? -Wt : Wt)
```

#### 2215. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17233-L17234` → after: `L16783-L16784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R16783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L16783-L16784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L16783-L16784) · [Before (L17233-L17234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17233-L17234)

```diff
-       if (!JP._isVehicle || (0, gP.e)(PP, JP.rV)) return Number.NaN;
-       const RP = PP.pY.getState(JP.rV, "meshRotation");
+       if (!pt._isVehicle || (0, mt.d)(tt, pt.I5)) return Number.NaN;
+       const ht = tt.fC.getState(pt.I5, "meshRotation");
```

#### 2216. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17238` → after: `L16788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R16788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L16788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L16788) · [Before (L17238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17238)

```diff
-   41678: (PP, JP, RP) => {
+   41948: (tt, pt, ht) => {
```

#### 2217. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17252` → after: `L16802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R16802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L16802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L16802) · [Before (L17252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17252)

```diff
-     var AP = RP(467),
+     var Lt = ht(441),
```

#### 2218. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17254-L17260` → after: `L16804-L16810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R16804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L16804-L16810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L16804-L16810) · [Before (L17254-L17260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17254-L17260)

```diff
-       sP = RP(41681),
-       SP = RP(41688),
-       GP = RP(898),
-       lP = RP(41695),
-       wP = RP(41255),
-       IP = RP(40959);
-     const gP = 1e3 / GP.d.serverTicksPerSecond,
+       At = ht(41955),
+       bt = ht(41957),
+       Ut = ht(864),
+       Gt = ht(41964),
+       et = ht(41508),
+       kt = ht(41214);
+     const mt = 1e3 / Ut.e.serverTicksPerSecond,
```

#### 2219. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17290` → after: `L16840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R16840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L16840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L16840) · [Before (L17290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17290)

```diff
-       return AP > RP ? RP / AP : 1
+       return Lt > ht ? ht / Lt : 1
```

#### 2220. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17356` → after: `L16906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R16906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L16906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L16906) · [Before (L17356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17356)

```diff
-         const fP = PP.pY.getState(JP, "smoothToServerPos");
+         const Rt = tt.fC.getState(pt, "smoothToServerPos");
```

#### 2221. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17358` → after: `L16908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R16908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L16908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L16908) · [Before (L17358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17358)

```diff
-         JP = null === (AP = PP.pY.qsP(JP)) || void 0 === AP ? void 0 : AP.Hy
+         pt = null === (Lt = tt.fC.WAt(pt)) || void 0 === Lt ? void 0 : Lt.Cr
```

#### 2222. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17368` → after: `L16918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R16918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L16918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L16918) · [Before (L17368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17368)

```diff
-       return !(null === PP || void 0 === PP || !PP.isEnabled()) && (!("jU" in PP) || PP.isVisible && (null === JP || (0, lP.f)(PP, JP)))
+       return !(null === tt || void 0 === tt || !tt.isEnabled()) && (!("qJ" in tt) || tt.isVisible && (null === pt || (0, Gt.i)(tt, pt)))
```

#### 2223. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17373-L17375` → after: `L16923-L16925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R16923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L16923-L16925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L16923-L16925) · [Before (L17373-L17375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17373-L17375)

```diff
-       const RP = JP.rV;
-       if (PP.pY.qsP(RP)) return;
-       const AP = PP.pY.FPP(RP).sJP,
+       const ht = pt.I5;
+       if (tt.fC.WAt(ht)) return;
+       const Lt = tt.fC.Ett(ht).ipt,
```

#### 2224. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17379` → after: `L16929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R16929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L16929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L16929) · [Before (L17379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17379)

```diff
-       PP.pY.setPosition(RP, aP(JP._skipped, JP._clock.ms, WP)), TP(JP), kP.clear(), qP(PP, RP, AP[0] - fP, AP[1] - sP, AP[2] - SP)
+       tt.fC.setPosition(ht, Mt(pt._skipped, pt._clock.ms, lt)), Bt(pt), nt.clear(), vt(tt, ht, Lt[0] - Rt, Lt[1] - At, Lt[2] - bt)
```

#### 2225. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17383-L17384` → after: `L16933-L16934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R16933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L16933-L16934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L16933-L16934) · [Before (L17383-L17384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17383-L17384)

```diff
-       const AP = PP.pY.getState(JP, "smoothToServerPos");
-       return null !== AP && void 0 !== AP && AP._skipping && !PP.pY.qsP(JP) ? aP(AP._skipped, AP._clock.ms, RP) : (fP().copy(RP, PP.pY.YH(JP)), RP)
+       const Lt = tt.fC.getState(pt, "smoothToServerPos");
+       return null !== Lt && void 0 !== Lt && Lt._skipping && !tt.fC.WAt(pt) ? Mt(Lt._skipped, Lt._clock.ms, ht) : (Rt().copy(ht, tt.fC.EY(pt)), ht)
```

#### 2226. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17388` → after: `L16938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R16938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L16938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L16938) · [Before (L17388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17388)

```diff
-       return PP.pY.xfP(JP, "smoothToServerPos") ? cP(PP, JP, RP) : fP().add(RP, PP.pY.FPP(JP).sJP, PP.tj)
+       return tt.fC.TRt(pt, "smoothToServerPos") ? gt(tt, pt, ht) : Rt().add(ht, tt.fC.Ett(pt).ipt, tt.tO)
```

#### 2227. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17397-L17400` → after: `L16947-L16950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R16947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L16947-L16950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L16947-L16950) · [Before (L17397-L17400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17397-L17400)

```diff
-         pY: GP
-       } = PP, lP = PP.og.aU, IP = GP.FPP(JP).sJP, gP = GP.tfP(JP);
-       if (null !== gP && void 0 !== gP && gP.ISP) {
-         if (gP.ISP.gSP) {
+         fC: Ut
+       } = tt, Gt = tt.Wm.QJ, kt = Ut.Ett(pt).ipt, mt = Ut.NRt(pt);
+       if (null !== mt && void 0 !== mt && mt.Ubt) {
+         if (mt.Ubt.Gbt) {
```

#### 2228. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17404` → after: `L16954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R16954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L16954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L16954) · [Before (L17404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17404)

```diff
-           lP.setPosition(gP.WU, IP[0] + PP[0], IP[1] + PP[1], IP[2] + PP[2])
+           Gt.setPosition(mt.dJ, kt[0] + tt[0], kt[1] + tt[1], kt[2] + tt[2])
```

#### 2229. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17410` → after: `L16960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R16960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L16960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L16960) · [Before (L17410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17410)

```diff
-         (0, wP.t)(PP, PP.position.x + RP, PP.position.y + AP, PP.position.z + fP), PP.LsP()
+         (0, et.n)(tt, tt.position.x + ht, tt.position.y + Lt, tt.position.z + Rt), tt.TAt()
```

#### 2230. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17412` → after: `L16962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R16962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L16962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L16962) · [Before (L17412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17412)

```diff
-       const jP = GP.getState(JP, GP.names.kg);
+       const Tt = Ut.getState(pt, Ut.names.Fm);
```

#### 2231. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17415-L17418` → after: `L16965-L16968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R16965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L16965-L16968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L16965-L16968) · [Before (L17415-L17418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17415-L17418)

```diff
-       vP && (0, wP.t)(vP, vP.position.x + RP, vP.position.y + AP, vP.position.z + fP);
-       for (const wP of GP.YV(GP.names.eT))
-         if (wP.Hy === JP) {
-           const JP = GP.FPP(wP.rV).sJP,
+       Ot && (0, et.n)(Ot, Ot.position.x + ht, Ot.position.y + Lt, Ot.position.z + Rt);
+       for (const et of Ut.o5(Ut.names.eC))
+         if (et.Cr === pt) {
+           const pt = Ut.Ett(et.I5).ipt,
```

#### 2232. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17422` → after: `L16972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R16972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L16972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L16972) · [Before (L17422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17422)

```diff
-           JP[0] += RP, JP[1] += AP, JP[2] += fP, qP(PP, wP.rV, JP[0] - sP, JP[1] - SP, JP[2] - lP)
+           pt[0] += ht, pt[1] += Lt, pt[2] += Rt, vt(tt, et.I5, pt[0] - At, pt[1] - bt, pt[2] - Gt)
```

#### 2233. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17427-L17428` → after: `L16977-L16978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R16977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L16977-L16978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L16977-L16978) · [Before (L17427-L17428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17427-L17428)

```diff
-       const AP = PP.XfP,
-         fP = PP.sJP,
+       const Lt = tt.CRt,
+         Rt = tt.ipt,
```

#### 2234. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17436-L17437` → after: `L16986-L16987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R16986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L16986-L16987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L16986-L16987) · [Before (L17436-L17437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17436-L17437)

```diff
-       const JP = PP.og.aU,
-         RP = PP.pY.PsP(PP.pY.names.kg),
+       const pt = tt.Wm.QJ,
+         ht = tt.fC.cRt(tt.fC.names.Fm),
```

#### 2235. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17442` → after: `L16992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R16992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L16992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L16992) · [Before (L17442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17442)

```diff
-       }, (() => new SP.b(0, 0, 0, 0)));
+       }, (() => new bt.d(0, 0, 0, 0)));
```

#### 2236. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17464-L17465` → after: `L17014-L17015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17014-L17015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17014-L17015) · [Before (L17464-L17465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17464-L17465)

```diff
-         const AP = PP.pY.tfP(RP);
-         return !!AP && (null !== AP.WU ? JP.has(AP.WU) && JP.getActuallyVisible(AP.WU) : oP(AP.mesh, wP))
+         const Lt = tt.fC.NRt(ht);
+         return !!Lt && (null !== Lt.dJ ? pt.has(Lt.dJ) && pt.getActuallyVisible(Lt.dJ) : ut(Lt.mesh, et))
```

#### 2237. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17471` → after: `L17021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17021) · [Before (L17471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17471)

```diff
-           AP.add(JP), JP = null === (RP = PP.pY.qsP(JP)) || void 0 === RP ? void 0 : RP.Hy
+           Lt.add(pt), pt = null === (ht = tt.fC.WAt(pt)) || void 0 === ht ? void 0 : ht.Cr
```

#### 2238. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17479` → after: `L17029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17029) · [Before (L17479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17479)

```diff
-           const RP = PP.og.YM(),
+           const ht = tt.Wm.bJ(),
```

#### 2239. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17482-L17484` → after: `L17032-L17034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17032-L17034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17032-L17034) · [Before (L17482-L17484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17482-L17484)

```diff
-           wP = null, PP.og.ySP() ? wP = null !== (SP = RP.frustumPlanes) && void 0 !== SP ? SP : null : null !== fP && (sP.d.GetPlanesToRef(fP.getTransformationMatrix(), lP), wP = lP), YP(null === (JP = PP.pY.qsP(PP.camera.NPP)) || void 0 === JP ? void 0 : JP.Hy);
-           for (const AP of PP.pY.YV(PP.pY.names.eT)) hP(AP.rV) && YP(AP.Hy);
-           for (const AP of PP.pY.YV("lineToEntity")) oP(AP._line, wP) && (YP(AP.rV), YP(AP._targetEId))
+           et = null, tt.Wm.Tbt() ? et = null !== (bt = ht.frustumPlanes) && void 0 !== bt ? bt : null : null !== Rt && (At.c.GetPlanesToRef(Rt.getTransformationMatrix(), Gt), et = Gt), Ct(null === (pt = tt.fC.WAt(tt.camera.ctt)) || void 0 === pt ? void 0 : pt.Cr);
+           for (const Lt of tt.fC.o5(tt.fC.names.eC)) Dt(Lt.I5) && Ct(Lt.Cr);
+           for (const Lt of tt.fC.o5("lineToEntity")) ut(Lt._line, et) && (Ct(Lt.I5), Ct(Lt._targetEId))
```

#### 2240. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17501` → after: `L17051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17051) · [Before (L17501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17501)

```diff
-         RY: function(PP, JP) {
+         rC: function(tt, pt) {
```

#### 2241. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17504` → after: `L17054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17054) · [Before (L17504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17504)

```diff
-         WK: function(PP, JP) {
+         tV: function(tt, pt) {
```

#### 2242. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17507` → after: `L17057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17057) · [Before (L17507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17507)

```diff
-         ZY: function(JP, RP) {
+         YC: function(pt, ht) {
```

#### 2243. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17510` → after: `L17060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17060) · [Before (L17510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17510)

```diff
-             sP = PP.tj;
+             At = tt.tO;
```

#### 2244. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17519` → after: `L17069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17069) · [Before (L17519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17519)

```diff
-               AP._awakeIndex >= 0 || eP(PP.pY.FPP(AP.rV), AP.serverPosition, RP) || TP(AP)
+               Lt._awakeIndex >= 0 || Zt(tt.fC.Ett(Lt.I5), Lt.serverPosition, ht) || Bt(Lt)
```

#### 2245. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17526` → after: `L17076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17076) · [Before (L17526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17526)

```diff
-               gP = PP.pY.FPP(RP.rV);
+               mt = tt.fC.Ett(ht.I5);
```

#### 2246. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17532-L17534` → after: `L17082-L17084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17082-L17084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17082-L17084) · [Before (L17532-L17534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17532-L17534)

```diff
-             const vP = PP.pY.tfP(RP.rV);
-             if (!vP || !(null !== (SP = null === (lP = vP.ISP) || void 0 === lP ? void 0 : lP.gSP) && void 0 !== SP ? SP : null === (wP = vP.mesh) || void 0 === wP ? void 0 : wP.isEnabled())) {
-               RP._skipping = !1, PP.pY.setPosition(RP.rV, IP);
+             const Ot = tt.fC.NRt(ht.I5);
+             if (!Ot || !(null !== (bt = null === (Gt = Ot.Ubt) || void 0 === Gt ? void 0 : Gt.Gbt) && void 0 !== bt ? bt : null === (et = Ot.mesh) || void 0 === et ? void 0 : et.isEnabled())) {
+               ht._skipping = !1, tt.fC.setPosition(ht.I5, kt);
```

#### 2247. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17537-L17538` → after: `L17087-L17088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17087-L17088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17087-L17088) · [Before (L17537-L17538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17537-L17538)

```diff
-             if (null !== vP.WU && WP(RP.rV, vP.WU)) {
-               iP(RP, gP.position, AP, JP), PP.pY.setPosition(RP.rV, IP);
+             if (null !== Ot.dJ && lt(ht.I5, Ot.dJ)) {
+               jt(ht, mt.position, Lt, pt), tt.fC.setPosition(ht.I5, kt);
```

#### 2248. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17544` → after: `L17094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17094) · [Before (L17544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17544)

```diff
-             (pP > 100 || pP < zP) && fP().copy(yP, IP), PP.pY.setPosition(RP.rV, yP)
+             (Kt > 100 || Kt < ft) && Rt().copy(rt, kt), tt.fC.setPosition(ht.I5, rt)
```

#### 2249. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17550` → after: `L17100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17100) · [Before (L17550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17550)

```diff
-   41675: (PP, JP, RP) => {
+   41940: (tt, pt, ht) => {
```

#### 2250. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17557-L17560` → after: `L17107-L17110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17107-L17110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17107-L17110) · [Before (L17557-L17560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17557-L17560)

```diff
-     var AP = RP(2356),
-       fP = RP(40959);
-     var sP = RP(41678),
-       SP = RP(41699);
+     var Lt = ht(2345),
+       Rt = ht(41214);
+     var At = ht(41948),
+       bt = ht(41971);
```

#### 2251. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17568-L17569` → after: `L17118-L17119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17118-L17119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17118-L17119) · [Before (L17568-L17569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17568-L17569)

```diff
-           WU: null,
-           ISP: null,
+           dJ: null,
+           Ubt: null,
```

#### 2252. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17580` → after: `L17130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17130) · [Before (L17580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17580)

```diff
-         RY: function(PP, JP) {
+         rC: function(tt, pt) {
```

#### 2253. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17583-L17584` → after: `L17133-L17134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17133-L17134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17133-L17134) · [Before (L17583-L17584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17583-L17584)

```diff
-         ZY: function(JP, RP) {
-           for (const AP of RP) PP.pY.xfP(AP.rV, "humanoidMesh") || lP(PP, AP, JP), AP.ISP.gSP && ((0, fP.pausesOutOfView)(PP, AP.rV, AP.WU) ? AP._pausedDt += JP : vP(PP, AP, JP))
+         YC: function(pt, ht) {
+           for (const Lt of ht) tt.fC.TRt(Lt.I5, "humanoidMesh") || Gt(tt, Lt, pt), Lt.Ubt.Gbt && ((0, Rt.pausesOutOfView)(tt, Lt.I5, Lt.dJ) ? Lt._pausedDt += pt : Ot(tt, Lt, pt))
```

#### 2254. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17590` → after: `L17140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17140) · [Before (L17590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17590)

```diff
-       const [AP, fP, SP] = (0, sP.getDrawnPosition)(PP, JP.rV, wP), GP = JP._drawnPosition;
+       const [Lt, Rt, bt] = (0, At.getDrawnPosition)(tt, pt.I5, et), Ut = pt._drawnPosition;
```

#### 2255. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17602` → after: `L17152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17152) · [Before (L17602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17602)

```diff
-       const RP = PP.pY.getState(JP, "updateWalkingState");
+       const ht = tt.fC.getState(pt, "updateWalkingState");
```

#### 2256. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17610-L17611` → after: `L17160-L17161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17160-L17161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17160-L17161) · [Before (L17610-L17611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17610-L17611)

```diff
-           const fP = JP.rV,
-             sP = PP.pY.getState(fP, "humanoidMesh");
+           const Rt = pt.I5,
+             At = tt.fC.getState(Rt, "humanoidMesh");
```

#### 2257. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17614` → after: `L17164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17164) · [Before (L17614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17614)

```diff
-             const JP = PP.pY.JsP(fP);
+             const pt = tt.fC.zRt(Rt);
```

#### 2258. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17617-L17619` → after: `L17167-L17169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17167-L17169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17167-L17169) · [Before (L17617-L17619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17617-L17619)

```diff
-               const sP = null === (RP = PP.pY.qsP(JP)) || void 0 === RP ? void 0 : RP.Hy;
-               return null === (AP = null !== (fP = sP ? PP.pY.JsP(sP) : null) && void 0 !== fP ? fP : PP.pY.JsP(JP)) || void 0 === AP ? void 0 : AP.speed
-             }(PP, fP)) && void 0 !== SP ? SP : JP.speed, void(gP = null !== (GP = sP.maxWalkingAngleOverride) && void 0 !== GP ? GP : JP.crouching ? .5 : null)
+               const At = null === (ht = tt.fC.WAt(pt)) || void 0 === ht ? void 0 : ht.Cr;
+               return null === (Lt = null !== (Rt = At ? tt.fC.zRt(At) : null) && void 0 !== Rt ? Rt : tt.fC.zRt(pt)) || void 0 === Lt ? void 0 : Lt.speed
+             }(tt, Rt)) && void 0 !== bt ? bt : pt.speed, void(mt = null !== (Ut = At.maxWalkingAngleOverride) && void 0 !== Ut ? Ut : pt.crouching ? .5 : null)
```

#### 2259. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17621` → after: `L17171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17171) · [Before (L17621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17621)

```diff
-           IP = JP.drawnSpeed, gP = null !== (RP = null === (AP = PP.pY.getState(fP, "fourLeggedMesh")) || void 0 === AP ? void 0 : AP.maxWalkingAngleOverride) && void 0 !== RP ? RP : null
+           kt = pt.drawnSpeed, mt = null !== (ht = null === (Lt = tt.fC.getState(Rt, "fourLeggedMesh")) || void 0 === Lt ? void 0 : Lt.maxWalkingAngleOverride) && void 0 !== ht ? ht : null
```

#### 2260. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17628` → after: `L17178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17178) · [Before (L17628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17628)

```diff
-       const GP = (sP ? AP : 1.3 * SP.b) * RP / (2 * JP.walkingLegSwingDuration);
+       const Ut = (At ? Lt : 1.3 * bt.d) * ht / (2 * pt.walkingLegSwingDuration);
```

#### 2261. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17633` → after: `L17183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17183) · [Before (L17633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17633)

```diff
-       JP.walkingAngle = fP * Math.sin(lP * Math.PI / 2), JP._walkingSwingCoefficient = lP, sP && (JP.walkCycle = (0, SP.c)(JP.walkCycle, JP.walkWeight, GP, lP, JP._walkingSwingDirection)), JP.walkWeight = (0, SP.f)(JP.walkWeight, sP, GP)
+       pt.walkingAngle = Rt * Math.sin(Gt * Math.PI / 2), pt._walkingSwingCoefficient = Gt, At && (pt.walkCycle = (0, bt.h)(pt.walkCycle, pt.walkWeight, Ut, Gt, pt._walkingSwingDirection)), pt.walkWeight = (0, bt.j)(pt.walkWeight, At, Ut)
```

#### 2262. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17637` → after: `L17187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17187) · [Before (L17637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17637)

```diff
-       return null !== JP ? JP : (0, AP.e)(.16 * (PP - SP.b) + .9, .9, 1.4)
+       return null !== pt ? pt : (0, Lt.c)(.16 * (tt - bt.d) + .9, .9, 1.4)
```

#### 2263. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17645` → after: `L17195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17195) · [Before (L17645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17645)

```diff
-   41610: (PP, JP, RP) => {
+   41890: (tt, pt, ht) => {
```

#### 2264. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17647-L17648` → after: `L17197-L17198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17197-L17198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17197-L17198) · [Before (L17647-L17648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17647-L17648)

```diff
-       e: () => GP,
-       h: () => SP
+       b: () => Ut,
+       e: () => bt
```

#### 2265. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17650` → after: `L17200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17200) · [Before (L17650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17650)

```diff
-     const AP = new(RP(39496).d)(new URL(RP.p + RP.u(62), RP.b), {
+     const Lt = new(ht(39773).d)(new URL(ht.p + ht.u(62), ht.b), {
```

#### 2266. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17654-L17656` → after: `L17204-L17206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17204-L17206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17204-L17206) · [Before (L17654-L17656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17654-L17656)

```diff
-     var fP = RP(41619),
-       sP = RP(5073);
-     const SP = new fP.c((async () => {
+     var Rt = ht(41895),
+       At = ht(5269);
+     const bt = new Rt.d((async () => {
```

#### 2267. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17674` → after: `L17224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17224) · [Before (L17674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17674)

```diff
-         const PP = await RP.e(268).then((() => RP(57581)));
+         const tt = await ht.e(273).then((() => ht(57699)));
```

#### 2268. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17688` → after: `L17238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17238) · [Before (L17688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17688)

```diff
-         PP instanceof ErrorEvent || (0, sP.b)("The world couldn't load. Refresh the page to keep playing.")
+         tt instanceof ErrorEvent || (0, At.d)("The world couldn't load. Refresh the page to keep playing.")
```

#### 2269. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17693` → after: `L17243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17243) · [Before (L17693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17693)

```diff
-   41893: (PP, JP, RP) => {
+   42160: (tt, pt, ht) => {
```

#### 2270. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17695` → after: `L17245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17245) · [Before (L17695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17695)

```diff
-       c: () => sP,
+       b: () => At,
```

#### 2271. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17701` → after: `L17249-L17251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17249-L17251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17249-L17251) · [Before (L17701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17701)

```diff
-       o: () => yP
+       m: () => mt,
+       o: () => Ot,
+       q: () => rt
```

#### 2272. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17703` → after: `L17253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17253) · [Before (L17703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17703)

```diff
-     var AP = RP(11675);
+     var Lt = ht(11967);
```

#### 2273. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17725` → after: `L17275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17275) · [Before (L17725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17725)

```diff
-         boxes: AP.m.map(fP),
+         boxes: Lt.k.map(Rt),
```

#### 2274. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17730` → after: `L17280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17280) · [Before (L17730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17730)

```diff
-         boxes: AP.q.map(fP),
+         boxes: Lt.r.map(Rt),
```

#### 2275. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17747-L17748` → after: `L17297-L17298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17297-L17298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17297-L17298) · [Before (L17747-L17748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17747-L17748)

```diff
-         inner: wP("upsideDownInnerStairs", AP.s.innerLeft),
-         outer: wP("upsideDownOuterStairs", AP.s.outerLeft)
+         inner: et("upsideDownInnerStairs", Lt.v.innerLeft),
+         outer: et("upsideDownOuterStairs", Lt.v.outerLeft)
```

#### 2276. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17754` → after: `L17304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17304) · [Before (L17754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17754)

```diff
-           if (null === JP) return PP ? lP : GP;
+           if (null === pt) return tt ? Gt : Ut;
```

#### 2277. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17759` → after: `L17309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17309) · [Before (L17759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17759)

```diff
-       return 0 === fP ? AP : {
+       return 0 === Rt ? Lt : {
```

#### 2278. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17761` → after: `L17311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17311) · [Before (L17761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17761)

```diff
-         key: `${AP.key}|turn${fP}`,
+         key: `${Lt.key}|turn${Rt}`,
```

#### 2279. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17802` → after: `L17352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17352) · [Before (L17802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17802)

```diff
-         throw new Error(`Box face ${JP} has no axis for uv ${PP}`)
+         throw new Error(`Box face ${pt} has no axis for uv ${tt}`)
```

#### 2280. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17858` → after: `L17408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17408) · [Before (L17858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17858)

```diff
-   41513: (PP, JP, RP) => {
+   41792: (tt, pt, ht) => {
```

#### 2281. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17862` → after: `L17412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17412) · [Before (L17862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17862)

```diff
-     var AP = RP(467),
+     var Lt = ht(441),
```

#### 2282. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17864` → after: `L17414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17414) · [Before (L17864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17864)

```diff
-       sP = RP(41521);
+       At = ht(41800);
```

#### 2283. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17870` → after: `L17420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17420) · [Before (L17870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17870)

```diff
-       return wP.isCameraDetachedFromPlayer(PP) && null !== (JP = SP.get(PP)) && void 0 !== JP ? JP : null
+       return et.isCameraDetachedFromPlayer(tt) && null !== (pt = bt.get(tt)) && void 0 !== pt ? pt : null
```

#### 2284. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17875` → after: `L17425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17425) · [Before (L17875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17875)

```diff
-         return !PP.pY.qsP(PP.camera.NPP)
+         return !tt.fC.WAt(tt.camera.ctt)
```

#### 2285. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17882` → after: `L17432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17432) · [Before (L17882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17882)

```diff
-         const GP = PP.pY.qsP(PP.camera.NPP);
+         const Ut = tt.fC.WAt(tt.camera.ctt);
```

#### 2286. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17888` → after: `L17438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17438) · [Before (L17888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17888)

```diff
-           wP = PP.og.iJP().WJP;
+           et = tt.Wm.vpt().Zpt;
```

#### 2287. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17890-L17891` → after: `L17440-L17441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17440-L17441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17440-L17441) · [Before (L17890-L17891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17890-L17891)

```diff
-           followEntity: GP.Hy,
-           CsP: GP.CsP,
+           followEntity: Ut.Cr,
+           vAt: Ut.vAt,
```

#### 2288. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17893` → after: `L17443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17443) · [Before (L17893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17893)

```diff
-           savedZoomDistance: PP.camera.kPP,
+           savedZoomDistance: tt.camera.Stt,
```

#### 2289. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17895` → after: `L17445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17445) · [Before (L17895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17895)

```diff
-           facingMode: null !== (RP = sP.facingMode) && void 0 !== RP ? RP : "frozen",
+           facingMode: null !== (ht = At.facingMode) && void 0 !== ht ? ht : "frozen",
```

#### 2290. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17898-L17900` → after: `L17448-L17450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17448-L17450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17448-L17450) · [Before (L17898-L17900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17898-L17900)

```diff
-         }), PP.camera.kPP = 0, PP.camera.ePP = 0, wP[0] = 0, wP[1] = 0, PP.pY.JsP(PP.gM).heading = lP.heading, PP.pY.cV(PP.camera.NPP, PP.pY.names.eT);
-         const IP = null !== (fP = sP.position) && void 0 !== fP ? fP : PP.camera.wJP();
-         return PP.pY.setPosition(PP.camera.NPP, [IP[0], IP[1], IP[2]]), AP(PP), !0
+         }), tt.camera.Stt = 0, tt.camera.Jtt = 0, et[0] = 0, et[1] = 0, tt.fC.zRt(tt.LJ).heading = Gt.heading, tt.fC.B5(tt.camera.ctt, tt.fC.names.eC);
+         const kt = null !== (Rt = At.position) && void 0 !== Rt ? Rt : tt.camera.Ypt();
+         return tt.fC.setPosition(tt.camera.ctt, [kt[0], kt[1], kt[2]]), Lt(tt), !0
```

#### 2291. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17905` → after: `L17455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17455) · [Before (L17905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17905)

```diff
-         null === (JP = PP.pY.hsP(PP.gM)) || void 0 === JP || JP.CvP()
+         null === (pt = tt.fC.oAt(tt.LJ)) || void 0 === pt || pt.WOt()
```

#### 2292. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17915` → after: `L17465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17465) · [Before (L17915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17915)

```diff
-         return null !== (JP = null === (RP = lP(PP)) || void 0 === RP ? void 0 : RP.facing.heading) && void 0 !== JP ? JP : PP.camera.heading
+         return null !== (pt = null === (ht = Gt(tt)) || void 0 === ht ? void 0 : ht.facing.heading) && void 0 !== pt ? pt : tt.camera.heading
```

#### 2293. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17920-L17921` → after: `L17470-L17471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17470-L17471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17470-L17471) · [Before (L17920-L17921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17920-L17921)

```diff
-         if (!RP) return fP().copy(JP, PP.camera.pJP());
-         const AP = (0, sP.b)(RP.facing.heading, RP.facing.pitch);
+         if (!ht) return Rt().copy(pt, tt.camera.jpt());
+         const Lt = (0, At.e)(ht.facing.heading, ht.facing.pitch);
```

#### 2294. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17932-L17933` → after: `L17482-L17483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17482-L17483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17482-L17483) · [Before (L17932-L17933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17932-L17933)

```diff
-         PP.pY.oV(PP.camera.NPP, PP.pY.names.eT, {
-           Hy: RP.followEntity,
+         tt.fC.Y5(tt.camera.ctt, tt.fC.names.eC, {
+           Cr: ht.followEntity,
```

#### 2295. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17935-L17937` → after: `L17485-L17487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17485-L17487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17485-L17487) · [Before (L17935-L17937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17935-L17937)

```diff
-           CsP: RP.CsP
-         }), PP.camera.kPP = RP.savedZoomDistance, PP.camera.ePP = RP.savedZoomDistance;
-         const fP = PP.og.iJP().WJP;
+           vAt: ht.vAt
+         }), tt.camera.Stt = ht.savedZoomDistance, tt.camera.Jtt = ht.savedZoomDistance;
+         const Rt = tt.Wm.vpt().Zpt;
```

#### 2296. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17941` → after: `L17491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17491) · [Before (L17941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17941)

```diff
-         return null !== (JP = null === (RP = lP(PP)) || void 0 === RP ? void 0 : RP.savedZoomDistance) && void 0 !== JP ? JP : 0
+         return null !== (pt = null === (ht = Gt(tt)) || void 0 === ht ? void 0 : ht.savedZoomDistance) && void 0 !== pt ? pt : 0
```

#### 2297. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17944` → after: `L17494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17494) · [Before (L17944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17944)

```diff
-         return null !== (JP = null === (RP = lP(PP)) || void 0 === RP ? void 0 : RP.savedRigShift) && void 0 !== JP ? JP : GP
+         return null !== (pt = null === (ht = Gt(tt)) || void 0 === ht ? void 0 : ht.savedRigShift) && void 0 !== pt ? pt : Ut
```

#### 2298. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17947-L17948` → after: `L17497-L17498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17497-L17498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17497-L17498) · [Before (L17947-L17948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17947-L17948)

```diff
-           AP = RP && PP.pY.FPP(RP.followEntity);
-         return !!AP && (RP.CsP ? RP.CsP(JP, !0, RP.followOffset) : fP().copy(JP, RP.followOffset), fP().add(JP, AP.sJP, JP), !0)
+           Lt = ht && tt.fC.Ett(ht.followEntity);
+         return !!Lt && (ht.vAt ? ht.vAt(pt, !0, ht.followOffset) : Rt().copy(pt, ht.followOffset), Rt().add(pt, Lt.ipt, pt), !0)
```

#### 2299. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17957` → after: `L17507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17507) · [Before (L17957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17957)

```diff
-         return null !== (JP = null === (RP = lP(PP)) || void 0 === RP ? void 0 : RP.facing.pitch) && void 0 !== JP ? JP : PP.camera.pitch
+         return null !== (pt = null === (ht = Gt(tt)) || void 0 === ht ? void 0 : ht.facing.pitch) && void 0 !== pt ? pt : tt.camera.pitch
```

#### 2300. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17961` → after: `L17511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17511) · [Before (L17961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17961)

```diff
-         return jP(PP) ? gP(PP, JP) : fP().copy(JP, PP.camera.pJP())
+         return Tt(tt) ? mt(tt, pt) : Rt().copy(pt, tt.camera.jpt())
```

#### 2301. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17970` → after: `L17520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17520) · [Before (L17970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17970)

```diff
-         JP(PP) ? PP.pY.setPosition(PP.camera.NPP, AP) : RP(PP, {
+         pt(tt) ? tt.fC.setPosition(tt.camera.ctt, Lt) : ht(tt, {
```

#### 2302. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17975` → after: `L17525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17525) · [Before (L17975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17975)

```diff
-         const lP = PP.pY.JsP(PP.gM);
+         const Gt = tt.fC.zRt(tt.LJ);
```

#### 2303. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17980` → after: `L17530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17530) · [Before (L17980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17980)

```diff
-   41707: (PP, JP, RP) => {
+   41974: (tt, pt, ht) => {
```

#### 2304. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17982-L17984` → after: `L17532-L17534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17532-L17534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17532-L17534) · [Before (L17982-L17984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17982-L17984)

```diff
-       c: () => gP,
-       f: () => lP,
-       h: () => wP
+       d: () => mt,
+       h: () => Gt,
+       i: () => et
```

#### 2305. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17986` → after: `L17536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17536) · [Before (L17986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17986)

```diff
-     var AP = RP(41715);
+     var Lt = ht(41982);
```

#### 2306. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L17995` → after: `L17545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17545) · [Before (L17995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L17995)

```diff
-         Yp: AP
+         sK: Lt
```

#### 2307. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18029` → after: `L17579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17579) · [Before (L18029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18029)

```diff
-       return (JP, RP, fP) => PP.dg.yPP(JP, RP, fP) ? "ground" : PP.dg.lRP(JP, RP, fP) ? "water" === (0, AP.t)(PP.dg.vPP(JP, RP, fP)) ? "ground" : "hazard" : "empty"
+       return (pt, ht, Rt) => tt.Zm.dtt(pt, ht, Rt) ? "ground" : tt.Zm.qht(pt, ht, Rt) ? "water" === (0, Lt.j)(tt.Zm.stt(pt, ht, Rt)) ? "ground" : "hazard" : "empty"
```

#### 2308. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18032` → after: `L17582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17582) · [Before (L18032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18032)

```diff
-   42369: (PP, JP, RP) => {
+   42643: (tt, pt, ht) => {
```

#### 2309. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18034` → after: `L17584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17584) · [Before (L18034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18034)

```diff
-       c: () => rP
+       e: () => dt
```

#### 2310. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18036-L18037` → after: `L17586-L17587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17586-L17587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17586-L17587) · [Before (L18036-L18037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18036-L18037)

```diff
-     var AP = RP(42164),
-       fP = RP(467),
+     var Lt = ht(42438),
+       Rt = ht(441),
```

#### 2311. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18039-L18047` → after: `L17589-L17597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17589-L17597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17589-L17597) · [Before (L18039-L18047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18039-L18047)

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
+       bt = ht(864),
+       Ut = ht(42649),
+       Gt = ht(42458),
+       et = ht(40304),
+       kt = ht(40308),
+       mt = ht(3006),
+       Tt = ht(3132),
+       Ot = ht(709),
+       rt = ht(3658);
```

#### 2312. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18071` → after: `L17621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17621) · [Before (L18071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18071)

```diff
-           blendMode: yP.g.Standard
+           blendMode: rt.h.Standard
```

#### 2313. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18074` → after: `L17624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17624) · [Before (L18074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18074)

```diff
-           PP.playParticleEffect(JP, GP ? RP : null)
+           tt.playParticleEffect(pt, Ut ? ht : null)
```

#### 2314. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18136-L18138` → after: `L17686-L17688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17686-L17688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17686-L17688) · [Before (L18136-L18138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18136-L18138)

```diff
-     var LP = RP(465),
-       HP = RP(762),
-       ZP = RP(457);
+     var qt = ht(439),
+       ot = ht(716),
+       It = ht(432);
```

#### 2315. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18165` → after: `L17715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17715) · [Before (L18165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18165)

```diff
-         Cj: 2.5,
+         ET: 2.5,
```

#### 2316. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18196` → after: `L17746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17746) · [Before (L18196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18196)

```diff
-           blendMode: yP.g.OneOne
+           blendMode: rt.h.OneOne
```

#### 2317. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18315` → after: `L17865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17865) · [Before (L18315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18315)

```diff
-           Cj: 0,
+           ET: 0,
```

#### 2318. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18333` → after: `L17883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17883) · [Before (L18333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18333)

```diff
-           Cj: 0,
+           ET: 0,
```

#### 2319. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18353` → after: `L17903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17903) · [Before (L18353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18353)

```diff
-           Cj: 0,
+           ET: 0,
```

#### 2320. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18412` → after: `L17962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L17962) · [Before (L18412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18412)

```diff
-         ...Object.fromEntries(HP.s.map((PP => [(0, ZP.pc)(PP), {
+         ...Object.fromEntries(ot.t.map((tt => [(0, It.mc)(tt), {
```

#### 2321. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18532` → after: `L18082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18082) · [Before (L18532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18532)

```diff
-         ...Object.fromEntries(LP.g.map((PP => [PP, WP]))),
+         ...Object.fromEntries(qt.d.map((tt => [tt, lt]))),
```

#### 2322. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18537` → after: `L18087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18087) · [Before (L18537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18537)

```diff
-           Cj: 0,
+           ET: 0,
```

#### 2323. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18546` → after: `L18096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18096) · [Before (L18546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18546)

```diff
-           Cj: 0,
+           ET: 0,
```

#### 2324. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18572` → after: `L18122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18122) · [Before (L18572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18572)

```diff
-           Cj: .05,
+           ET: .05,
```

#### 2325. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18588` → after: `L18138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18138) · [Before (L18588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18588)

```diff
-         this.bloxd = PP, this.eId = JP, this.mj = void 0, this.type = void 0, this.spawnTime = void 0, this.distToPlayerInterval = void 0, this.autoRemoveTimeout = void 0, this.mj = PP.mj, this.type = (0, AP.e)(RP).item, this.spawnTime = Date.now()
+         this.bloxd = tt, this.eId = pt, this.FT = void 0, this.type = void 0, this.spawnTime = void 0, this.distToPlayerInterval = void 0, this.autoRemoveTimeout = void 0, this.FT = tt.FT, this.type = (0, Lt.d)(ht).item, this.spawnTime = Date.now()
```

#### 2326. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18592` → after: `L18142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18142) · [Before (L18592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18592)

```diff
-         this.mj.pY.deleteEntity(this.eId)
+         this.FT.fC.deleteEntity(this.eId)
```

#### 2327. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18599` → after: `L18149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18149) · [Before (L18599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18599)

```diff
-           mj: JP
+           FT: pt
```

#### 2328. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18601` → after: `L18151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18151) · [Before (L18601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18601)

```diff
-           pY: RP
+           fC: ht
```

#### 2329. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18606` → after: `L18156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18156) · [Before (L18606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18606)

```diff
-         RP.add([PP.x, PP.y, PP.z], fP, sP, null, null, !1, !1, this.eId), RP.oV(this.eId, RP.names.smoothToServerPos);
+         ht.add([tt.x, tt.y, tt.z], Rt, At, null, null, !1, !1, this.eId), ht.Y5(this.eId, ht.names.smoothToServerPos);
```

#### 2330. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18609-L18612` → after: `L18159-L18162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18159-L18162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18159-L18162) · [Before (L18609-L18612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18609-L18612)

```diff
-         } = (0, AP.e)(PP.type);
-         if (null !== SP && AP.d.includes(this.type)) {
-           if (SP === JP.uC) return;
-           const PP = JP.bp[JP.gM][SP];
+         } = (0, Lt.d)(tt.type);
+         if (null !== bt && Lt.c.includes(this.type)) {
+           if (bt === pt.fS) return;
+           const tt = pt.ti[pt.LJ][bt];
```

#### 2331. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18615` → after: `L18165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18165) · [Before (L18615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18615)

```diff
-         RP.oV(this.eId, "doOnFirstTick", {
+         ht.Y5(this.eId, "doOnFirstTick", {
```

#### 2332. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18617` → after: `L18167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18167) · [Before (L18617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18617)

```diff
-             RP.oV(this.eId, "hidingMeshManager", {
+             ht.Y5(this.eId, "hidingMeshManager", {
```

#### 2333. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18619` → after: `L18169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18169) · [Before (L18619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18619)

```diff
-                 RP.oV(this.eId, RP.names.mesh, {
+                 ht.Y5(this.eId, ht.names.mesh, {
```

#### 2334. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18621` → after: `L18171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18171) · [Before (L18621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18621)

```diff
-                   TgP: !1
+                   imt: !1
```

#### 2335. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18625` → after: `L18175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18175) · [Before (L18625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18625)

```diff
-                 RP.cV(this.eId, RP.names.mesh)
+                 ht.B5(this.eId, ht.names.mesh)
```

#### 2336. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18636` → after: `L18186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18186) · [Before (L18636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18636)

```diff
-           mj: AP
+           FT: Lt
```

#### 2337. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18638-L18639` → after: `L18188-L18189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18188-L18189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18188-L18189) · [Before (L18638-L18639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18638-L18639)

```diff
-           pY: fP
-         } = AP, yP = AP.gM, LP = this.getSpawnPos(yP), HP = {
+           fC: Rt
+         } = Lt, rt = Lt.LJ, qt = this.getSpawnPos(rt), ot = {
```

#### 2338. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18645` → after: `L18195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18195) · [Before (L18645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18645)

```diff
-               } = mP[this.type], lP = fP.YH(this.eId), LP = this.bloxd.getClosestSolidBlock(lP), [HP, ZP, nP] = lP;
+               } = Xt[this.type], Gt = Rt.EY(this.eId), qt = this.bloxd.getClosestSolidBlock(Gt), [ot, It, Qt] = Gt;
```

#### 2339. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18649-L18652` → after: `L18199-L18202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18199-L18202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18199-L18202) · [Before (L18649-L18652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18649-L18652)

```diff
-                 return void(0, gP.sendColyMessage)(jP.Og, {
-                   wG: this.eId,
-                   vG: lP,
-                   yG: PP
+                 return void(0, mt.sendColyMessage)(Tt.kg, {
+                   zG: this.eId,
+                   aG: Gt,
+                   SG: tt
```

#### 2340. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18655` → after: `L18205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18205) · [Before (L18655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18655)

```diff
-               const DP = null !== (PP = GP.type) && void 0 !== PP ? PP : zP.Boom;
+               const Yt = null !== (tt = Ut.type) && void 0 !== tt ? tt : ft.Boom;
```

#### 2341. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18657` → after: `L18207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18207) · [Before (L18657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18657)

```diff
-               const TP = fP.YH(yP),
+               const Bt = Rt.EY(rt),
```

#### 2342. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18662` → after: `L18212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18212) · [Before (L18662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18662)

```diff
-               sP().qS(TP, hP) < aP + 1 && wP.d.play((0, IP.h)("cannonFire"), null !== (iP = null !== (WP = GP.volume) && void 0 !== WP ? WP : mP[this.type].volume) && void 0 !== iP ? iP : 1, hP, aP, YP).rate(.8 + .2 * Math.random());
+               At().ub(Bt, Dt) < Mt + 1 && et.c.play((0, kt.e)("cannonFire"), null !== (jt = null !== (lt = Ut.volume) && void 0 !== lt ? lt : Xt[this.type].volume) && void 0 !== jt ? jt : 1, Dt, Mt, Ct).rate(.8 + .2 * Math.random());
```

#### 2343. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18666` → after: `L18216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18216) · [Before (L18666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18666)

```diff
-                 if (sP().set(pP, 0, 0, 0), lP && !vP.f.includes(RP) && "Mesh" !== RP) return {
+                 if (At().set(Kt, 0, 0, 0), Gt && !Ot.h.includes(ht) && "Mesh" !== ht) return {
```

#### 2344. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18670` → after: `L18220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18220) · [Before (L18670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18670)

```diff
-                 const wP = PP.bloxd.isClient ? [...PP.pY.YH(JP)] : PP.room.api.YH(JP);
+                 const et = tt.bloxd.isClient ? [...tt.fC.EY(pt)] : tt.room.api.EY(pt);
```

#### 2345. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18676` → after: `L18226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18226) · [Before (L18676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18676)

```diff
-                   const fP = PP.pY.R7(JP);
+                   const Rt = tt.fC.btt(pt);
```

#### 2346. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18678` → after: `L18228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18228) · [Before (L18678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18678)

```diff
-                   fP && (sP = fP.nj.vec[1] / 2);
+                   Rt && (At = Rt.lT.vec[1] / 2);
```

#### 2347. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18685` → after: `L18235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18235) · [Before (L18685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18685)

```diff
-                   return AP >= GP ? SP : sP + (AP - RP) / (GP - RP) * (SP - sP)
+                   return Lt >= Ut ? bt : At + (Lt - ht) / (Ut - ht) * (bt - At)
```

#### 2348. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18687` → after: `L18237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18237) · [Before (L18687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18687)

```diff
-                 const IP = sP().distance(wP, GP),
+                 const kt = At().LO(et, Ut),
```

#### 2349. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18695-L18699` → after: `L18245-L18249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18245-L18249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18245-L18249) · [Before (L18695-L18699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18695-L18699)

```diff
-               }(this.mj, yP, "Player", DP, null !== (JP = null === (RP = GP.knockbackFactor) || void 0 === RP ? void 0 : RP.terrain) && void 0 !== JP ? JP : 1, 2 * GP.power, hP, GP.ignoreProjectiles);
-               sP().scale(rP, rP, 1 / SP.d.clientTicksPerSecond), fP.R7(AP.gM).applyImpulse([rP[0], rP[1], rP[2]]), (0, gP.sendColyMessage)(jP.Og, {
-                 wG: this.eId,
-                 vG: lP,
-                 yG: rP
+               }(this.FT, rt, "Player", Yt, null !== (pt = null === (ht = Ut.knockbackFactor) || void 0 === ht ? void 0 : ht.terrain) && void 0 !== pt ? pt : 1, 2 * Ut.power, Dt, Ut.ignoreProjectiles);
+               At().scale(dt, dt, 1 / bt.e.clientTicksPerSecond), Rt.btt(Lt.LJ).applyImpulse([dt[0], dt[1], dt[2]]), (0, mt.sendColyMessage)(Tt.kg, {
+                 zG: this.eId,
+                 aG: Gt,
+                 SG: dt
```

#### 2350. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18705` → after: `L18255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18255) · [Before (L18705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18705)

```diff
-           fP.oV(this.eId, "doOnFirstTick", {
+           Rt.Y5(this.eId, "doOnFirstTick", {
```

#### 2351. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18714-L18719` → after: `L18264-L18269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18264-L18269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18264-L18269) · [Before (L18714-L18719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18714-L18719)

```diff
-         this.eId = fP.add(LP, nP, DP, null, null, !0, !1).toString(), (0, gP.sendColyMessage)(jP.Qg, {
-             wG: this.eId,
-             IG: this.type,
-             gG: PP,
-             QS: this.mj.camera.CPP
-           }), wP.d.play((0, IP.h)("bow"), .6 * (null !== (JP = mP[this.type].volume) && void 0 !== JP ? JP : 1)).rate(.6 + .2 * Math.random()), fP.oV(this.eId, "doOnFirstTick", {
+         this.eId = Rt.add(qt, Qt, Yt, null, null, !0, !1).toString(), (0, mt.sendColyMessage)(Tt.lg, {
+             zG: this.eId,
+             wk: this.type,
+             xk: tt,
+             mb: this.FT.camera.Rpt
+           }), et.c.play((0, kt.e)("bow"), .6 * (null !== (pt = Xt[this.type].volume) && void 0 !== pt ? pt : 1)).rate(.6 + .2 * Math.random()), Rt.Y5(this.eId, "doOnFirstTick", {
```

#### 2352. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18721` → after: `L18271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18271) · [Before (L18721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18721)

```diff
-               fP.oV(this.eId, "hidingMeshManager", {
+               Rt.Y5(this.eId, "hidingMeshManager", {
```

#### 2353. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18723` → after: `L18273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18273) · [Before (L18723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18723)

```diff
-                   fP.oV(this.eId, fP.names.mesh, {
+                   Rt.Y5(this.eId, Rt.names.mesh, {
```

#### 2354. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18725` → after: `L18275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18275) · [Before (L18725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18725)

```diff
-                     TgP: !0
+                     imt: !0
```

#### 2355. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18729` → after: `L18279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18279) · [Before (L18729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18729)

```diff
-                   fP.cV(this.eId, fP.names.mesh)
+                   Rt.B5(this.eId, Rt.names.mesh)
```

#### 2356. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18737-L18738` → after: `L18287-L18288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18287-L18288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18287-L18288) · [Before (L18737-L18738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18737-L18738)

```diff
-             sP().sqrDist(fP.YH(this.eId), fP.YH(yP)) > 1e4 && ((0, gP.sendColyMessage)(jP.Rg, {
-               wG: this.eId
+             At().sqrDist(Rt.EY(this.eId), Rt.EY(rt)) > 1e4 && ((0, mt.sendColyMessage)(Tt.pg, {
+               zG: this.eId
```

#### 2357. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18741-L18742` → after: `L18291-L18292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18291-L18292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18291-L18292) · [Before (L18741-L18742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18741-L18742)

```diff
-             (0, gP.sendColyMessage)(jP.Rg, {
-               wG: this.eId
+             (0, mt.sendColyMessage)(Tt.pg, {
+               zG: this.eId
```

#### 2358. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18744` → after: `L18294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18294) · [Before (L18744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18744)

```diff
-           }), null !== (RP = mP[this.type].autoRemoveAfterTime) && void 0 !== RP ? RP : 6e4, this.eId), fP.oV(this.eId, "collideTerrain", {
+           }), null !== (ht = Xt[this.type].autoRemoveAfterTime) && void 0 !== ht ? ht : 6e4, this.eId), Rt.Y5(this.eId, "collideTerrain", {
```

#### 2359. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18747` → after: `L18297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18297) · [Before (L18747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18747)

```diff
-               (0, lP.NgP)(fP.getState(this.eId, "physics"), fP.FPP(this.eId)), fP.UgP(this.eId, fP.FPP(this.eId));
+               (0, Gt.Xmt)(Rt.getState(this.eId, "physics"), Rt.Ett(this.eId)), Rt.ymt(this.eId, Rt.Ett(this.eId));
```

#### 2360. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18749-L18750` → after: `L18299-L18300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18299-L18300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18299-L18300) · [Before (L18749-L18750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18749-L18750)

```diff
-                 AP = fP.R7(this.eId);
-               sP().length(AP.Yp) > .1 && RP && ((0, GP.f)(this.mj, this.eId), !fP.xfP(this.eId, "collideTerrain")) || (null === (PP = (JP = HP[this.type]).onHitTerrain) || void 0 === PP || PP.call(JP), RP && ZP())
+                 Lt = Rt.btt(this.eId);
+               At().length(Lt.sK) > .1 && ht && ((0, Ut.c)(this.FT, this.eId), !Rt.TRt(this.eId, "collideTerrain")) || (null === (tt = (pt = ot[this.type]).onHitTerrain) || void 0 === tt || tt.call(pt), ht && It())
```

#### 2361. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18752` → after: `L18302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18302) · [Before (L18752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18752)

```diff
-           }), fP.oV(this.eId, "collideEntitiesProjectile", {
+           }), Rt.Y5(this.eId, "collideEntitiesProjectile", {
```

#### 2362. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18759-L18760` → after: `L18309-L18310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18309-L18310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18309-L18310) · [Before (L18759-L18760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18759-L18760)

```diff
-             const IP = PP.pY.R7(JP),
-               gP = sP().copy(IP.Yp, AP),
+             const kt = tt.fC.btt(pt),
+               mt = At().copy(kt.sK, Lt),
```

#### 2363. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18762-L18763` → after: `L18312-L18313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18312-L18313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18312-L18313) · [Before (L18762-L18763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18762-L18763)

```diff
-             sP().normalize(gP, gP), sP().scale(gP, gP, jP.speed * lP), IP.gravityMultiplier = (null !== (fP = jP.gravityMult) && void 0 !== fP ? fP : 1) * wP, IP.Rg = .02, IP.Cj = (null !== (SP = jP.Cj) && void 0 !== SP ? SP : .1) * IP.Rg, IP.fluidDrag = null !== (GP = jP.fluidDr … [truncated]
-           }(this.mj, this.eId, this.type, this.mj.camera.CPP)
+             At().normalize(mt, mt), At().scale(mt, mt, Tt.speed * Gt), kt.gravityMultiplier = (null !== (Rt = Tt.gravityMult) && void 0 !== Rt ? Rt : 1) * et, kt.He = .02, kt.ET = (null !== (bt = Tt.ET) && void 0 !== bt ? bt : .1) * kt.He, kt.fluidDrag = null !== (Ut = Tt.fluidDr … [truncated]
+           }(this.FT, this.eId, this.type, this.FT.camera.Rpt)
```

#### 2364. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18767` → after: `L18317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18317) · [Before (L18767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18767)

```diff
-         if ("torso" === mP[this.type].spawnOffset) JP = sP().clone(this.mj.pY.YH(PP)), JP[1] += SP.d.nx / 2;
+         if ("torso" === Xt[this.type].spawnOffset) pt = At().clone(this.FT.fC.EY(tt)), pt[1] += bt.e.Di / 2;
```

#### 2365. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18774-L18775` → after: `L18324-L18325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18324-L18325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18324-L18325) · [Before (L18774-L18775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18774-L18775)

```diff
-           width: null !== (PP = null !== (JP = null === (RP = mP[this.type]) || void 0 === RP ? void 0 : RP.collisionWidth) && void 0 !== JP ? JP : null === (AP = mP[this.type]) || void 0 === AP ? void 0 : AP.collisionHeight) && void 0 !== PP ? PP : .1,
-           height: null !== (fP = null !== (sP = null === (SP = mP[this.type]) || void 0 === SP ? void 0 : SP.collisionHeight) && void 0 !== sP ? sP : null === (GP = mP[this.type]) || void 0 === GP ? void 0 : GP.collisionWidth) && void 0 !== fP ? fP : .1
+           width: null !== (tt = null !== (pt = null === (ht = Xt[this.type]) || void 0 === ht ? void 0 : ht.collisionWidth) && void 0 !== pt ? pt : null === (Lt = Xt[this.type]) || void 0 === Lt ? void 0 : Lt.collisionHeight) && void 0 !== tt ? tt : .1,
+           height: null !== (Rt = null !== (At = null === (bt = Xt[this.type]) || void 0 === bt ? void 0 : bt.collisionHeight) && void 0 !== At ? At : null === (Ut = Xt[this.type]) || void 0 === Ut ? void 0 : Ut.collisionWidth) && void 0 !== Rt ? Rt : .1
```

#### 2366. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18780` → after: `L18330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18330) · [Before (L18780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18780)

```diff
-   41503: (PP, JP, RP) => {
+   41781: (tt, pt, ht) => {
```

#### 2367. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18784-L18785` → after: `L18334-L18335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18334-L18335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18334-L18335) · [Before (L18784-L18785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18784-L18785)

```diff
-       i: () => fP,
-       m: () => GP
+       g: () => Rt,
+       h: () => Ut
```

#### 2368. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18787` → after: `L18337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18337) · [Before (L18787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18787)

```diff
-     var AP = RP(3016);
+     var Lt = ht(3028);
```

#### 2369. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18791-L18792` → after: `L18341-L18342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18341-L18342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18341-L18342) · [Before (L18791-L18792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18791-L18792)

```diff
-       const fP = (0, AP.h)();
-       return null !== (JP = null === (RP = fP.bp[fP.gM][PP]) || void 0 === RP ? void 0 : RP.canAttack) && void 0 !== JP && JP || SP(PP)
+       const Rt = (0, Lt.d)();
+       return null !== (pt = null === (ht = Rt.ti[Rt.LJ][tt]) || void 0 === ht ? void 0 : ht.canAttack) && void 0 !== pt && pt || bt(tt)
```

#### 2370. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18797-L18798` → after: `L18347-L18348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18347-L18348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18347-L18348) · [Before (L18797-L18798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18797-L18798)

```diff
-       const fP = (0, AP.h)();
-       return null !== (JP = null === (RP = fP.bp[fP.gM][PP]) || void 0 === RP ? void 0 : RP.interactionPrompt) && void 0 !== JP ? JP : null
+       const Rt = (0, Lt.d)();
+       return null !== (pt = null === (ht = Rt.ti[Rt.LJ][tt]) || void 0 === ht ? void 0 : ht.interactionPrompt) && void 0 !== pt ? pt : null
```

#### 2371. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18804-L18805` → after: `L18354-L18355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18354-L18355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18354-L18355) · [Before (L18804-L18805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18804-L18805)

```diff
-       const fP = (0, AP.h)();
-       return null !== (JP = null === (RP = fP.bp[fP.gM][PP]) || void 0 === RP ? void 0 : RP.interactable) && void 0 !== JP && JP
+       const Rt = (0, Lt.d)();
+       return null !== (pt = null === (ht = Rt.ti[Rt.LJ][tt]) || void 0 === ht ? void 0 : ht.interactable) && void 0 !== pt && pt
```

#### 2372. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18811-L18812` → after: `L18361-L18362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18361-L18362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18361-L18362) · [Before (L18811-L18812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18811-L18812)

```diff
-           const PP = (0, AP.h)(),
-             JP = PP.bp[PP.gM];
+           const tt = (0, Lt.d)(),
+             pt = tt.ti[tt.LJ];
```

#### 2373. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18819` → after: `L18369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18369) · [Before (L18819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18819)

```diff
-       const sP = null !== PP && void 0 !== PP ? PP : AP.i.localPlayerPickActionHelper;
+       const At = null !== tt && void 0 !== tt ? tt : Lt.h.localPlayerPickActionHelper;
```

#### 2374. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18821-L18823` → after: `L18371-L18373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18371-L18373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18371-L18373) · [Before (L18821-L18823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18821-L18823)

```diff
-       const GP = (0, AP.h)(),
-         lP = null !== (RP = sP.getPickEntityResult(null !== (fP = null !== JP && void 0 !== JP ? JP : GP.nfP) && void 0 !== fP ? fP : GP.camera.pJP())) && void 0 !== RP ? RP : null;
-       return SP(lP) ? lP : null
+       const Ut = (0, Lt.d)(),
+         Gt = null !== (ht = At.getPickEntityResult(null !== (Rt = null !== pt && void 0 !== pt ? pt : Ut.fRt) && void 0 !== Rt ? Rt : Ut.camera.jpt())) && void 0 !== ht ? ht : null;
+       return bt(Gt) ? Gt : null
```

#### 2375. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18826` → after: `L18376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18376) · [Before (L18826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18826)

```diff
-   41031: (PP, JP, RP) => {
+   41290: (tt, pt, ht) => {
```

#### 2376. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18830-L18832` → after: `L18380-L18382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18380-L18382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18380-L18382) · [Before (L18830-L18832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18830-L18832)

```diff
-     var AP = RP(3587),
-       fP = RP(41029),
-       sP = RP(41034);
+     var Lt = ht(3658),
+       Rt = ht(40455),
+       At = ht(40442);
```

#### 2377. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18836` → after: `L18386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18386) · [Before (L18836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18836)

```diff
-         this.mj = PP, this.now = JP, this.animations = new Map, this.warned = new Set
+         this.FT = tt, this.now = pt, this.animations = new Map, this.warned = new Set
```

#### 2378. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18845` → after: `L18395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18395) · [Before (L18845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18845)

```diff
-         "clip" === (null === gP || void 0 === gP ? void 0 : gP.kind) && (null === IP || void 0 === IP || null === (jP = IP.getRigController()) || void 0 === jP || jP.stopClip(gP.xP));
+         "clip" === (null === mt || void 0 === mt ? void 0 : mt.kind) && (null === kt || void 0 === kt || null === (Tt = kt.getRigController()) || void 0 === Tt || Tt.stopClip(mt.zh));
```

#### 2379. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18847-L18848` → after: `L18397-L18398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18397-L18398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18397-L18398) · [Before (L18847-L18848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18847-L18848)

```diff
-           zP: AP,
-           pP: Math.max(sP, 0),
+           Hh: Lt,
+           Vh: Math.max(At, 0),
```

#### 2380. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18856` → after: `L18406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18406) · [Before (L18856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18856)

```diff
-         if (null === IP || void 0 === IP || IP.stopAnimation(JP), null === lP || JP !== fP.i.Custom) return void this.forget(PP, JP);
+         if (null === kt || void 0 === kt || kt.stopAnimation(pt), null === Gt || pt !== Rt.c.Custom) return void this.forget(tt, pt);
```

#### 2381. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18859-L18860` → after: `L18409-L18410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18409-L18410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18409-L18410) · [Before (L18859-L18860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18859-L18860)

```diff
-           xP: lP,
-           LP: Math.max(wP, 0),
+           zh: Gt,
+           ah: Math.max(et, 0),
```

#### 2382. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18864` → after: `L18414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18414) · [Before (L18864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18864)

```diff
-         const zP = null !== (GP = null === IP || void 0 === IP ? void 0 : IP.getRigController()) && void 0 !== GP ? GP : null;
+         const ft = null !== (Ut = null === kt || void 0 === kt ? void 0 : kt.getRigController()) && void 0 !== Ut ? Ut : null;
```

#### 2383. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18875-L18876` → after: `L18425-L18426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18425-L18426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18425-L18426) · [Before (L18875-L18876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18875-L18876)

```diff
-             pP: GP,
-             zP: lP,
+             Vh: Ut,
+             Hh: Gt,
```

#### 2384. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18878` → after: `L18428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18428) · [Before (L18878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18878)

```diff
-           } = SP, IP = (0, sP.d)(RP, lP, AP - wP, GP);
+           } = bt, kt = (0, At.c)(ht, Gt, Lt - et, Ut);
```

#### 2385. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18884` → after: `L18434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18434) · [Before (L18884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18884)

```diff
-         const AP = null === (RP = this.animations.get(PP)) || void 0 === RP ? void 0 : RP.get(fP.i.Custom);
+         const Lt = null === (ht = this.animations.get(tt)) || void 0 === ht ? void 0 : ht.get(Rt.c.Custom);
```

#### 2386. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18889` → after: `L18439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18439) · [Before (L18889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18889)

```diff
-         return [...null !== (JP = null === (RP = this.animations.get(PP)) || void 0 === RP ? void 0 : RP.keys()) && void 0 !== JP ? JP : []]
+         return [...null !== (pt = null === (ht = this.animations.get(tt)) || void 0 === ht ? void 0 : ht.keys()) && void 0 !== pt ? pt : []]
```

#### 2387. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18893` → after: `L18443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18443) · [Before (L18893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18893)

```diff
-         for (const [AP, fP] of null !== (RP = this.animations.get(PP)) && void 0 !== RP ? RP : []) {
+         for (const [Lt, Rt] of null !== (ht = this.animations.get(tt)) && void 0 !== ht ? ht : []) {
```

#### 2388. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18897` → after: `L18447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18447) · [Before (L18897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18897)

```diff
-             pP: fP.pP
+             Vh: Rt.Vh
```

#### 2389. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18899-L18900` → after: `L18449-L18450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18449-L18450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18449-L18450) · [Before (L18899-L18900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18899-L18900)

```diff
-             xP: fP.xP,
-             pP: fP.pP
+             zh: Rt.zh,
+             Vh: Rt.Vh
```

#### 2390. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18913` → after: `L18463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18463) · [Before (L18913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18913)

```diff
-             if (null === AP || void 0 === AP || AP.stopAnimation(JP), "clip" === fP.kind) null === AP || void 0 === AP || null === (PP = AP.getRigController()) || void 0 === PP || PP.stopClip(fP.xP)
+             if (null === Lt || void 0 === Lt || Lt.stopAnimation(pt), "clip" === Rt.kind) null === Lt || void 0 === Lt || null === (tt = Lt.getRigController()) || void 0 === tt || tt.stopClip(Rt.zh)
```

#### 2391. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18920` → after: `L18470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18470) · [Before (L18920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18920)

```diff
-         return null !== (JP = this.mj.pY.getState(PP, "animator")) && void 0 !== JP ? JP : null
+         return null !== (pt = this.FT.fC.getState(tt, "animator")) && void 0 !== pt ? pt : null
```

#### 2392. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18932-L18935` → after: `L18482-L18485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18482-L18485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18482-L18485) · [Before (L18932-L18935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18932-L18935)

```diff
-           xP: RP,
-           zP: AP,
-           pP: fP,
-           LP: sP,
+           zh: ht,
+           Hh: Lt,
+           Vh: Rt,
+           ah: At,
```

#### 2393. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18938` → after: `L18488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18488) · [Before (L18938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18938)

```diff
-         "noClip" === lP ? this.warnOnce(`${RP}|${wP}`, `Can't play "${RP}": ${wP} has no clip by that name`) : "ambiguous" === lP && this.warnOnce(`${RP}|${wP}`, `Can't play "${RP}" on ${wP}: several clips are called that, so give its full name`)
+         "noClip" === Gt ? this.warnOnce(`${ht}|${et}`, `Can't play "${ht}": ${et} has no clip by that name`) : "ambiguous" === Gt && this.warnOnce(`${ht}|${et}`, `Can't play "${ht}" on ${et}: several clips are called that, so give its full name`)
```

#### 2394. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18949` → after: `L18499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18499) · [Before (L18949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18949)

```diff
-         this.now = JP, this.animations = void 0, this.attachments = new Map, this.attachmentGenerations = new Map, this.nextAttachmentGeneration = 0, this.meshRevisions = new Map, this.nextMeshRevision = 0, this.particleSystemUpdates = new Map, this.effects = new Map, this.floati … [truncated]
+         this.now = pt, this.animations = void 0, this.attachments = new Map, this.attachmentGenerations = new Map, this.nextAttachmentGeneration = 0, this.meshRevisions = new Map, this.nextMeshRevision = 0, this.particleSystemUpdates = new Map, this.effects = new Map, this.floati … [truncated]
```

#### 2395. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18952` → after: `L18502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18502) · [Before (L18952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18952)

```diff
-         gP(this.attachments, PP).set(JP.GR, JP), this.bumpMeshRevision(PP)
+         mt(this.attachments, tt).set(pt.Gh, pt), this.bumpMeshRevision(tt)
```

#### 2396. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18959` → after: `L18509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18509) · [Before (L18959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18959)

```diff
-         return [...null !== (JP = null === (RP = this.attachments.get(PP)) || void 0 === RP ? void 0 : RP.values()) && void 0 !== JP ? JP : []]
+         return [...null !== (pt = null === (ht = this.attachments.get(tt)) || void 0 === ht ? void 0 : ht.values()) && void 0 !== pt ? pt : []]
```

#### 2397. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18977` → after: `L18527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18527) · [Before (L18977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L18977)

```diff
-         fP || (fP = Object.create(null), this.particleSystemUpdates.set(PP, fP)), (0, AP.q)(fP[JP] ??= {}, RP), this.bumpMeshRevision(PP)
+         Rt || (Rt = Object.create(null), this.particleSystemUpdates.set(tt, Rt)), (0, Lt.r)(Rt[pt] ??= {}, ht), this.bumpMeshRevision(tt)
```

#### 2398. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19008` → after: `L18558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18558) · [Before (L19008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19008)

```diff
-         return null !== (JP = this.effects.get(PP)) && void 0 !== JP ? JP : GP
+         return null !== (pt = this.effects.get(tt)) && void 0 !== pt ? pt : Ut
```

#### 2399. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19016` → after: `L18566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18566) · [Before (L19016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19016)

```diff
-           xJ: JP ? RP : null
+           Gp: pt ? ht : null
```

#### 2400. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19023` → after: `L18573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18573) · [Before (L19023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19023)

```diff
-         JP ? this.AR.add(PP) : this.AR.delete(PP)
+         pt ? this.Tt.add(tt) : this.Tt.delete(tt)
```

#### 2401. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19026` → after: `L18576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18576) · [Before (L19026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19026)

```diff
-         return this.AR.has(PP)
+         return this.Tt.has(tt)
```

#### 2402. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19033` → after: `L18583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18583) · [Before (L19033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19033)

```diff
-         return null !== (JP = this.healthFracs.get(PP)) && void 0 !== JP ? JP : null
+         return null !== (pt = this.healthFracs.get(tt)) && void 0 !== pt ? pt : null
```

#### 2403. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19036` → after: `L18586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18586) · [Before (L19036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19036)

```diff
-         this.animations.remove(PP), this.attachments.delete(PP), this.attachmentGenerations.delete(PP), this.particleSystemUpdates.delete(PP), this.meshRevisions.delete(PP), this.effects.delete(PP), this.floating.delete(PP), this.AR.delete(PP), this.healthFracs.delete(PP)
+         this.animations.remove(tt), this.attachments.delete(tt), this.attachmentGenerations.delete(tt), this.particleSystemUpdates.delete(tt), this.meshRevisions.delete(tt), this.effects.delete(tt), this.floating.delete(tt), this.Tt.delete(tt), this.healthFracs.delete(tt)
```

#### 2404. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19039` → after: `L18589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18589) · [Before (L19039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19039)

```diff
-         this.animations.clear(), this.attachments.clear(), this.attachmentGenerations.clear(), this.particleSystemUpdates.clear(), this.meshRevisions.clear(), this.effects.clear(), this.floating.clear(), this.AR.clear(), this.healthFracs.clear()
+         this.animations.clear(), this.attachments.clear(), this.attachmentGenerations.clear(), this.particleSystemUpdates.clear(), this.meshRevisions.clear(), this.effects.clear(), this.floating.clear(), this.Tt.clear(), this.healthFracs.clear()
```

#### 2405. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19052-L19055` → after: `L18602-L18605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18602-L18605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18602-L18605) · [Before (L19052-L19055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19052-L19055)

```diff
-               GR: JP,
-               lR: RP,
-               wR: AP,
-               IR: fP
+               Gh: pt,
+               eh: ht,
+               kh: Lt,
+               mh: Rt
```

#### 2406. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19058-L19060` → after: `L18608-L18610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18608-L18610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18608-L18610) · [Before (L19058-L19060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19058-L19060)

```diff
-               lR: RP,
-               wR: AP,
-               IR: fP
+               eh: ht,
+               kh: Lt,
+               mh: Rt
```

#### 2407. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19064` → after: `L18614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18614) · [Before (L19064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19064)

```diff
-           jW: JSON.parse(JSON.stringify(null !== (JP = this.particleSystemUpdates.get(PP)) && void 0 !== JP ? JP : {})),
+           eW: JSON.parse(JSON.stringify(null !== (pt = this.particleSystemUpdates.get(tt)) && void 0 !== pt ? pt : {})),
```

#### 2408. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19066-L19068` → after: `L18616-L18618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18616-L18618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18616-L18618) · [Before (L19066-L19068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19066-L19068)

```diff
-           floating: null !== (RP = this.floating.get(PP)) && void 0 !== RP ? RP : null,
-           AR: this.AR.has(PP),
-           Zs: this.getHealthFrac(PP)
+           floating: null !== (ht = this.floating.get(tt)) && void 0 !== ht ? ht : null,
+           Tt: this.Tt.has(tt),
+           Ih: this.getHealthFrac(tt)
```

#### 2409. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19072` → after: `L18622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18622) · [Before (L19072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19072)

```diff
-         return this.animations.retainedTypes(PP).length > 0 || this.attachments.has(PP) || this.attachmentGenerations.has(PP) || this.particleSystemUpdates.has(PP) || this.effects.has(PP) || this.floating.has(PP) || this.AR.has(PP) || this.healthFracs.has(PP)
+         return this.animations.retainedTypes(tt).length > 0 || this.attachments.has(tt) || this.attachmentGenerations.has(tt) || this.particleSystemUpdates.has(tt) || this.effects.has(tt) || this.floating.has(tt) || this.Tt.has(tt) || this.healthFracs.has(tt)
```

#### 2410. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19092` → after: `L18642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18642) · [Before (L19092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19092)

```diff
-   42042: (PP, JP, RP) => {
+   42302: (tt, pt, ht) => {
```

#### 2411. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19097-L19100` → after: `L18645-L18649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18645-L18649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18645-L18649) · [Before (L19097-L19100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19097-L19100)

```diff
-       h: () => aJ,
-       k: () => oJ,
-       o: () => nJ,
-       q: () => iJ,
+       f: () => Pp,
+       i: () => Wp,
+       l: () => Cp,
+       p: () => gp,
+       t: () => Yp,
```

#### 2412. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19102-L19103` → after: `L18651-L18653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18651-L18653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18651-L18653) · [Before (L19102-L19103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19102-L19103)

```diff
-       v: () => cJ,
-       w: () => WJ
+       w: () => Dp,
+       A: () => np,
+       B: () => Xp
```

#### 2413. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19105-L19125` → after: `L18655-L18675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18655-L18675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18655-L18675) · [Before (L19105-L19125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19105-L19125)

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
+     var Lt = ht(41327),
+       Rt = ht(41223),
+       At = ht(3006),
+       bt = ht(40324),
+       Ut = ht(42307),
+       Gt = ht(42316),
+       et = ht(41202),
+       kt = ht(41290),
+       mt = ht(41936),
+       Tt = ht(41860),
+       Ot = ht(709),
+       rt = ht(707),
+       ft = ht(42340),
+       Kt = ht(2945),
+       it = ht(4218),
+       qt = ht(2959),
+ ... (5 more added lines; see GitHub link above)
```

#### 2414. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19153` → after: `L18703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18703) · [Before (L19153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19153)

```diff
-             DP = PP => PP === xP ? !LP : !sP(zP, PP, pP),
+             Yt = tt => tt === it ? !qt : !At(ft, tt, Kt),
```

#### 2415. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19186-L19196` → after: `L18736-L18746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18736-L18746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18736-L18746) · [Before (L19186-L19196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19186-L19196)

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
+       return Gt >= 0 && Gt < et && Gt < 1 ? Gt : 1 / 0
+     }
+     var jt = ht(42672),
+       lt = ht(752),
+       Xt = ht(42680),
+       st = ht(432),
+       dt = ht(3658),
+       Wt = ht(5584),
+       ut = ht(6395),
+       Pt = ht(396),
+       gt = ht(441),
```

#### 2416. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19198-L19204` → after: `L18748-L18754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18748-L18754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18748-L18754) · [Before (L19198-L19204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19198-L19204)

```diff
-       kP = RP(2437);
-     var qP = RP(23),
-       eP = RP(5319),
-       dP = RP(766),
-       KP = RP(5324),
-       BP = RP(41074),
-       QP = RP(5370);
+       nt = ht(2419);
+     var vt = ht(26),
+       Zt = ht(5543),
+       yt = ht(723),
+       Nt = ht(5546),
+       wt = ht(41318),
+       xt = ht(5600);
```

#### 2417. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19206-L19228` → after: `L18756-L18778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18756-L18778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18756-L18778) · [Before (L19206-L19228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19206-L19228)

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
+     var Vt = ht(3028),
+       ct = ht(41208),
+       zt = ht(41788),
+       Et = ht(42320),
+       St = ht(41307),
+       Jt = ht(42322),
+       tp = ht(42326),
+       pp = ht(41465),
+       hp = ht(41470),
+       Lp = ht(42218),
+       Rp = ht(42044),
+       Ap = ht(41455),
+       bp = ht(41362),
+       Up = ht(41422),
+       Gp = ht(41301),
+       ep = ht(42349),
+ ... (7 more added lines; see GitHub link above)
```

#### 2418. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19231` → after: `L18781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18781) · [Before (L19231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19231)

```diff
-         this.mj = PP, this.vehicleEId = null, this.previousHeading = 0
+         this.FT = tt, this.vehicleEId = null, this.previousHeading = 0
```

#### 2419. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19236` → after: `L18786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18786) · [Before (L19236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19236)

```diff
-       PJP() {
+       Tpt() {
```

#### 2420. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19239` → after: `L18789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18789) · [Before (L19239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19239)

```diff
-           pY: fP,
+           fC: Rt,
```

#### 2421. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19241` → after: `L18791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18791) · [Before (L19241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19241)

```diff
-           gM: SP,
+           LJ: bt,
```

#### 2422. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19243-L19245` → after: `L18793-L18795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18793-L18795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18793-L18795) · [Before (L19243-L19245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19243-L19245)

```diff
-         } = this.mj, lP = null === (PP = fP.JsP(SP)) || void 0 === PP ? void 0 : PP.ridingVehicleEId, wP = lP && (null === (JP = fP.qsP(SP)) || void 0 === JP ? void 0 : JP.Hy) === lP, IP = (null === (RP = fP.qsP(sP.NPP)) || void 0 === RP ? void 0 : RP.Hy) === SP;
-         if (!wP || !IP || null !== sP.uPP || null !== (AP = GP.client) && void 0 !== AP && AP.isReplayMode()) return this.reset(), 0;
-         const gP = (0, zJ.getCaughtUpMeshRotation)(this.mj, lP);
+         } = this.FT, Gt = null === (tt = Rt.zRt(bt)) || void 0 === tt ? void 0 : tt.ridingVehicleEId, et = Gt && (null === (pt = Rt.WAt(bt)) || void 0 === pt ? void 0 : pt.Cr) === Gt, kt = (null === (ht = Rt.WAt(At.ctt)) || void 0 === ht ? void 0 : ht.Cr) === bt;
+         if (!et || !kt || null !== At.mpt || null !== (Lt = Ut.client) && void 0 !== Lt && Lt.isReplayMode()) return this.reset(), 0;
+         const mt = (0, Kp.getCaughtUpMeshRotation)(this.FT, Gt);
```

#### 2423. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19248` → after: `L18798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18798) · [Before (L19248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19248)

```diff
-           vP = this.vehicleEId === lP ? OP.b.computeShortestRotation(this.previousHeading, jP) : 0;
+           Ot = this.vehicleEId === Gt ? st.d.computeShortestRotation(this.previousHeading, Tt) : 0;
```

#### 2424. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19252-L19254` → after: `L18802-L18804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18802-L18804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18802-L18804) · [Before (L19252-L19254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19252-L19254)

```diff
-     var xJ = RP(41503),
-       LJ = RP(42018),
-       HJ = RP(6362);
+     var qp = ht(41781),
+       op = ht(42283),
+       Ip = ht(6670);
```

#### 2425. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19257-L19258` → after: `L18807-L18808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18807-L18808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18807-L18808) · [Before (L19257-L19258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19257-L19258)

```diff
-       LJ.f.setPlayerRigCheck((PP => vP.f.includes(PP) && FJ(PP))), (0, SJ.k)(), await eP.c.requiredAssetsAreGenerated();
-       const JP = eP.c.getGenerationFailure();
+       op.g.setPlayerRigCheck((tt => Ot.h.includes(tt) && vp(tt))), (0, Up.k)(), await Zt.b.requiredAssetsAreGenerated();
+       const pt = Zt.b.getGenerationFailure();
```

#### 2426. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19260` → after: `L18810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18810) · [Before (L19260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19260)

```diff
-       const RP = PP.og.YM();
+       const ht = tt.Wm.bJ();
```

#### 2427. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19262-L19266` → after: `L18812-L18816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18812-L18816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18812-L18816) · [Before (L19262-L19266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19262-L19266)

```diff
-       const fP = await Promise.all(vP.f.map((PP => {
-           const JP = AP.then((() => (0, HJ.r)(`lifeform ${PP}`)));
-           return AP = JP, JP.then((() => TJ(PP, RP))).then((PP => (qP.m.lg("matchmakeAndPlayStepCompleted", {
-             step: yP.p.SETUP_LIFEFORMS,
-             totalSubSteps: vP.f.length
+       const Rt = await Promise.all(Ot.h.map((tt => {
+           const pt = Lt.then((() => (0, Ip.u)(`lifeform ${tt}`)));
+           return Lt = pt, pt.then((() => Dp(tt, ht))).then((tt => (vt.m.bm("matchmakeAndPlayStepCompleted", {
+             step: rt.k.SETUP_LIFEFORMS,
+             totalSubSteps: Ot.h.length
```

#### 2428. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19270-L19271` → after: `L18820-L18821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18820-L18821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18820-L18821) · [Before (L19270-L19271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19270-L19271)

```diff
-       for (let sP = 0; sP < vP.f.length; sP++) {
-         SP[vP.f[sP]] = fP[sP]
+       for (let At = 0; At < Ot.h.length; At++) {
+         bt[Ot.h[At]] = Rt[At]
```

#### 2429. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19273` → after: `L18823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18823) · [Before (L19273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19273)

```diff
-       return ZJ = SP, await (0, HJ.r)("local player"),
+       return Qp = bt, await (0, Ip.u)("local player"),
```

#### 2430. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19277-L19278` → after: `L18827-L18828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18827-L18828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18827-L18828) · [Before (L19277-L19278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19277-L19278)

```diff
-               pY: RP,
-               gM: AP
+               fC: ht,
+               LJ: Lt
```

#### 2431. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19280-L19283` → after: `L18830-L18833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18830-L18833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18830-L18833) · [Before (L19280-L19283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19280-L19283)

```diff
-           iJ(JP, PP, AP), (0, VP.r)(PP, AP), RP.oV(AP, RP.names.movementInputs), RP.oV(AP, RP.names.movement), RP.oV(AP, RP.names.updateServerOfMovement), RP.oV(AP, RP.names.playerCameraAdjustment), RP.oV(AP, RP.names.crouchingHandler), RP.oV(AP, "stepSoundOnWalk"), RP.oV(AP, "wa … [truncated]
-           const fP = RP.R7(AP);
-           fP.alwaysApplyHorizFriction = !0, fP.Cj = 0;
-           const SP = RP.qsP(PP.camera.NPP),
+           lp(pt, tt, Lt), (0, St.v)(tt, Lt), ht.Y5(Lt, ht.names.movementInputs), ht.Y5(Lt, ht.names.movement), ht.Y5(Lt, ht.names.updateServerOfMovement), ht.Y5(Lt, ht.names.playerCameraAdjustment), ht.Y5(Lt, ht.names.crouchingHandler), ht.Y5(Lt, "stepSoundOnWalk"), ht.Y5(Lt, "wa … [truncated]
+           const Rt = ht.btt(Lt);
+           Rt.alwaysApplyHorizFriction = !0, Rt.ET = 0;
+           const bt = ht.WAt(tt.camera.ctt),
```

#### 2432. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19285` → after: `L18835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18835) · [Before (L19285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19285)

```diff
-           PP.camera.PJP = () => GP.PJP();
+           tt.camera.Tpt = () => Ut.Tpt();
```

#### 2433. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19287-L19288` → after: `L18837-L18838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18837-L18838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18837-L18838) · [Before (L19287-L19288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19287-L19288)

```diff
-             wP = (JP, RP, AP) => PP.dg.yPP(JP, RP, AP);
-           SP.CsP = (JP, fP, sP) => {
+             et = (pt, ht, Lt) => tt.Zm.dtt(pt, ht, Lt);
+           bt.vAt = (pt, Rt, At) => {
```

#### 2434. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19290-L19295` → after: `L18840-L18845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18840-L18845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18840-L18845) · [Before (L19290-L19295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19290-L19295)

```diff
-             const SP = RP.JsP(AP).ridingVehicleEId;
-             if (SP && !RP.xfP(AP, RP.names.eT)) {
-               const sP = RP.FPP(AP),
-                 GP = fP ? sP.sJP : sP.position,
-                 IP = fP ? PP.tj : YJ;
-               lP[0] = GP[0] + IP[0], lP[1] = GP[1] + IP[1] + PP.bloxd.getLifeformEyeHeight(AP), lP[2] = GP[2] + IP[2], aP(JP, RP.JsP(AP).meshOffset, PP.bloxd.getEntityHeading(SP, fP), lP, wP)
+             const bt = ht.zRt(Lt).ridingVehicleEId;
+             if (bt && !ht.TRt(Lt, ht.names.eC)) {
+               const At = ht.Ett(Lt),
+                 Ut = Rt ? At.ipt : At.position,
+                 kt = Rt ? tt.tO : jp;
+               Gt[0] = Ut[0] + kt[0], Gt[1] = Ut[1] + kt[1] + tt.bloxd.getLifeformEyeHeight(Lt), Gt[2] = Ut[2] + kt[2], Mt(pt, ht.zRt(Lt).meshOffset, tt.bloxd.getEntityHeading(bt, Rt), Gt, et)
```

#### 2435. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19298` → after: `L18848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18848) · [Before (L19298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19298)

```diff
-             (0, gP.tickMovementInputsPrePhysics)(PP, JP), RP.xfP(AP, RP.names.eT) || (0, jP.tickMovementPrePhysics)(PP, JP)
+             (0, mt.tickMovementInputsPrePhysics)(tt, pt), ht.TRt(Lt, ht.names.eC) || (0, Tt.tickMovementPrePhysics)(tt, pt)
```

#### 2436. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19304` → after: `L18854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18854) · [Before (L19304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19304)

```diff
-             GP.reset(), FP().set(fP.Yp, 0, 0, 0), FP().set(fP.q_, 0, 0, 0), FP().set(fP.e_, 0, 0, 0), PP.bloxd.takeHeldPlayerBodySize(AP), RP.tgP(AP, RP.names.movement), RP.tgP(AP, RP.names.moveState);
+             Ut.reset(), Ft().set(Rt.sK, 0, 0, 0), Ft().set(Rt.N_, 0, 0, 0), Ft().set(Rt.x_, 0, 0, 0), tt.bloxd.takeHeldPlayerBodySize(Lt), ht.wmt(Lt, ht.names.movement), ht.wmt(Lt, ht.names.moveState);
```

#### 2437. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19308-L19309` → after: `L18858-L18859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18858-L18859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18858-L18859) · [Before (L19308-L19309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19308-L19309)

```diff
-                   WU: JP,
-                   ISP: fP,
+                   dJ: pt,
+                   Ubt: Rt,
```

#### 2438. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19316-L19318` → after: `L18866-L18868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18866-L18868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18866-L18868) · [Before (L19316-L19318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19316-L19318)

```diff
-               if (RP.tgP(AP, PP, {
-                   WU: JP,
-                   ISP: fP,
+               if (ht.wmt(Lt, tt, {
+                   dJ: pt,
+                   Ubt: Rt,
```

#### 2439. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19321-L19323` → after: `L18871-L18873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18871-L18873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18871-L18873) · [Before (L19321-L19323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19321-L19323)

```diff
-                 }), RP.tgP(AP, "animator", {
-                   WU: JP,
-                   ISP: fP,
+                 }), ht.wmt(Lt, "animator", {
+                   dJ: pt,
+                   Ubt: Rt,
```

#### 2440. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19325` → after: `L18875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18875) · [Before (L19325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19325)

```diff
-                 }), RP.xfP(AP, "rigAnimation")) {
+                 }), ht.TRt(Lt, "rigAnimation")) {
```

#### 2441. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19329` → after: `L18879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18879) · [Before (L19329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19329)

```diff
-                 RP.tgP(AP, "rigAnimation", {
+                 ht.wmt(Lt, "rigAnimation", {
```

#### 2442. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19331` → after: `L18881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18881) · [Before (L19331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19331)

```diff
-                   WU: JP
+                   dJ: pt
```

#### 2443. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19335-L19336` → after: `L18885-L18886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18885-L18886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18885-L18886) · [Before (L19335-L19336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19335-L19336)

```diff
-             RP.tgP(AP, RP.names.meshAttachments)
-           })), RP.oV(AP, RP.names.cameraShake), RP.oV(AP, "forcedCameraTransition"),
+             ht.wmt(Lt, ht.names.meshAttachments)
+           })), ht.Y5(Lt, ht.names.cameraShake), ht.Y5(Lt, "forcedCameraTransition"),
```

#### 2444. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19338-L19340` → after: `L18888-L18890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18888-L18890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18888-L18890) · [Before (L19338-L19340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19338-L19340)

```diff
-               const JP = PP.gM;
-               kP.b.subscribe("useInventory", (RP => {
-                 if (!0 === RP && !PP.pY.SsP(JP)) {
+               const pt = tt.LJ;
+               nt.d.subscribe("useInventory", (ht => {
+                 if (!0 === ht && !tt.fC.JRt(pt)) {
```

#### 2445. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19342-L19343` → after: `L18892-L18893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18892-L18893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18892-L18893) · [Before (L19342-L19343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19342-L19343)

```diff
-                     const AP = PP.pY.AsP(JP);
-                     qP.m.lg("updatedInventory", AP.getItems())
+                     const Lt = tt.fC.ERt(pt);
+                     vt.m.bm("updatedInventory", Lt.getItems())
```

#### 2446. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19345` → after: `L18895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18895) · [Before (L19345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19345)

```diff
-                   PP.pY.oV(JP, PP.pY.names.inventory, {
+                   tt.fC.Y5(pt, tt.fC.names.inventory, {
```

#### 2447. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19348-L19351` → after: `L18898-L18901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18898-L18901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18898-L18901) · [Before (L19348-L19351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19348-L19351)

```diff
-                   }), PP.pY.ssP(PP.gM).inCreative = PP.HZ.creative, qP.m.lg("playerInventoryComponentChanged")
-                 }!1 === RP && PP.pY.SsP(JP) && (PP.pY.cV(JP, PP.pY.names.inventory), qP.m.lg("playerInventoryComponentChanged"))
-               })), kP.b.subscribe("creative", (RP => {
-                 PP.pY.xfP(JP, "inventory") && (PP.pY.ssP(PP.gM).inCreative = RP)
+                   }), tt.fC.SRt(tt.LJ).inCreative = tt.uB.creative, vt.m.bm("playerInventoryComponentChanged")
+                 }!1 === ht && tt.fC.JRt(pt) && (tt.fC.B5(pt, tt.fC.names.inventory), vt.m.bm("playerInventoryComponentChanged"))
+               })), nt.d.subscribe("creative", (ht => {
+                 tt.fC.TRt(pt, "inventory") && (tt.fC.SRt(tt.LJ).inCreative = ht)
```

#### 2448. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19353` → after: `L18903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18903) · [Before (L19353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19353)

```diff
-                 PP.pY.SsP(JP) && PP.pY.cV(JP, PP.pY.names.inventory)
+                 tt.fC.JRt(pt) && tt.fC.B5(pt, tt.fC.names.inventory)
```

#### 2449. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19361` → after: `L18911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18911) · [Before (L19361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19361)

```diff
-               pY: AP
+               fC: Lt
```

#### 2450. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19363` → after: `L18913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18913) · [Before (L19363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19363)

```diff
-           kP.b.subscribe("numClosestPlayersVisible", (RP => {
+           nt.d.subscribe("numClosestPlayersVisible", (ht => {
```

#### 2451. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19366-L19367` → after: `L18916-L18917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18916-L18917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18916-L18917) · [Before (L19366-L19367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19366-L19367)

```diff
-               const JP = PP.pY.YV("genericLifeformState");
-               for (const PP of JP) PP.meshEnabledCombinator.removeBoolean("closestVisibleX"), AP.getState(PP.rV, AP.names.kg).enabledCombinator.removeBoolean("closestVisibleX")
+               const pt = tt.fC.o5("genericLifeformState");
+               for (const tt of pt) tt.meshEnabledCombinator.removeBoolean("closestVisibleX"), Lt.getState(tt.I5, Lt.names.Fm).enabledCombinator.removeBoolean("closestVisibleX")
```

#### 2452. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19378` → after: `L18928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18928) · [Before (L19378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19378)

```diff
-             const GP = AP.YH(PP.gM);
+             const Ut = Lt.EY(tt.LJ);
```

#### 2453. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19380` → after: `L18930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18930) · [Before (L19380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19380)

```diff
-             const lP = AP.YV("genericLifeformState");
+             const Gt = Lt.o5("genericLifeformState");
```

#### 2454. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19382` → after: `L18932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18932) · [Before (L19382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19382)

```diff
-             RP.length = lP.length, RP.sort(((PP, JP) => FP().qS(AP.YH(PP.rV), GP) - FP().qS(AP.YH(JP.rV), GP)));
+             ht.length = Gt.length, ht.sort(((tt, pt) => Ft().ub(Lt.EY(tt.I5), Ut) - Ft().ub(Lt.EY(pt.I5), Ut)));
```

#### 2455. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19384` → after: `L18934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18934) · [Before (L19384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19384)

```diff
-             for (const fP of RP) fP.rV !== PP.gM && (wP < JP ? (fP.meshEnabledCombinator.setBooleanType("closestVisibleX", !0), AP.getState(fP.rV, AP.names.kg).enabledCombinator.setBooleanType("closestVisibleX", !0), wP++) : (fP.meshEnabledCombinator.setBooleanType("closestVisibl … [truncated]
+             for (const Rt of ht) Rt.I5 !== tt.LJ && (et < pt ? (Rt.meshEnabledCombinator.setBooleanType("closestVisibleX", !0), Lt.getState(Rt.I5, Lt.names.Fm).enabledCombinator.setBooleanType("closestVisibleX", !0), et++) : (Rt.meshEnabledCombinator.setBooleanType("closestVisibl … [truncated]
```

#### 2456. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19386-L19388` → after: `L18936-L18938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18936-L18938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18936-L18938) · [Before (L19386-L19388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19386-L19388)

```diff
-           PP.on("cg", (function(JP) {
-             const RP = AP.YH(PP.gM),
-               GP = FP().qS(RP, fP);
+           tt.on("Pm", (function(pt) {
+             const ht = Lt.EY(tt.LJ),
+               Ut = Ft().ub(ht, Rt);
```

#### 2457. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19418` → after: `L18968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18968) · [Before (L19418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19418)

```diff
-         GP = null !== (RP = SP.meshMetadata.lifeformTypeForModelOverride) && void 0 !== RP ? RP : PP,
+         Ut = null !== (ht = bt.meshMetadata.lifeformTypeForModelOverride) && void 0 !== ht ? ht : tt,
```

#### 2458. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19422-L19423` → after: `L18972-L18973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18972-L18973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18972-L18973) · [Before (L19422-L19423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19422-L19423)

```diff
-         for (const PP of zP.b) lP.push(pP.f[PP][(0, xP.b)(PP)].atlasIdx);
-         wP = LP.h
+         for (const tt of ft.e) Gt.push(Kt.d[tt][(0, it.d)(tt)].atlasIdx);
+         et = qt.e
```

#### 2459. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19437` → after: `L18987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18987) · [Before (L19437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19437)

```diff
-         } = (0, wJ.b)(PP), AP = (0, NP.f)() || !1, fP = null !== (JP = RP.lifeformTypeForModelOverride) && void 0 !== JP ? JP : PP, sP = AP ? eP.c.getModel(`${fP}_Model`, KP.h.LIFEFORM) : null, SP = sP && !sP.notFound;
+         } = (0, kp.b)(tt), Lt = (0, Pt.g)() || !1, Rt = null !== (pt = ht.lifeformTypeForModelOverride) && void 0 !== pt ? pt : tt, At = Lt ? Zt.b.getModel(`${Rt}_Model`, Nt.d.LIFEFORM) : null, bt = At && !At.notFound;
```

#### 2460. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19440-L19443` → after: `L18990-L18993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18990-L18993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18990-L18993) · [Before (L19440-L19443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19440-L19443)

```diff
-           const PP = SP ? KP.k.LIFEFORM_ATLAS : KP.k.PLAYER_ASSET;
-           GP = eP.c.getTexture("Player_Atlas", PP).url
-         } else GP = eP.c.getTexture(`${PP}_Atlas`, KP.k.LIFEFORM_ATLAS).url;
-         let lP = SP ? sP.url : (0, VP.l)(fP, `${fP}_Model.glb`);
+           const tt = bt ? Nt.g.LIFEFORM_ATLAS : Nt.g.PLAYER_ASSET;
+           Ut = Zt.b.getTexture("Player_Atlas", tt).url
+         } else Ut = Zt.b.getTexture(`${tt}_Atlas`, Nt.g.LIFEFORM_ATLAS).url;
+         let Gt = bt ? At.url : (0, St.r)(Rt, `${Rt}_Model.glb`);
```

#### 2461. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19445` → after: `L18995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18995) · [Before (L19445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19445)

```diff
-         const wP = (0, nP.e)(fP),
+         const et = (0, Qt.b)(Rt),
```

#### 2462. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19449` → after: `L18999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R18999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L18999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L18999) · [Before (L19449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19449)

```diff
-               AP = (0, VP.l)(PP, `${PP}${CP}`)
+               Lt = (0, St.r)(tt, `${tt}${Ht}`)
```

#### 2463. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19453-L19459` → after: `L19003-L19009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19003-L19009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19003-L19009) · [Before (L19453-L19459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19453-L19459)

```diff
-             const fP = (0, QP.i)(AP);
-             if (!fP) return console.error(`Pre-reconstructed GLB for ${PP} is no longer base64-inlined - cannot verify its build hash. Falling back to runtime reconstruction.`), null;
-             const sP = (0, QP.i)(JP);
-             if (!sP) return console.error(`GLB for ${PP} is no longer base64-inlined - cannot verify the pre-reconstructed build hash. Falling back to runtime reconstruction.`), null;
-             const SP = (0, QP.c)(fP.base64),
-               GP = (0, BP.m)(RP, sP.base64);
-             if ((0, BP.H)(SP) !== GP) return console.error(`Stale pre-reconstructed model for ${PP} - re-run \`npm run buildMeshes\`. Falling back to runtime reconstruction.`), null;
+             const Rt = (0, xt.m)(Lt);
+             if (!Rt) return console.error(`Pre-reconstructed GLB for ${tt} is no longer base64-inlined - cannot verify its build hash. Falling back to runtime reconstruction.`), null;
+             const At = (0, xt.m)(pt);
+             if (!At) return console.error(`GLB for ${tt} is no longer base64-inlined - cannot verify the pre-reconstructed build hash. Falling back to runtime reconstruction.`), null;
+             const bt = (0, xt.e)(Rt.base64),
+               Ut = (0, wt.k)(ht, At.base64);
+             if ((0, wt.H)(bt) !== Ut) return console.error(`Stale pre-reconstructed model for ${tt} - re-run \`npm run buildMeshes\`. Falling back to runtime reconstruction.`), null;
```

#### 2464. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19468` → after: `L19018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19018) · [Before (L19468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19468)

```diff
-       await (0, HJ.r)(`lifeform ${PP} materials`);
+       await (0, Ip.u)(`lifeform ${tt} materials`);
```

#### 2465. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19479` → after: `L19029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19029) · [Before (L19479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19479)

```diff
-       if (!(0, dP.J)(SP.getArmourMetadata)) {
+       if (!(0, yt.I)(bt.getArmourMetadata)) {
```

#### 2466. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19486` → after: `L19036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19036) · [Before (L19486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19486)

```diff
-           return (0, sJ.d)({
+           return (0, bp.e)({
```

#### 2467. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19488` → after: `L19038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19038) · [Before (L19488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19488)

```diff
-             Rp: RP,
+             bK: ht,
```

#### 2468. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19490` → after: `L19040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19040) · [Before (L19490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19490)

```diff
-               transparencyMode: IJ.d.MATERIAL_OPAQUE,
+               transparencyMode: mp.b.MATERIAL_OPAQUE,
```

#### 2469. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19495` → after: `L19045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19045) · [Before (L19495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19495)

```diff
-                 samplingMode: jJ.d.nearest,
+                 samplingMode: Op.g.nearest,
```

#### 2470. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19505` → after: `L19055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19055) · [Before (L19505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19505)

```diff
-               (0, vJ.s)(PP, RJ.c, {
+               (0, rp.m)(tt, Lp.e, {
```

#### 2471. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19507` → after: `L19057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19057) · [Before (L19507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19507)

```diff
-               }), (0, JJ.b)(PP, (0, MP.h)().og), (0, fJ.e)(PP), (0, vJ.s)(PP, AJ.e), (0, vJ.O)(PP)
+               }), (0, hp.c)(tt, (0, Vt.d)().Wm), (0, Ap.d)(tt), (0, rp.m)(tt, Rp.h), (0, rp.H)(tt)
```

#### 2472. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19511` → after: `L19061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19061) · [Before (L19511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19511)

```diff
-         }(`${PP}ArmourMaterial`, RP, JP), YP = RP.textureOffsets, iP = RP.isArmourVisibleByDefault
+         }(`${tt}ArmourMaterial`, ht, pt), Ct = ht.textureOffsets, jt = ht.isArmourVisibleByDefault
```

#### 2473. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19513` → after: `L19063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19063) · [Before (L19513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19513)

```diff
-       const WP = (0, nP.e)(GP);
+       const lt = (0, Qt.b)(Ut);
```

#### 2474. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19515` → after: `L19065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19065) · [Before (L19515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19515)

```diff
-         const fP = await (0, SJ.f)(RP, AP, {}).catch((PP => (console.error(`Failed to parse pre-reconstructed model for ${JP} - falling back to runtime reconstruction.`, PP, ...null !== PP && void 0 !== PP && PP.innerError ? [PP.innerError] : []), null)));
+         const Rt = await (0, Up.h)(ht, Lt, {}).catch((tt => (console.error(`Failed to parse pre-reconstructed model for ${pt} - falling back to runtime reconstruction.`, tt, ...null !== tt && void 0 !== tt && tt.innerError ? [tt.innerError] : []), null)));
```

#### 2475. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19517-L19519` → after: `L19067-L19069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19067-L19069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19067-L19069) · [Before (L19517-L19519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19517-L19519)

```diff
-         await (0, HJ.r)(`lifeform ${PP} model`), fP.addAllToScene();
-         const sP = (0, lJ.f)(fP, AP);
-         if (!sP) return fP.dispose(), console.error(`Corrupt pre-reconstructed model for ${JP} (no __root__) - falling back to runtime reconstruction.`), null;
+         await (0, Ip.u)(`lifeform ${tt} model`), Rt.addAllToScene();
+         const At = (0, ep.j)(Rt, Lt);
+         if (!At) return Rt.dispose(), console.error(`Corrupt pre-reconstructed model for ${pt} (no __root__) - falling back to runtime reconstruction.`), null;
```

#### 2476. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19523` → after: `L19073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19073) · [Before (L19523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19523)

```diff
-         const RP = await (0, SJ.f)("", JP, {
+         const ht = await (0, Up.h)("", pt, {
```

#### 2477. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19526` → after: `L19076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19076) · [Before (L19526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19526)

```diff
-         await (0, HJ.r)(`lifeform ${PP} model`), mP = WP ? lJ.e.reconstructModel(RP, WP.reconstructionSchema, JP, gP) : {
+         await (0, Ip.u)(`lifeform ${tt} model`), Xt = lt ? ep.g.reconstructModel(ht, lt.reconstructionSchema, pt, mt) : {
```

#### 2478. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19531-L19532` → after: `L19081-L19082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19081-L19082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19081-L19082) · [Before (L19531-L19532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19531-L19532)

```diff
-       await (0, HJ.r)(`lifeform ${PP} meshes`);
-       const OP = (0, MP.h)(),
+       await (0, Ip.u)(`lifeform ${tt} meshes`);
+       const st = (0, Vt.d)(),
```

#### 2479. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19534` → after: `L19084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19084) · [Before (L19534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19534)

```diff
-           og: rP
+           Wm: dt
```

#### 2480. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19536-L19537` → after: `L19086-L19087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19086-L19087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19086-L19087) · [Before (L19536-L19537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19536-L19537)

```diff
-         XP = rP.aU,
-         oP = sP || !rP.jz;
+         Wt = dt.QJ,
+         ut = At || !dt.ff;
```

#### 2481. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19540-L19541` → after: `L19090-L19091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19090-L19091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19090-L19091) · [Before (L19540-L19541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19540-L19541)

```diff
-         const PP = (0, VP.j)(fP) ? aP : null !== (cP = null !== vP && void 0 !== vP && vP.includes(fP.name) ? hP : null) && void 0 !== cP ? cP : TP;
-         PP && oP && (sP ? JP.JGP(fP, !1) : rP.yV(fP)), (0, BP.x)(fP) || (0, BP.F)(fP, 1 / 512), fP.KU(), fP.material = PP, fP.sideOrientation = IJ.d.CounterClockWiseSideOrientation, (0, gJ.f)(fP) ? null !== yP && void 0 !== yP && yP.includes(fP.name) && (fP.noSunShadowVertices =  … [truncated]
+         const tt = (0, St.j)(Rt) ? Mt : null !== (gt = null !== Ot && void 0 !== Ot && Ot.includes(Rt.name) ? Dt : null) && void 0 !== gt ? gt : Bt;
+         tt && ut && (At ? pt.LUt(Rt, !1) : dt.HJ(Rt)), (0, wt.s)(Rt) || (0, wt.D)(Rt, 1 / 512), Rt.WJ(), Rt.material = tt, Rt.sideOrientation = mp.b.CounterClockWiseSideOrientation, (0, Tp.h)(Rt) ? null !== rt && void 0 !== rt && rt.includes(Rt.name) && (Rt.noSunShadowVertices =  … [truncated]
```

#### 2482. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19544` → after: `L19094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19094) · [Before (L19544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19544)

```diff
-         ((0, gJ.f)(fP) ? !fP.material : !fP.YM().meshes.includes(fP)) && 0 === fP.getChildMeshes().length && fP.lD(!1)
+         ((0, Tp.h)(Rt) ? !Rt.material : !Rt.bJ().meshes.includes(Rt)) && 0 === Rt.getChildMeshes().length && Rt.RD(!1)
```

#### 2483. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19550` → after: `L19100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19100) · [Before (L19550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19550)

```diff
-           "ArmLeftMesh" === zP.name && zP.translate(fP.Cy.LeftReadOnly, PP), "ArmRightMesh" === zP.name && zP.translate(fP.Cy.RightReadOnly, PP), "HeadMesh" === zP.name && zP.translate(fP.Cy.DownReadOnly, PP), "LegLeftMesh" === zP.name && zP.translate(fP.Cy.UpReadOnly, PP), "LegR … [truncated]
+           "ArmLeftMesh" === ft.name && ft.translate(Rt.ar.LeftReadOnly, tt), "ArmRightMesh" === ft.name && ft.translate(Rt.ar.RightReadOnly, tt), "HeadMesh" === ft.name && ft.translate(Rt.ar.DownReadOnly, tt), "LegLeftMesh" === ft.name && ft.translate(Rt.ar.UpReadOnly, tt), "LegR … [truncated]
```

#### 2484. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19557` → after: `L19107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19107) · [Before (L19557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19557)

```diff
-         for (const fP of qP) fP.material && rP.yV(fP);
+         for (const Rt of vt) Rt.material && dt.HJ(Rt);
```

#### 2485. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19559-L19560` → after: `L19109-L19110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19109-L19110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19109-L19110) · [Before (L19559-L19560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19559-L19560)

```diff
-         const PP = (0, VP.l)("Player", "cape_cuboid_18_12.glb").replace("model/gltf-binary;", ""),
-           RP = await (0, SJ.d)("", JP, {
+         const tt = (0, St.r)("Player", "cape_cuboid_18_12.glb").replace("model/gltf-binary;", ""),
+           ht = await (0, Up.e)("", pt, {
```

#### 2486. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19566-L19568` → after: `L19116-L19118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19116-L19118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19116-L19118) · [Before (L19566-L19568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19566-L19568)

```diff
-           } = JP.yE();
-           if (fP.Cy.DistanceSquared(PP.minimum, PP.maximum)) {
-             (0, BP.x)(JP) || (0, BP.F)(JP, 1 / 128), JP.name = "Cape", JP.rg = JP.rg.scale(.12), JP.sp = !1, FP = JP;
+           } = pt.I6();
+           if (Rt.ar.DistanceSquared(tt.minimum, tt.maximum)) {
+             (0, wt.s)(pt) || (0, wt.D)(pt, 1 / 128), pt.name = "Cape", pt.sm = pt.sm.scale(.12), pt.GK = !1, Ft = pt;
```

#### 2487. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19575` → after: `L19125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19125) · [Before (L19575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19575)

```diff
-           Rp: JP,
+           bK: pt,
```

#### 2488. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19581` → after: `L19131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19131) · [Before (L19581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19581)

```diff
-           meshGroupsWithDifferentAtlases: Object.fromEntries(Object.entries(null !== (AP = SP.meshMetadata.meshGroupsWithDifferentAtlases) && void 0 !== AP ? AP : {}).map((JP => {
+           meshGroupsWithDifferentAtlases: Object.fromEntries(Object.entries(null !== (Lt = bt.meshMetadata.meshGroupsWithDifferentAtlases) && void 0 !== Lt ? Lt : {}).map((pt => {
```

#### 2489. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19584` → after: `L19134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19134) · [Before (L19584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19584)

```diff
-               numTexturesInAtlas: "default" === AP.numTexturesInAtlas ? "Player" === GP ? wP : ZP.o[PP].length : AP.numTexturesInAtlas
+               numTexturesInAtlas: "default" === Lt.numTexturesInAtlas ? "Player" === Ut ? et : It.o[tt].length : Lt.numTexturesInAtlas
```

#### 2490. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19588` → after: `L19138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19138) · [Before (L19588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19588)

```diff
-         tP = sP ? `${PP}Preview` : PP;
+         zt = At ? `${tt}Preview` : tt;
```

#### 2491. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19614` → after: `L19164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19164) · [Before (L19614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19614)

```diff
-       }), XP.setPickableForType(tP, !sP), XP.setCullableForType(tP, !sP), (0, GJ.t)(kP), {
+       }), Wt.setPickableForType(zt, !At), Wt.setCullableForType(zt, !At), (0, Gp.o)(nt), {
```

#### 2492. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19622-L19624` → after: `L19172-L19174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19172-L19174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19172-L19174) · [Before (L19622-L19624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19622-L19624)

```diff
-       return (0, sJ.d)({
-         name: `${PP}SpriteSheet${sP?"":"WithVisibleBackFaces"}`,
-         Rp: JP,
+       return (0, bp.e)({
+         name: `${tt}SpriteSheet${At?"":"WithVisibleBackFaces"}`,
+         bK: pt,
```

#### 2493. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19632` → after: `L19182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19182) · [Before (L19632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19632)

```diff
-             samplingMode: jJ.d.nearest
+             samplingMode: Op.g.nearest
```

#### 2494. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19643` → after: `L19193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19193) · [Before (L19643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19643)

```diff
-           (0, uP.e)(PP, AP, AP, fP), (0, vJ.s)(PP, PJ.e), (0, JJ.b)(PP, (0, MP.h)().og), (0, fJ.e)(PP), (0, vJ.O)(PP)
+           (0, tp.d)(tt, Lt, Lt, Rt), (0, rp.m)(tt, pp.b), (0, hp.c)(tt, (0, Vt.d)().Wm), (0, Ap.d)(tt), (0, rp.H)(tt)
```

#### 2495. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19653-L19655` → after: `L19203-L19205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19203-L19205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19203-L19205) · [Before (L19653-L19655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19653-L19655)

```diff
-       const sP = (0, MP.h)().og.aU,
-         SP = fP ? `${PP}Preview` : PP;
-       if (!sP.hasType(SP)) throw new Error(`Thin instance manager not set up for ${PP}`);
+       const At = (0, Vt.d)().Wm.QJ,
+         bt = Rt ? `${tt}Preview` : tt;
+       if (!At.hasType(bt)) throw new Error(`Thin instance manager not set up for ${tt}`);
```

#### 2496. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19657` → after: `L19207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19207) · [Before (L19657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19657)

```diff
-       RP && sP.lD(GP, !0);
+       ht && At.RD(Ut, !0);
```

#### 2497. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19661` → after: `L19211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19211) · [Before (L19661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19661)

```diff
-       return sP.setGroupEnabled(GP, "armour", lP), lP && sP.setGroup(GP, "armour", "aArmourTint", 1, 1, 1, 0), ZJ[PP].meshApi.updateMeshOverlayColour(GP, new AP.c(0, 0, 0, 0)), ZJ[PP].meshApi.updateMeshLightLevels(GP, yJ.d), sP.getScale(GP).scaleInPlace(JP), sP.setDirty(GP, 0), G … [truncated]
+       return At.setGroupEnabled(Ut, "armour", Gt), Gt && At.setGroup(Ut, "armour", "aArmourTint", 1, 1, 1, 0), Qp[tt].meshApi.updateMeshOverlayColour(Ut, new Lt.d(0, 0, 0, 0)), Qp[tt].meshApi.updateMeshLightLevels(Ut, fp.e), At.getScale(Ut).scaleInPlace(pt), At.setDirty(Ut, 0), U … [truncated]
```

#### 2498. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19668` → after: `L19218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19218) · [Before (L19668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19668)

```diff
-         pY: nP
+         fC: Qt
```

#### 2499. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19671` → after: `L19221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19221) · [Before (L19671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19671)

```diff
-       } = (0, wJ.b)(PP), TP = JP.og.aU, hP = aJ(PP), aP = TP.hSP(hP, 0);
+       } = (0, kp.b)(tt), Bt = pt.Wm.QJ, Dt = Cp(tt), Mt = Bt.Bbt(Dt, 0);
```

#### 2500. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19673` → after: `L19223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19223) · [Before (L19673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19673)

```diff
-       "humanoidMesh" === DP.type ? (YP = iP.m, XP = iP.i) : (YP = iP.g, XP = iP.f), nP.oV(RP, nP.names.moveState), nP.oV(RP, "genericLifeformState"), nP.oV(RP, "genericLifeform", {
+       "humanoidMesh" === Yt.type ? (Ct = jt.t, Wt = jt.p) : (Ct = jt.h, Wt = jt.f), Qt.Y5(ht, Qt.names.moveState), Qt.Y5(ht, "genericLifeformState"), Qt.Y5(ht, "genericLifeform", {
```

#### 2501. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19675-L19677` → after: `L19225-L19227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19225-L19227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19225-L19227) · [Before (L19675-L19677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19675-L19677)

```diff
-           WU: hP,
-           ISP: aP
-         }), nP.oV(RP, "XT"), nP.oV(RP, "meshRotation", {
+           dJ: Dt,
+           Ubt: Mt
+         }), Qt.Y5(ht, "bC"), Qt.Y5(ht, "meshRotation", {
```

#### 2502. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19683` → after: `L19233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19233) · [Before (L19683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19683)

```diff
-           modelYRotationOffset: null !== (fP = DP.modelYRotationOffset) && void 0 !== fP ? fP : 0
+           modelYRotationOffset: null !== (Rt = Yt.modelYRotationOffset) && void 0 !== Rt ? Rt : 0
```

#### 2503. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19686` → after: `L19236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19236) · [Before (L19686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19686)

```diff
-           const RP = PP.pY.DsP(JP),
+           const ht = tt.fC.KAt(pt),
```

#### 2504. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19688` → after: `L19238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19238) · [Before (L19688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19688)

```diff
-             fP = PP.HZ.showPlayersInUnloadedChunks || !1;
+             Rt = tt.uB.showPlayersInUnloadedChunks || !1;
```

#### 2505. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19692` → after: `L19242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19242) · [Before (L19692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19692)

```diff
-           PP.pY.oV(JP, "inLoadedChunk", {
+           tt.fC.Y5(pt, "inLoadedChunk", {
```

#### 2506. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19694` → after: `L19244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19244) · [Before (L19694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19694)

```diff
-               sP = fP, SP || (AP.setBooleanType("inLoadedChunk", fP), JP !== PP.gM && (RP.isLifeformMeshEnabled = fP))
+               At = Rt, bt || (Lt.setBooleanType("inLoadedChunk", Rt), pt !== tt.LJ && (ht.isLifeformMeshEnabled = Rt))
```

#### 2507. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19697-L19698` → after: `L19247-L19248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19247-L19248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19247-L19248) · [Before (L19697-L19698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19697-L19698)

```diff
-           const GP = kP.b.subscribe("showPlayersInUnloadedChunks", (fP => {
-               SP = fP, SP ? (AP.setBooleanType("inLoadedChunk", !0), RP.isLifeformMeshEnabled = !0) : (AP.setBooleanType("inLoadedChunk", sP), JP !== PP.gM && (RP.isLifeformMeshEnabled = sP))
+           const Ut = nt.d.subscribe("showPlayersInUnloadedChunks", (Rt => {
+               bt = Rt, bt ? (Lt.setBooleanType("inLoadedChunk", !0), ht.isLifeformMeshEnabled = !0) : (Lt.setBooleanType("inLoadedChunk", At), pt !== tt.LJ && (ht.isLifeformMeshEnabled = At))
```

#### 2508. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19700` → after: `L19250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19250) · [Before (L19700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19700)

```diff
-             lP = qP.m.subscribe(`lifeformDisposed|${JP}`, (() => {
+             Gt = vt.m.subscribe(`lifeformDisposed|${pt}`, (() => {
```

#### 2509. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19703-L19705` → after: `L19253-L19255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19253-L19255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19253-L19255) · [Before (L19703-L19705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19703-L19705)

```diff
-         }(JP, RP), nP.oV(RP, "updateWalkingState", {
-           WU: hP,
-           ISP: aP,
+         }(pt, ht), Qt.Y5(ht, "updateWalkingState", {
+           dJ: Dt,
+           Ubt: Mt,
```

#### 2510. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19707-L19716` → after: `L19257-L19266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19257-L19266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19257-L19266) · [Before (L19707-L19716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19707-L19716)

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
+         }), Qt.Y5(ht, Qt.names[Yt.type], {
+           dJ: Dt,
+           Ubt: Mt,
+           heldItemPositionParams: null !== (At = Yt.heldItemPositionParams) && void 0 !== At ? At : {},
+           maxWalkingAngleOverride: null !== (mt = Yt.walkingLegSwingAngle) && void 0 !== mt ? mt : null
+         }), Qt.Y5(ht, "animator", {
+           dJ: Dt,
+           Ubt: Mt,
+           modelLifeformType: null !== (Tt = Yt.lifeformTypeForModelOverride) && void 0 !== Tt ? Tt : tt
+         }), op.g.hasAnimation(tt) && Qt.Y5(ht, "rigAnimation", {
```

#### 2511. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19718` → after: `L19268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19268) · [Before (L19718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19718)

```diff
-           WU: hP
+           dJ: Dt
```

#### 2512. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19722-L19723` → after: `L19272-L19273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19272-L19273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19272-L19273) · [Before (L19722-L19723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19722-L19723)

```diff
-             pY: AP
-           } = JP, fP = (0, wJ.b)(PP), sP = AP.DsP(RP), lP = AP.getState(RP, AP.names.kg);
+             fC: Lt
+           } = pt, Rt = (0, kp.b)(tt), At = Lt.KAt(ht), Gt = Lt.getState(ht, Lt.names.Fm);
```

#### 2513. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19726` → after: `L19276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19276) · [Before (L19726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19726)

```diff
-               sP.meshEnabledCombinator.setBooleanType(PP, JP), AP.getState(RP, AP.names.kg).enabledCombinator.setBooleanType(PP, JP)
+               At.meshEnabledCombinator.setBooleanType(tt, pt), Lt.getState(ht, Lt.names.Fm).enabledCombinator.setBooleanType(tt, pt)
```

#### 2514. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19731` → after: `L19281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19281) · [Before (L19731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19731)

```diff
-                 JP.og.aU.setVisibility(sP.WU, PP)
+                 pt.Wm.QJ.setVisibility(At.dJ, tt)
```

#### 2515. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19733` → after: `L19283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19283) · [Before (L19733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19733)

```diff
-               const GP = (0, MP.d)().getFollowingEntities(RP);
+               const Ut = (0, Vt.b)().getFollowingEntities(ht);
```

#### 2516. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19735` → after: `L19285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19285) · [Before (L19735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19735)

```diff
-                 const fP = AP.tfP(RP);
+                 const Rt = Lt.NRt(ht);
```

#### 2517. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19738` → after: `L19288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19288) · [Before (L19738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19738)

```diff
-                     WU: RP
+                     dJ: ht
```

#### 2518. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19741-L19742` → after: `L19291-L19292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19291-L19292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19291-L19292) · [Before (L19741-L19742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19741-L19742)

```diff
-                     JP.og.aU.lD(RP, PP)
-                   } else fP.mesh.name !== rP.d.SKYBOX && (fP.mesh.isVisible = PP)
+                     pt.Wm.QJ.RD(ht, tt)
+                   } else Rt.mesh.name !== dt.e.SKYBOX && (Rt.mesh.isVisible = tt)
```

#### 2519. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19745` → after: `L19295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19295) · [Before (L19745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19745)

```diff
-               AP.getState(RP, AP.names.kg).enabledCombinator.setBooleanType("visible", PP)
+               Lt.getState(ht, Lt.names.Fm).enabledCombinator.setBooleanType("visible", tt)
```

#### 2520. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19748-L19749` → after: `L19298-L19299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19298-L19299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19298-L19299) · [Before (L19748-L19749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19748-L19749)

```diff
-               const sP = (0, GP.b)("meshScaling", AP),
-                 lP = JP.pY.getState((0, SP.b)(RP), fP.meshMetadata.type);
+               const At = (0, Ut.e)("meshScaling", Lt),
+                 Gt = pt.fC.getState((0, bt.b)(ht), Rt.meshMetadata.type);
```

#### 2521. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19751` → after: `L19301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19301) · [Before (L19751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19751)

```diff
-               const wP = (0, MP.h)().og.aU,
+               const et = (0, Vt.d)().Wm.QJ,
```

#### 2522. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19753` → after: `L19303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19303) · [Before (L19753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19753)

```diff
-                   WU: IP
+                   dJ: kt
```

#### 2523. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19756` → after: `L19306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19306) · [Before (L19756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19756)

```diff
-               const gP = JP.pY.getState((0, SP.b)(RP), "animator"),
+               const mt = pt.fC.getState((0, bt.b)(ht), "animator"),
```

#### 2524. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19758` → after: `L19308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19308) · [Before (L19758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19758)

```diff
-                 yP = jP ? vP.h : wP.getNodeNames(IP);
+                 rt = Tt ? Ot.k : et.getNodeNames(kt);
```

#### 2525. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19763` → after: `L19313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19313) · [Before (L19763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19763)

```diff
-                   RP = null !== (zP = sP[PP]) && void 0 !== zP ? zP : [1, 1, 1];
+                   ht = null !== (ft = At[tt]) && void 0 !== ft ? ft : [1, 1, 1];
```

#### 2526. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19767-L19770` → after: `L19317-L19320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19317-L19320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19317-L19320) · [Before (L19767-L19770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19767-L19770)

```diff
-             jP = JP.bp[JP.gM][RP];
-           jP && (wP("notDead", (0, GP.b)("_isAlive", jP._isAlive)), wP("canSeeSetting", (0, GP.b)("canSee", jP.canSee)), IP(!jP._invisibleEffect), gP(jP.meshScaling));
-           const yP = qP.m.subscribe(`otherEntitySettingsClientifiedEId|${RP}|_isAlive`, (PP => {
-               wP("notDead", (0, GP.b)("_isAlive", PP))
+             Tt = pt.ti[pt.LJ][ht];
+           Tt && (et("notDead", (0, Ut.e)("_isAlive", Tt._isAlive)), et("canSeeSetting", (0, Ut.e)("canSee", Tt.canSee)), kt(!Tt._invisibleEffect), mt(Tt.meshScaling));
+           const rt = vt.m.subscribe(`otherEntitySettingsClientifiedEId|${ht}|_isAlive`, (tt => {
+               et("notDead", (0, Ut.e)("_isAlive", tt))
```

#### 2527. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19772-L19773` → after: `L19322-L19323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19322-L19323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19322-L19323) · [Before (L19772-L19773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19772-L19773)

```diff
-             zP = qP.m.subscribe(`otherEntitySettingsClientifiedEId|${RP}|canSee`, (PP => {
-               wP("canSeeSetting", (0, GP.b)("canSee", PP))
+             ft = vt.m.subscribe(`otherEntitySettingsClientifiedEId|${ht}|canSee`, (tt => {
+               et("canSeeSetting", (0, Ut.e)("canSee", tt))
```

#### 2528. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19775` → after: `L19325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19325) · [Before (L19775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19775)

```diff
-             pP = qP.m.subscribe(`otherEntitySettingsClientifiedEId|${RP}|_invisibleEffect`, (PP => {
+             Kt = vt.m.subscribe(`otherEntitySettingsClientifiedEId|${ht}|_invisibleEffect`, (tt => {
```

#### 2529. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19778` → after: `L19328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19328) · [Before (L19778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19778)

```diff
-             xP = qP.m.subscribe(`otherEntitySettingsClientifiedEId|${RP}|meshScaling`, (PP => {
+             it = vt.m.subscribe(`otherEntitySettingsClientifiedEId|${ht}|meshScaling`, (tt => {
```

#### 2530. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19782` → after: `L19332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19332) · [Before (L19782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19782)

```diff
-           if (RP === JP.gM) {
+           if (ht === pt.LJ) {
```

#### 2531. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19786-L19788` → after: `L19336-L19338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19336-L19338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19336-L19338) · [Before (L19786-L19788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19786-L19788)

```diff
-             LP = qP.m.subscribe(`otherEntitySettingsClientifiedEId|${JP.gM}|_isAlive`, (RP => {
-               const AP = JP.pY.R7(JP.gM);
-               if ((0, GP.b)("_isAlive", RP)) {
+             qt = vt.m.subscribe(`otherEntitySettingsClientifiedEId|${pt.LJ}|_isAlive`, (ht => {
+               const Lt = pt.fC.btt(pt.LJ);
+               if ((0, Ut.e)("_isAlive", ht)) {
```

#### 2532. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19791` → after: `L19341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19341) · [Before (L19791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19791)

```diff
-               } else PP.gravityMultiplier = AP.gravityMultiplier, AP.gravityMultiplier = 0, AP.Yp[0] = 0, AP.Yp[1] = 0, AP.Yp[2] = 0, AP.q_[0] = 0, AP.q_[1] = 0, AP.q_[2] = 0, AP.e_[0] = 0, AP.e_[1] = 0, AP.e_[2] = 0
+               } else tt.gravityMultiplier = Lt.gravityMultiplier, Lt.gravityMultiplier = 0, Lt.sK[0] = 0, Lt.sK[1] = 0, Lt.sK[2] = 0, Lt.N_[0] = 0, Lt.N_[1] = 0, Lt.N_[2] = 0, Lt.x_[0] = 0, Lt.x_[1] = 0, Lt.x_[2] = 0
```

#### 2533. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19794` → after: `L19344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19344) · [Before (L19794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19794)

```diff
-           const HP = qP.m.subscribe(`lifeformDisposed|${RP}`, (() => {
+           const ot = vt.m.subscribe(`lifeformDisposed|${ht}`, (() => {
```

#### 2534. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19797-L19798` → after: `L19347-L19348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19347-L19348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19347-L19348) · [Before (L19797-L19798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19797-L19798)

```diff
-         }(PP, JP, RP), nP.oV(RP, nP.names.mesh, {
-           DgP: "humanoidMesh" === DP.type ? PP => {
+         }(tt, pt, ht), Qt.Y5(ht, Qt.names.mesh, {
+           Kmt: "humanoidMesh" === Yt.type ? tt => {
```

#### 2535. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19800` → after: `L19350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19350) · [Before (L19800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19800)

```diff
-             const fP = nP.JsP(RP),
+             const Rt = Qt.zRt(ht),
```

#### 2536. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19804` → after: `L19354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19354) · [Before (L19804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19804)

```diff
-               SP = null !== (AP = fP.ridingVehicleEId) && void 0 !== AP ? AP : null;
+               bt = null !== (Lt = Rt.ridingVehicleEId) && void 0 !== Lt ? Lt : null;
```

#### 2537. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19807-L19808` → after: `L19357-L19358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19357-L19358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19357-L19358) · [Before (L19807-L19808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19807-L19808)

```diff
-               const AP = JP.bloxd.getEntityHeading(null !== SP && void 0 !== SP ? SP : RP, !0);
-               FP().gp(PP, sP, FP().ZERO, AP)
+               const Lt = pt.bloxd.getEntityHeading(null !== bt && void 0 !== bt ? bt : ht, !0);
+               Ft().qK(tt, At, Ft().ZERO, Lt)
```

#### 2538. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19810` → after: `L19360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19360) · [Before (L19810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19810)

```diff
-             null !== SP && (0, bP.e)(JP, SP, PP)
+             null !== bt && (0, Et.b)(pt, bt, tt)
```

#### 2539. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19812-L19813` → after: `L19362-L19363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19362-L19363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19362-L19363) · [Before (L19812-L19813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19812-L19813)

```diff
-           WU: hP,
-           ISP: aP,
+           dJ: Dt,
+           Ubt: Mt,
```

#### 2540. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19815-L19817` → after: `L19365-L19367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19365-L19367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19365-L19367) · [Before (L19815-L19817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19815-L19817)

```diff
-           sp: !1,
-           hgP: !1
-         }), nP.oV(RP, nP.names.cape);
+           GK: !1,
+           qmt: !1
+         }), Qt.Y5(ht, Qt.names.cape);
```

#### 2541. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19819` → after: `L19369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19369) · [Before (L19819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19819)

```diff
-       nP.oV(RP, "floating", oP ? {
+       Qt.Y5(ht, "floating", ut ? {
```

#### 2542. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19821` → after: `L19371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19371) · [Before (L19821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19821)

```diff
-         xJ: oP.xJ
+         Gp: ut.Gp
```

#### 2543. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19823-L19825` → after: `L19373-L19375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19373-L19375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19373-L19375) · [Before (L19823-L19825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19823-L19825)

```diff
-       const NP = nP.DsP(RP).meshEnabledCombinator.getTotalBooleanVal();
-       if (TP.lD(hP, NP), TP.setEntityId(hP, RP), TP.setPickable(hP, (0, xJ.i)(RP)), FJ(PP)) {
-         nP.oV(RP, nP.names.meshAttachments);
+       const Pt = Qt.KAt(ht).meshEnabledCombinator.getTotalBooleanVal();
+       if (Bt.RD(Dt, Pt), Bt.setEntityId(Dt, ht), Bt.setPickable(Dt, (0, qp.g)(ht)), vp(tt)) {
+         Qt.Y5(ht, Qt.names.meshAttachments);
```

#### 2544. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19828` → after: `L19378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19378) · [Before (L19828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19828)

```diff
-           for (const JP of vP.c) {
+           for (const pt of Ot.d) {
```

#### 2545. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19833` → after: `L19383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19383) · [Before (L19833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19833)

```diff
-       if ((0, wP.k)(JP, (0, SP.b)(RP)), "Player" === PP) {
+       if ((0, et.h)(pt, (0, bt.b)(ht)), "Player" === tt) {
```

#### 2546. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19835` → after: `L19385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19385) · [Before (L19835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19835)

```diff
-         if (lP.d[RP]) {
+         if (Gt.b[ht]) {
```

#### 2547. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19838` → after: `L19388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19388) · [Before (L19838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19838)

```diff
-           for (const PP of WP.p) lP.d[RP][PP] && AP.updatePlayerCosmetic(JP, hP, PP, lP.d[RP][PP])
+           for (const tt of lt.y) Gt.b[ht][tt] && Lt.updatePlayerCosmetic(pt, Dt, tt, Gt.b[ht][tt])
```

#### 2548. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19840-L19841` → after: `L19390-L19391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19390-L19391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19390-L19391) · [Before (L19840-L19841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19840-L19841)

```diff
-         RP === JP.gM || null !== (cP = (0, MP.d)().client) && void 0 !== cP && cP.isReplayMode() || (nP.oV(RP, "proximityHide"), qP.m.lg(`otherPlayerTeleported|${RP}`, {
-           pos: JP.pY.YH(RP)
+         ht === pt.LJ || null !== (gt = (0, Vt.b)().client) && void 0 !== gt && gt.isReplayMode() || (Qt.Y5(ht, "proximityHide"), vt.m.bm(`otherPlayerTeleported|${ht}`, {
+           pos: pt.fC.EY(ht)
```

#### 2549. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19844-L19845` → after: `L19394-L19395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19394-L19395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19394-L19395) · [Before (L19844-L19845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19844-L19845)

```diff
-       nP.getState(RP, nP.names.kg).size = mP.b, nP.oV(RP, "proximityFade", {
-         serverOpacity: null !== (yP = null === (zP = JP.bp[JP.gM][RP]) || void 0 === zP ? void 0 : zP.opacity) && void 0 !== yP ? yP : 1
+       Qt.getState(ht, Qt.names.Fm).size = Xt.d, Qt.Y5(ht, "proximityFade", {
+         serverOpacity: null !== (rt = null === (ft = pt.ti[pt.LJ][ht]) || void 0 === ft ? void 0 : ft.opacity) && void 0 !== rt ? rt : 1
```

#### 2550. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19848-L19849` → after: `L19398-L19399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19398-L19399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19398-L19399) · [Before (L19848-L19849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19848-L19849)

```diff
-       RP === JP.gM && (eP = JP.uC, qP.m.subscribe("initInfoReceived", (() => {
-         eP = JP.uC
+       ht === pt.LJ && (Zt = pt.fS, vt.m.subscribe("initInfoReceived", (() => {
+         Zt = pt.fS
```

#### 2551. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19851` → after: `L19401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19401) · [Before (L19851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19851)

```diff
-       const dP = (0, MP.d)().GJP(RP);
+       const yt = (0, Vt.b)().Ipt(ht);
```

#### 2552. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19859-L19860` → after: `L19409-L19410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19409-L19410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19409-L19410) · [Before (L19859-L19860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19859-L19860)

```diff
-           const sP = JP.pY.msP(RP);
-           sP && (sP.serverOpacity = (0, GP.b)("opacity", fP))
+           const At = pt.fC.BAt(ht);
+           At && (At.serverOpacity = (0, Ut.e)("opacity", Rt))
```

#### 2553. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19862` → after: `L19412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19412) · [Before (L19862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19862)

```diff
-         BP = qP.m.subscribe(`otherEntitySettingsClientifiedEId|${RP}|_invincible`, (PP => {
+         wt = vt.m.subscribe(`otherEntitySettingsClientifiedEId|${ht}|_invincible`, (tt => {
```

#### 2554. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19867` → after: `L19417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19417) · [Before (L19867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19867)

```diff
-         !PP && nP.xfP(RP, "flashingMeshOverlay") && nP.cV(RP, "flashingMeshOverlay"), PP && !nP.xfP(RP, "flashingMeshOverlay") && nP.oV(RP, "flashingMeshOverlay")
+         !tt && Qt.TRt(ht, "flashingMeshOverlay") && Qt.B5(ht, "flashingMeshOverlay"), tt && !Qt.TRt(ht, "flashingMeshOverlay") && Qt.Y5(ht, "flashingMeshOverlay")
```

#### 2555. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19869-L19870` → after: `L19419-L19420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19419-L19420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19419-L19420) · [Before (L19869-L19870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19869-L19870)

```diff
-       QP(null === (pP = JP.bp[JP.gM][RP]) || void 0 === pP ? void 0 : pP._invincible);
-       const CP = qP.m.subscribe(`otherEntitySettingsClientifiedEId|${RP}|zIndex`, (PP => {
+       xt(null === (Kt = pt.ti[pt.LJ][ht]) || void 0 === Kt ? void 0 : Kt._invincible);
+       const Ht = vt.m.subscribe(`otherEntitySettingsClientifiedEId|${ht}|zIndex`, (tt => {
```

#### 2556. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19873-L19874` → after: `L19423-L19424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19423-L19424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19423-L19424) · [Before (L19873-L19874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19873-L19874)

```diff
-       TP.setRenderingGroupId(hP, null !== (xP = null === (LP = JP.bp[JP.gM][RP]) || void 0 === LP ? void 0 : LP.zIndex) && void 0 !== xP ? xP : 0);
-       const UP = qP.m.subscribe(`otherEntitySettingsClientifiedEId|${RP}|overlayColour`, (PP => {
+       Bt.setRenderingGroupId(Dt, null !== (it = null === (qt = pt.ti[pt.LJ][ht]) || void 0 === qt ? void 0 : qt.zIndex) && void 0 !== it ? it : 0);
+       const ct = vt.m.subscribe(`otherEntitySettingsClientifiedEId|${ht}|overlayColour`, (tt => {
```

#### 2557. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19881-L19882` → after: `L19431-L19432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19431-L19432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19431-L19432) · [Before (L19881-L19882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19881-L19882)

```diff
-           const JP = (0, OP._)(PP);
-           fP = new AP.c(JP[0] / 255, JP[1] / 255, JP[2] / 255, .5)
+           const pt = (0, st.V)(tt);
+           Rt = new Lt.d(pt[0] / 255, pt[1] / 255, pt[2] / 255, .5)
```

#### 2558. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19884` → after: `L19434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19434) · [Before (L19884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19884)

```diff
-         JP.pY.xsP(RP).overlayColourOverride = fP
+         pt.fC.mAt(ht).overlayColourOverride = Rt
```

#### 2559. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19886-L19887` → after: `L19436-L19437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19436-L19437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19436-L19437) · [Before (L19886-L19887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19886-L19887)

```diff
-       tP(null !== (HP = null === (ZP = JP.bp[JP.gM][RP]) || void 0 === ZP ? void 0 : ZP.overlayColour) && void 0 !== HP ? HP : null);
-       const VP = qP.m.subscribe(`entityScale|${RP}`, (AP => {
+       zt(null !== (ot = null === (It = pt.ti[pt.LJ][ht]) || void 0 === It ? void 0 : It.overlayColour) && void 0 !== ot ? ot : null);
+       const St = vt.m.subscribe(`entityScale|${ht}`, (Lt => {
```

#### 2560. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19894` → after: `L19444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19444) · [Before (L19894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19894)

```diff
-           GP = PP.pY.getState((0, SP.b)(JP), sP.meshMetadata.type);
+           Ut = tt.fC.getState((0, bt.b)(pt), At.meshMetadata.type);
```

#### 2561. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19897` → after: `L19447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19447) · [Before (L19897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19897)

```diff
-           WU: lP
+           dJ: Gt
```

#### 2562. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19902` → after: `L19452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19452) · [Before (L19902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19902)

```diff
-         } = (0, mP.d)(AP, RP), IP = PP.og.aU, gP = (0, SP.b)(JP);
+         } = (0, Xt.f)(Lt, ht), kt = tt.Wm.QJ, mt = (0, bt.b)(pt);
```

#### 2563. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19905` → after: `L19455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19455) · [Before (L19905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19905)

```diff
-           const PP = IP.hSP(lP, 0).scale;
+           const tt = kt.Bbt(Gt, 0).scale;
```

#### 2564. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19908-L19910` → after: `L19458-L19460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19458-L19460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19458-L19460) · [Before (L19908-L19910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19908-L19910)

```diff
-         const vP = AP * (null !== (fP = sP.modelScale) && void 0 !== fP ? fP : 1);
-         PP.pY.getState(gP, "animator").setNodeOwnScale(0, jP[0] * vP, jP[1] * vP, jP[2] * vP);
-         const yP = PP.pY.getState(gP, PP.pY.names.kg);
+         const Ot = Lt * (null !== (Rt = At.modelScale) && void 0 !== Rt ? Rt : 1);
+         tt.fC.getState(mt, "animator").setNodeOwnScale(0, Tt[0] * Ot, Tt[1] * Ot, Tt[2] * Ot);
+         const rt = tt.fC.getState(mt, tt.fC.names.Fm);
```

#### 2565. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19913-L19914` → after: `L19463-L19464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19463-L19464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19463-L19464) · [Before (L19913-L19914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19913-L19914)

```diff
-       const uP = qP.m.subscribe(`lifeformDisposed|${RP}`, (() => {
-         qP.m.unsubscribe(KP), qP.m.unsubscribe(BP), qP.m.unsubscribe(CP), qP.m.unsubscribe(UP), qP.m.unsubscribe(VP), qP.m.unsubscribe(uP), RP !== JP.gM && delete mJ[RP]
+       const tp = vt.m.subscribe(`lifeformDisposed|${ht}`, (() => {
+         vt.m.unsubscribe(Nt), vt.m.unsubscribe(wt), vt.m.unsubscribe(Ht), vt.m.unsubscribe(ct), vt.m.unsubscribe(St), vt.m.unsubscribe(tp), ht !== pt.LJ && delete sp[ht]
```

#### 2566. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19916` → after: `L19466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19466) · [Before (L19916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19916)

```diff
-       qP.m.lg(`lifeformSetupFinished|${RP}`)
+       vt.m.bm(`lifeformSetupFinished|${ht}`)
```

#### 2567. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19922-L19924` → after: `L19472-L19474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19472-L19474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19472-L19474) · [Before (L19922-L19924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19922-L19924)

```diff
-         aA: RP,
-         YA: AP,
-         iA: fP
+         xL: ht,
+         HL: Lt,
+         VL: Rt
```

#### 2568. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19927-L19928` → after: `L19477-L19478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19477-L19478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19477-L19478) · [Before (L19927-L19928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19927-L19928)

```diff
-       lP.d[RP] = {
-         ...lP.d[RP],
+       Gt.b[ht] = {
+         ...Gt.b[ht],
```

#### 2569. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19930-L19931` → after: `L19480-L19481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19480-L19481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19480-L19481) · [Before (L19930-L19931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19930-L19931)

```diff
-       }, lP.d[sP] = {
-         ...lP.d[sP],
+       }, Gt.b[At] = {
+         ...Gt.b[At],
```

#### 2570. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19934` → after: `L19484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19484) · [Before (L19934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19934)

```diff
-       const GP = (0, MP.h)().pY.isP(sP);
+       const Ut = (0, Vt.d)().fC.QAt(At);
```

#### 2571. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19936-L19938` → after: `L19486-L19488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19486-L19488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19486-L19488) · [Before (L19936-L19938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19936-L19938)

```diff
-       const wP = null !== (JP = GP.WU) && void 0 !== JP ? JP : null;
-       null !== wP && ZJ ? ZJ.Player.meshApi.updatePlayerCosmetic(sP, GP.WU, AP, fP) : console.error(`Error: ${sP} not ready for updateIngamePlayerCustomisation, ${null!==wP} ${!!ZJ}`)
-     }(0, sP.onGameReset)(lP.e);
+       const et = null !== (pt = Ut.dJ) && void 0 !== pt ? pt : null;
+       null !== et && Qp ? Qp.Player.meshApi.updatePlayerCosmetic(At, Ut.dJ, Lt, Rt) : console.error(`Error: ${At} not ready for updateIngamePlayerCustomisation, ${null!==et} ${!!Qp}`)
+     }(0, At.onGameReset)(Gt.c);
```

#### 2572. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19944` → after: `L19494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19494) · [Before (L19944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19944)

```diff
-       return null !== (JP = mJ[(0, SP.b)(PP)]) && void 0 !== JP ? JP : {}
+       return null !== (pt = sp[(0, bt.b)(tt)]) && void 0 !== pt ? pt : {}
```

#### 2573. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19949` → after: `L19499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19499) · [Before (L19949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19949)

```diff
-       return null !== (JP = OJ[(0, SP.b)(PP)]) && void 0 !== JP ? JP : 1
+       return null !== (pt = dp[(0, bt.b)(tt)]) && void 0 !== pt ? pt : 1
```

#### 2574. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19954` → after: `L19504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19504) · [Before (L19954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19954)

```diff
-       return null !== (JP = null === (RP = mJ[(0, SP.b)(PP)]) || void 0 === RP || null === (AP = RP.Helmet) || void 0 === AP ? void 0 : AP.itemName) && void 0 !== JP ? JP : null
+       return null !== (pt = null === (ht = sp[(0, bt.b)(tt)]) || void 0 === ht || null === (Lt = ht.Helmet) || void 0 === Lt ? void 0 : Lt.itemName) && void 0 !== pt ? pt : null
```

#### 2575. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19960` → after: `L19510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19510) · [Before (L19960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19960)

```diff
-       const sP = (0, MP.h)(),
+       const At = (0, Vt.d)(),
```

#### 2576. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19969-L19971` → after: `L19519-L19521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19519-L19521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19519-L19521) · [Before (L19969-L19971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19969-L19971)

```diff
-       const lP = sP.pY.isP(GP);
-       if (null === (null !== (fP = null === lP || void 0 === lP ? void 0 : lP.WU) && void 0 !== fP ? fP : null) || !ZJ) return;
-       const wP = (0, MP.d)().getLifeformType(GP),
+       const Gt = At.fC.QAt(Ut);
+       if (null === (null !== (Rt = null === Gt || void 0 === Gt ? void 0 : Gt.dJ) && void 0 !== Rt ? Rt : null) || !Qp) return;
+       const et = (0, Vt.b)().getLifeformType(Ut),
```

#### 2577. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19974` → after: `L19524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19524) · [Before (L19974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19974)

```diff
-       const gP = RP ? XP.i[RP] : void 0;
+       const mt = ht ? Wt.m[ht] : void 0;
```

#### 2578. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19978-L19979` → after: `L19528-L19529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19528-L19529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19528-L19529) · [Before (L19978-L19979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19978-L19979)

```diff
-         const PP = RP ? (0, XP.h)(RP) : null,
-           fP = RP ? (0, oP.f)(RP) : null;
+         const tt = ht ? (0, Wt.k)(ht) : null,
+           Rt = ht ? (0, ut.h)(ht) : null;
```

#### 2579. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19988-L19990` → after: `L19538-L19540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19538-L19540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19538-L19540) · [Before (L19988-L19990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19988-L19990)

```diff
-         gM: PP
-       } = (0, MP.h)();
-       for (const JP of vP.c) cJ(PP, JP, null, null);
+         LJ: tt
+       } = (0, Vt.d)();
+       for (const pt of Ot.d) np(tt, pt, null, null);
```

#### 2580. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19994` → after: `L19544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19544) · [Before (L19994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19994)

```diff
-   42064: (PP, JP, RP) => {
+   42324: (tt, pt, ht) => {
```

#### 2581. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19996` → after: `L19546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19546) · [Before (L19996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19996)

```diff
-       e: () => wP
+       b: () => et
```

#### 2582. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L19998-L20002` → after: `L19548-L19552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19548-L19552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19548-L19552) · [Before (L19998-L20002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L19998-L20002)

```diff
-     var AP = RP(41084),
-       fP = RP(3016),
-       sP = RP(41394),
-       SP = RP(40965),
-       GP = RP(42070);
+     var Lt = ht(41327),
+       Rt = ht(3028),
+       At = ht(41659),
+       bt = ht(41223),
+       Ut = ht(42326);
```

#### 2583. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L20016` → after: `L19566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19566) · [Before (L20016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L20016)

```diff
-           if (void 0 !== RP[lP.name]) lP.VV("aAtlasIdx1", 1), lP.VV("aArmourTint", 4), lP.VV("aEnchantmentColour", 3), lP.VV("aEnchantmentSpeed", 1), lP.sE.aAtlasIdx1 = 0, lP.sE.aArmourTint = new AP.c(1, 1, 1, 0), lP.sE.aEnchantmentColour = new AP.Color3(0, 0, 0), lP.sE.aEnchantm … [truncated]
+           if (void 0 !== ht[Gt.name]) Gt.I9("aAtlasIdx1", 1), Gt.I9("aArmourTint", 4), Gt.I9("aEnchantmentColour", 3), Gt.I9("aEnchantmentSpeed", 1), Gt.R6.aAtlasIdx1 = 0, Gt.R6.aArmourTint = new Lt.d(1, 1, 1, 0), Gt.R6.aEnchantmentColour = new Lt.Color3(0, 0, 0), Gt.R6.aEnchantm … [truncated]
```

#### 2584. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L20018-L20020` → after: `L19568-L19570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19568-L19570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19568-L19570) · [Before (L20018-L20020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L20018-L20020)

```diff
-             const PP = (0, GP.l)(fP.length);
-             for (let JP = 1; JP <= PP; JP++) lP.VV((0, GP.i)(JP), 4);
-             for (let JP = 1; JP <= PP; JP++) lP.sE[(0, GP.i)(JP)] = SP.Vector4.FromArray(fP, 4 * (JP - 1))
+             const tt = (0, Ut.j)(Rt.length);
+             for (let pt = 1; pt <= tt; pt++) Gt.I9((0, Ut.e)(pt), 4);
+             for (let pt = 1; pt <= tt; pt++) Gt.R6[(0, Ut.e)(pt)] = bt.Vector4.FromArray(Rt, 4 * (pt - 1))
```

#### 2585. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L20022` → after: `L19572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19572) · [Before (L20022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L20022)

```diff
-           lP.VV("aOpacity", 1), lP.sE.aOpacity = 1, lP.VV("aLightLevels", 4), lP.sE.aLightLevels = (0, sP.m)()
+           Gt.I9("aOpacity", 1), Gt.R6.aOpacity = 1, Gt.I9("aLightLevels", 4), Gt.R6.aLightLevels = (0, At.r)()
```

#### 2586. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L20026` → after: `L19576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19576) · [Before (L20026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L20026)

```diff
-         const RP = (0, fP.h)().og.aU;
+         const ht = (0, Rt.d)().Wm.QJ;
```

#### 2587. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L20031` → after: `L19581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19581) · [Before (L20031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L20031)

```diff
-         (0, fP.h)().og.aU.setGroupEnabled(PP, JP, RP)
+         (0, Rt.d)().Wm.QJ.setGroupEnabled(tt, pt, ht)
```

#### 2588. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L20034-L20035` → after: `L19584-L19585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19584-L19585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19584-L19585) · [Before (L20034-L20035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L20034-L20035)

```diff
-         const RP = (0, fP.h)().og.aU;
-         RP.set(PP, "aOpacity", JP), RP.TE(PP, "aOpacity", JP)
+         const ht = (0, Rt.d)().Wm.QJ;
+         ht.set(tt, "aOpacity", pt), ht.w6(tt, "aOpacity", pt)
```

#### 2589. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L20038-L20039` → after: `L19588-L19589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19588-L19589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19588-L19589) · [Before (L20038-L20039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L20038-L20039)

```diff
-         const RP = (0, fP.h)().og.aU;
-         RP.set(PP, "aLightLevels", JP), RP.TE(PP, "aLightLevels", JP)
+         const ht = (0, Rt.d)().Wm.QJ;
+         ht.set(tt, "aLightLevels", pt), ht.w6(tt, "aLightLevels", pt)
```

#### 2590. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L20042` → after: `L19592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19592) · [Before (L20042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L20042)

```diff
-         const RP = (0, fP.h)().og.aU;
+         const ht = (0, Rt.d)().Wm.QJ;
```

#### 2591. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L20048-L20049` → after: `L19598-L19599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19598-L19599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19598-L19599) · [Before (L20048-L20049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L20048-L20049)

```diff
-           } = (0, GP.j)(Number(AP));
-           this.playerAtlasVec4s[PP][fP - 1][sP] = JP[AP], RP.setGroup(PP, "notArmour", `aAtlasIdx${fP}`, this.playerAtlasVec4s[PP][fP - 1])
+           } = (0, Ut.g)(Number(Lt));
+           this.playerAtlasVec4s[tt][Rt - 1][At] = pt[Lt], ht.setGroup(tt, "notArmour", `aAtlasIdx${Rt}`, this.playerAtlasVec4s[tt][Rt - 1])
```

#### 2592. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L20054` → after: `L19604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19604) · [Before (L20054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L20054)

```diff
-   42059: (PP, JP, RP) => {
+   42322: (tt, pt, ht) => {
```

#### 2593. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L20058` → after: `L19608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19608) · [Before (L20058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L20058)

```diff
-     var AP = RP(467),
+     var Lt = ht(441),
```

#### 2594. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L20060-L20071` → after: `L19610-L19621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19610-L19621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19610-L19621) · [Before (L20060-L20071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L20060-L20071)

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
+       At = ht(5584),
+       bt = ht(42069),
+       Ut = ht(2945),
+       Gt = ht(42324),
+       et = ht(3028),
+       kt = ht(432),
+       mt = ht(42340),
+       Tt = ht(4218),
+       Ot = ht(41208),
+       rt = ht(41788),
+       ft = ht(42060),
+       Kt = ht(42335);
```

#### 2595. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L20073` → after: `L19623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19623) · [Before (L20073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L20073)

```diff
-     class LP extends lP.e {
+     class qt extends Gt.b {
```

#### 2596. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L20081` → after: `L19631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19631) · [Before (L20081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L20081)

```diff
-           const JP = null === PP || fP ? null : (0, wP.h)().pY.isP(PP);
+           const pt = null === tt || Rt ? null : (0, et.d)().fC.QAt(tt);
```

#### 2597. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L20083` → after: `L19633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19633) · [Before (L20083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L20083)

```diff
-           if (JP) JP.walk = (0, pP.b)(null !== (sP = AP) && void 0 !== sP ? sP : (0, jP.b)("walk"));
+           if (pt) pt.walk = (0, Kt.d)(null !== (At = Lt) && void 0 !== At ? At : (0, Tt.d)("walk"));
```

#### 2598. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L20086` → after: `L19636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19636) · [Before (L20086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L20086)

```diff
-         AP ??= (0, jP.b)(RP);
+         Lt ??= (0, Tt.d)(ht);
```

#### 2599. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L20088-L20089` → after: `L19638-L19639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19638-L19639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19638-L19639) · [Before (L20088-L20089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L20088-L20089)

```diff
-         if (!SP) return void console.error(`Error: ${AP} not a valid cosmetic of type ${RP}`);
-         const lP = (0, wP.h)();
+         if (!bt) return void console.error(`Error: ${Lt} not a valid cosmetic of type ${ht}`);
+         const Gt = (0, et.d)();
```

#### 2600. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L20091` → after: `L19641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19641) · [Before (L20091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L20091)

```diff
-         const zP = gP.b.indexOf(RP);
+         const ft = mt.e.indexOf(ht);
```

#### 2601. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L20094` → after: `L19644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19644) · [Before (L20094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L20094)

```diff
-           const PP = null !== (xP = SP.atlasIdx) && void 0 !== xP ? xP : (0, GP.j)(RP, `${RP}_none`).atlasIdx;
+           const tt = null !== (it = bt.atlasIdx) && void 0 !== it ? it : (0, Ut.j)(ht, `${ht}_none`).atlasIdx;
```

#### 2602. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L20101` → after: `L19651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19651) · [Before (L20101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L20101)

```diff
-             pY: JP
+             fC: pt
```

#### 2603. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L20114-L20116` → after: `L19664-L19666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19664-L19666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19664-L19666) · [Before (L20114-L20116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L20114-L20116)

```diff
-         const lP = (0, wP.h)(),
-           gP = lP.pY.isP(PP);
-         if (!gP) return void console.error(`Error: ${PP} not ready for updatePlayerArmour, ${gP}`);
+         const Gt = (0, et.d)(),
+           mt = Gt.fC.QAt(tt);
+         if (!mt) return void console.error(`Error: ${tt} not ready for updatePlayerArmour, ${mt}`);
```

#### 2604. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L20118` → after: `L19668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19668) · [Before (L20118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L20118)

```diff
-           vP = lP.og.aU,
+           Ot = Gt.Wm.QJ,
```

#### 2605. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L20120` → after: `L19670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19670) · [Before (L20120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L20120)

```diff
-             WU: yP
+             dJ: rt
```

#### 2606. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L20127` → after: `L19677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19677) · [Before (L20127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L20127)

```diff
-             const JP = (0, zP.d)(fP);
+             const pt = (0, ft.e)(Rt);
```

#### 2607. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L20129` → after: `L19679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19679) · [Before (L20129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L20129)

```diff
-             const GP = null !== (pP = SP.m[fP]) && void 0 !== pP ? pP : SP.m.None;
+             const Ut = null !== (Kt = bt.q[Rt]) && void 0 !== Kt ? Kt : bt.q.None;
```

#### 2608. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L20131` → after: `L19681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19681) · [Before (L20131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L20131)

```diff
-             const lP = null !== (xP = IP.vb[fP]) && void 0 !== xP ? xP : IP.vb.None;
+             const Gt = null !== (it = kt.qb[Rt]) && void 0 !== it ? it : kt.qb.None;
```

#### 2609. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L20138` → after: `L19688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R19688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L19688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/100.js#L19688) · [Before (L20138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/100.js#L20138)

```diff
-         const RP = (0, wP.h)(),
+         const ht = (0, et.d)(),
```
