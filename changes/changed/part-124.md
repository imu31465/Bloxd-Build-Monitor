# Changed — Bundle Modifications Report (Part 124 / 133)

- **Updated at**: `2026-12-10T00:50 JST`
- **Part**: `124 / 133` (**401** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 123](part-123.md) · [Part 125 →](part-125.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (i61msn.7a9e44af → 8wx45.6e265ffb · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (1070 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074)

#### 942. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8654-L8656` → after: `L8715-L8724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8715-L8724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8715-L8724) · [Before (L8654-L8656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8654-L8656)

```diff
-           lw.observe(null !== (SP = null === (GP = PP.lastHeader) || void 0 === GP ? void 0 : GP.chunksCancelled) && void 0 !== SP ? SP : 0);
-           const jP = PP.lastFrameKind,
-             vP = (0, IR.c)(jP);
+           const qt = tt.lastFrameKind;
+           null === (Gt = Ke) || void 0 === Gt || Gt.frame(tt, qt, {
+             enteredMs: Tt,
+             coreStartMs: Ot,
+             raf: At,
+             nested: bt,
+             skippedAnimationFrames: fG
+           }), bt || (fG = 0);
+           me.observe(null !== (et = null === (kt = tt.lastHeader) || void 0 === kt ? void 0 : kt.chunksCancelled) && void 0 !== et ? et : 0);
+           const ot = (0, Th.b)(qt);
```

#### 943. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8659-L8660` → after: `L8727-L8728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8727-L8728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8727-L8728) · [Before (L8659-L8660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8659-L8660)

```diff
-           })(vP), null === (lP = vw) || void 0 === lP || lP.frame(PP, sl, jP), null === (wP = yw) || void 0 === wP || wP.frame(PP, sl), JP && (rw = vP);
-           vP && ((0, fR.c)(sl), Yw.frame(sl), Nw.end());
+           })(ot), null === (mt = ie) || void 0 === mt || mt.frame(tt, UG), pt && (ne = ot);
+           ot && ((0, bh.e)(UG), Xe.frame(UG), ye.end());
```

#### 944. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8671` → after: `L8739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8739) · [Before (L8671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8671)

```diff
-           null !== yl && (null === zP || void 0 === zP ? void 0 : zP.conn) === yl && eg(zP, JJ.j);
+           null !== iG && (null === It || void 0 === It ? void 0 : It.conn) === iG && hT(It, hp.l);
```

#### 945. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8676` → after: `L8744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8744) · [Before (L8676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8676)

```diff
-               Dl === JP && Ww !== JP && (0, yP.s)()
+               MG === pt && Pe !== pt && (0, rt.t)()
```

#### 946. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8680-L8681` → after: `L8748-L8749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8748-L8749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8748-L8749) · [Before (L8680-L8681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8680-L8681)

```diff
-             const JP = 0 !== (PP.headerWord(qR.K.LoadSteps) & qR.V.JoinPreload);
-             JP !== Yl && (Yl = JP, (0, ZA.setCrashAdPreload)(JP), (0, YA.H)())
+             const pt = 0 !== (tt.headerWord(yh.K.LoadSteps) & yh.X.JoinPreload);
+             pt !== XG && (XG = pt, (0, DL.setCrashAdPreload)(pt), (0, sL.S)())
```

#### 947. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8686-L8687` → after: `L8754-L8755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8754-L8755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8754-L8755) · [Before (L8686-L8687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8686-L8687)

```diff
-             null === aw || Ww === Dl && !aw.frame(sl, 0 !== (GP & qR.X.TerrainDrawn)) || (aw = null);
-             if (0 === (GP & qR.V.PlayerBound)) return;
+             null === le || Pe === MG && !le.frame(UG, 0 !== (Ut & yh.Z.TerrainDrawn)) || (le = null);
+             if (0 === (Ut & yh.X.PlayerBound)) return;
```

#### 948. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8692-L8694` → after: `L8760-L8762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8760-L8762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8760-L8762) · [Before (L8692-L8694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8692-L8694)

```diff
-             const IP = null !== (JP = null === lP || void 0 === lP ? void 0 : lP.firstView) && void 0 !== JP ? JP : kR.T.NotYet;
-             if (El && IP === kR.T.NotYet) return;
-             if (Lw && (!0 !== (null === (AP = (0, QP.h)()) || void 0 === AP ? void 0 : AP.isSessionLive) || !wP)) return;
+             const kt = null !== (pt = null === Gt || void 0 === Gt ? void 0 : Gt.firstView) && void 0 !== pt ? pt : Zh.X.NotYet;
+             if (pe && kt === Zh.X.NotYet) return void(0, HL.j)();
+             if (Qe && (!0 !== (null === (Lt = (0, xt.k)()) || void 0 === Lt ? void 0 : Lt.isSessionLive) || !et)) return;
```

#### 949. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8696` → after: `L8764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8764) · [Before (L8696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8696)

```diff
-             Ww = Dl, Nw.shown(), El && null !== Ol && (0, Ef.d)(Ol.game, null !== (gP = PP.firstViewTerrainCodes()) && void 0 !== gP ? gP : []);
+             Pe = MG, ye.shown(), pe && null !== uG && (0, hA.g)(uG.game, null !== (mt = tt.firstViewTerrainCodes()) && void 0 !== mt ? mt : []);
```

#### 950. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8699` → after: `L8767-L8772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8767-L8772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8767-L8772) · [Before (L8699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8699)

```diff
-                 Dl === jP && (0, yP.q)()
+                 if (MG === Tt) {
+                   const tt = performance.now();
+                   (0, HL.i)((() => {
+                     MG === Tt && (0, rt.r)(tt)
+                   }))
+                 }
```

#### 951. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8710` → after: `L8783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8783) · [Before (L8710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8710)

```diff
-             Lw = !0, Yw.shown(), performance.mark(Vs.c), null === (sP = yw) || void 0 === sP || sP.view(), (0, EA.h)("render") && Promise.all([RP.e(101), RP.e(63)]).then((() => RP(6671))).then((PP => {
+             Qe = !0, se.done(), Xe.shown(), performance.mark(JA.e), null === (At = ie) || void 0 === At || At.view(), (0, RR.m)("render") && Promise.all([ht.e(101), ht.e(63)]).then((() => ht(6954))).then((tt => {
```

#### 952. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8720` → after: `L8793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8793) · [Before (L8720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8720)

```diff
-             null !== zP && (0, yP.D)("wasm_view_links", vP, (0, pP.Nb)(zP));
+             null !== ft && (0, rt.B)("wasm_view_links", Ot, (0, Kt.Gb)(ft));
```

#### 953. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8723-L8724` → after: `L8796-L8797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8796-L8797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8796-L8797) · [Before (L8723-L8724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8723-L8724)

```diff
-               HP = El ? PP.readFirstViewWait(xP, null !== LP && void 0 !== LP ? LP : 0) : null;
-             null !== HP && (0, yP.C)(HP);
+               ot = pe ? tt.readFirstViewWait(it, null !== qt && void 0 !== qt ? qt : 0) : null;
+             null !== ot && (0, rt.A)(ot);
```

#### 954. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8726-L8727` → after: `L8799-L8800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8799-L8800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8799-L8800) · [Before (L8726-L8727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8726-L8727)

```diff
-             if (El && IP !== kR.T.Drawn) {
-               const JP = IP === kR.T.HeldBackstop ? "held_draws" : "long",
+             if (pe && kt !== Zh.X.Drawn) {
+               const pt = kt === Zh.X.HeldBackstop ? "held_draws" : "long",
```

#### 955. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8731` → after: `L8804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8804) · [Before (L8731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8731)

```diff
-               if (console.warn(`${KS} playable at ${vP} ms on the first view's ${JP} backstop, ${RP}: it wasn't drawn whole in time`), ZP = {
+               if (console.warn(`${xb} playable at ${Ot} ms on the first view's ${pt} backstop, ${ht}: it wasn't drawn whole in time`), It = {
```

#### 956. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8734` → after: `L8807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8807) · [Before (L8734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8734)

```diff
-                 }, (0, yP.D)("wasm_view_backstop", vP, `${JP}:${RP}`), "long" === JP) {
+                 }, (0, rt.B)("wasm_view_backstop", Ot, `${pt}:${ht}`), "long" === pt) {
```

#### 957. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8736` → after: `L8809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8809) · [Before (L8736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8736)

```diff
-                 const JP = null !== (nP = null === (DP = Ol) || void 0 === DP ? void 0 : DP.game) && void 0 !== nP ? nP : "";
+                 const pt = null !== (Qt = null === (Yt = uG) || void 0 === Yt ? void 0 : Yt.game) && void 0 !== Qt ? Qt : "";
```

#### 958. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8742` → after: `L8815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8815) · [Before (L8742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8742)

```diff
-                   (0, ZA.reportFirstViewNoTerrain)(JP, RP, AP, nG), (0, eJ.n)("noTerrain")
+                   (0, DL.reportFirstViewNoTerrain)(pt, ht, Lt, BU), (0, Np.p)("noTerrain")
```

#### 959. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8745` → after: `L8818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8818) · [Before (L8745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8745)

```diff
-             } else console.info(`${KS} playable at ${vP} ms${El?"":" (no renderer)"}`);
+             } else console.info(`${xb} playable at ${Ot} ms${pe?"":" (no renderer)"}`);
```

#### 960. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8752-L8755` → after: `L8825-L8828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8825-L8828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8825-L8828) · [Before (L8752-L8755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8752-L8755)

```diff
-               console.error(`${KS} item sprites didn't load, so item particles show the missing texture`, PP)
-             })), ns.d.warm()
-           }(PP), vP && null !== Dl && 0 !== (PP.headerWord(qR.K.LoadSteps) & qR.X.MeshLanded) && (Ow = Dl), (0, Ds.j)(null !== Dl && Ow === Dl && Ww !== Dl), (0, Ds.k)(null !== Dl));
-           (0, JA.R)(PP, {
+               console.error(`${xb} item sprites didn't load, so item particles show the missing texture`, tt)
+             })), BA.e.warm()
+           }(tt), ot && null !== MG && 0 !== (tt.headerWord(yh.K.LoadSteps) & yh.Z.MeshLanded) && (Fe = MG), (0, DA.j)(null !== MG && Fe === MG && Pe !== MG), (0, DA.m)(null !== MG));
+           (0, RL.S)(tt, {
```

#### 961. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8762` → after: `L8835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8835) · [Before (L8762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8762)

```diff
-               (0, kf.e)(JP)
+               (0, NR.c)(pt)
```

#### 962. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8764-L8765` → after: `L8837-L8838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8837-L8838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8837-L8838) · [Before (L8764-L8765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8764-L8765)

```diff
-               if ((0, eR.j)(xP)) {
-                 PP.crashOn(JA.n, xP);
+               if ((0, Nh.g)(Qt)) {
+                 tt.crashOn(RL.i, Qt);
```

#### 963. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8768` → after: `L8841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8841) · [Before (L8768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8768)

```diff
-               console.error(`${ef} an input action listener threw`, xP)
+               console.error(`${xR} an input action listener threw`, Qt)
```

#### 964. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8771` → after: `L8844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8844) · [Before (L8771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8771)

```diff
-           }(PP), fP && (0, wR.c)();
+           }(tt), Rt && (0, mh.b)();
```

#### 965. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8773` → after: `L8846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8846) · [Before (L8773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8773)

```diff
-         }(PP, JP, "all" === AP || sP, fP)
+         }(tt, pt, "all" === Lt || Ut, Rt, "animationFrame" === At && !bt, bt)
```

#### 966. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8780` → after: `L8853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8853) · [Before (L8780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8780)

```diff
-       console.error(`${KS} a frame-start listener threw`, PP)
+       console.error(`${xb} a frame-start listener threw`, tt)
```

#### 967. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8789` → after: `L8862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8862) · [Before (L8789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8789)

```diff
-       console.error(`${KS} a before-frame listener threw`, PP)
+       console.error(`${xb} a before-frame listener threw`, tt)
```

#### 968. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8796` → after: `L8869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8869) · [Before (L8796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8796)

```diff
-       if (AP.isStopped || Bw || (0, ds.d)()) return void Yw.shown();
+       if (ym()) return void Xe.shown();
```

#### 969. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8805-L8806` → after: `L8878-L8879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8878-L8879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8878-L8879) · [Before (L8805-L8806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8805-L8806)

```diff
-         bound: 0 !== (GP & qR.V.PlayerBound),
-         preload: 0 !== (GP & qR.V.JoinPreload),
+         bound: 0 !== (Ut & yh.X.PlayerBound),
+         preload: 0 !== (Ut & yh.X.JoinPreload),
```

#### 970. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8808` → after: `L8881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8881) · [Before (L8808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8808)

```diff
-         renderPending: null !== (JP = null === (RP = AP.lastHeader) || void 0 === RP ? void 0 : RP.renderPending) && void 0 !== JP ? JP : 0,
+         renderPending: null !== (pt = null === (ht = Lt.lastHeader) || void 0 === ht ? void 0 : ht.renderPending) && void 0 !== pt ? pt : 0,
```

#### 971. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8810` → after: `L8883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8883) · [Before (L8810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8810)

```diff
-         canvasEmpty: null !== Iw && (0, FA.h)(Iw.element, Iw.canvas)
+         canvasEmpty: null !== Oe && (0, yL.f)(Oe.element, Oe.canvas)
```

#### 972. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8812` → after: `L8885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8885) · [Before (L8812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8812)

```diff
-       lP.bound && null === lP.wait && console.warn(`${KS} the first view's wait couldn't be read as the load ended: its report says lacked none`), (0, ZA.reportFirstViewUnshown)(iw, fP, lP, SP, nG), "hidden" !== PP && "pagehide" !== PP || (0, ZA.flushCrashReports)(gJ.b)
+       Gt.bound && null === Gt.wait && console.warn(`${xb} the first view's wait couldn't be read as the load ended: its report says lacked none`), (0, DL.reportFirstViewUnshown)(ue, Rt, Gt, bt, BU), "hidden" !== tt && "pagehide" !== tt || (0, DL.flushCrashReports)(Tp.b)
```

#### 973. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8824-L8825` → after: `L8938-L8939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8938-L8939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8938-L8939) · [Before (L8824-L8825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8824-L8825)

```diff
-       const JP = (0, QP.h)(),
-         RP = (0, QP.q)(),
+       const pt = (0, xt.k)(),
+         ht = (0, xt.t)(),
```

#### 974. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8829` → after: `L8943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8943) · [Before (L8829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8829)

```diff
-         cause: (0, cA.j)(fP, AP),
+         cause: (0, ZL.o)(Rt, Lt),
```

#### 975. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8845` → after: `L8961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8961) · [Before (L8845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8845)

```diff
-         return 0 !== (PP & qR.X[RP])
+         return 0 !== (tt & yh.Z[ht])
```

#### 976. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8865` → after: `L8981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8981) · [Before (L8865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8865)

```diff
-         for (const sP of og(AP))(0, yP.x)(sP, fP)
+         for (const At of am(Lt))(0, rt.y)(At, Rt)
```

#### 977. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8867-L8868` → after: `L8983-L8984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8983-L8984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8983-L8984) · [Before (L8867-L8868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8867-L8868)

```diff
-       if (null === Dw && Fg() && (Dw = performance.now()), null === Dl || 0 === (PP.headerWord(qR.K.LoadSteps) & qR.V.PlayerBound) ? hw = null : hw ??= performance.now(), null === hl && null === Dl) return;
-       null === Dw || Tw || (Tw = !0, (0, yP.D)("wasm_startup_loaded", Dw));
+       if (null === Me && Jm() && (Me = performance.now()), null === MG || 0 === (tt.headerWord(yh.K.LoadSteps) & yh.X.PlayerBound) ? je = null : je ??= performance.now(), null === jG && null === MG) return;
+       null === Me || Ce || (Ce = !0, (0, rt.B)("wasm_startup_loaded", Me));
```

#### 978. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8870` → after: `L8986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8986) · [Before (L8870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8870)

```diff
-       null !== Dl ? RP = -1 : !0 === (null === (JP = Kl) || void 0 === JP ? void 0 : JP.activated) && (RP = ~qR.X.TerrainDrawn);
+       null !== MG ? ht = -1 : !0 === (null === (pt = HG) || void 0 === pt ? void 0 : pt.activated) && (ht = ~yh.Z.TerrainDrawn);
```

#### 979. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8875-L8877` → after: `L8991-L8992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8991-L8992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8991-L8992) · [Before (L8875-L8877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8875-L8877)

```diff
-       var sP, SP, GP;
-       0 !== (AP & qR.X.PlayerChunk) && (Yw.playerChunk(fP, document.hidden), iw = null !== (sP = null !== (SP = null === (GP = Ol) || void 0 === GP ? void 0 : GP.game) && void 0 !== SP ? SP : al) && void 0 !== sP ? sP : "", (0, ZA.warmCrashCounts)());
-       for (const lP of og(AP))(0, yP.D)(lP, fP)
+       0 !== (Lt & yh.Z.PlayerChunk) && (se.done(), Xe.playerChunk(Rt, document.hidden), ue = Nm(), (0, DL.warmCrashCounts)());
+       for (const At of am(Lt))(0, rt.B)(At, Rt)
```

#### 980. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8910` → after: `L9025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9025) · [Before (L8910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8910)

```diff
-       Bw = !0, Xw.stop(), Nw.end(), (0, IS.endLookDebugTake)(), zS = null, KI(), (0, BP.L)().unlockPointer(), (0, BP.H)(null), null === (PP = BG) || void 0 === PP || PP(), BG = null, null === (JP = (0, QP.q)()) || void 0 === JP || JP.followCursorAim(null), (0, wR.A)(), (0, QP.f)( … [truncated]
+       ze = !0, ve.stop(), ye.end(), (0, Tb.endLookDebugTake)(), ib = null, zk(), (0, wt.K)().unlockPointer(), (0, wt.I)(null), null === (tt = HU) || void 0 === tt || tt(), HU = null, null === (pt = (0, xt.t)()) || void 0 === pt || pt.followCursorAim(null), (0, mh.F)(), (0, xt.h)( … [truncated]
```

#### 981. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8912` → after: `L9027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9027) · [Before (L8912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8912)

```diff
-       FG = null, LP && (LP.stop(), Pj(LP)), null === (jP = bG) || void 0 === jP || jP.dispose(), bG = null, null === (vP = VG) || void 0 === vP || vP.dispose(), VG = null, QG = null, null === (yP = MG) || void 0 === yP || yP(), MG = null, null === (zP = dG) || void 0 === zP || zP … [truncated]
+       vU = null, qt && (qt.stop(), fT(qt)), null === (Tt = SU) || void 0 === Tt || Tt.dispose(), SU = null, null === (Ot = JU) || void 0 === Ot || Ot.dispose(), JU = null, VU = null, null === (rt = zU) || void 0 === rt || rt(), zU = null, null === (ft = wU) || void 0 === ft || ft … [truncated]
```

#### 982. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8918-L8919` → after: `L9033-L9034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9033-L9034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9033-L9034) · [Before (L8918-L8919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8918-L8919)

```diff
-         console.warn(`${KS} the sky's images didn't release`, ZP)
-       }(0, Ts.g)(null), null === (xP = yG) || void 0 === xP || xP.pagePreviews().endSession(null === (0, oJ.o)())
+         console.warn(`${xb} the sky's images didn't release`, It)
+       }(0, MA.i)(null), null === (it = KU) || void 0 === it || it.pagePreviews().endSession(null === (0, gp.k)())
```

#### 983. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8924-L8930` → after: `L9039-L9045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9039-L9045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9039-L9045) · [Before (L8924-L8930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8924-L8930)

```diff
-       const fP = null !== (RP = null === (AP = FG) || void 0 === AP ? void 0 : AP.details()) && void 0 !== RP ? RP : {},
-         sP = PP.site === QS || PP.site === CS || PP.site === ZA.RENDER_RELOAD_SITE || PP.site === MS ? PP.error instanceof WebAssembly.RuntimeError || PP.error instanceof tR.d : !(0, uR.p)(PP.error) && (0, JA.K)(PP);
-       sP && PP.error instanceof Error && (0, oJ.X)(PP.error);
-       const SP = sP || PP.site === JA.B ? (0, ZA.readTrap)(PP.error) : null,
-         GP = null !== SP && (0, KR.g)(SP.kind, SP.refusedBytes) ? SP.refusedBytes : 0,
-         lP = (0, pA.l)(),
-         wP = null === kG ? (0, Ls.t)(function() {
+       const Rt = null !== (ht = null === (Lt = vU) || void 0 === Lt ? void 0 : Lt.details()) && void 0 !== ht ? ht : {},
+         At = tt.site === Vb || tt.site === cb || tt.site === DL.RENDER_RELOAD_SITE || tt.site === zb ? tt.error instanceof WebAssembly.RuntimeError || tt.error instanceof Eh.d : !(0, pL.s)(tt.error) && (0, RL.L)(tt);
+       At && tt.error instanceof Error && (0, gp.T)(tt.error);
+       const bt = At || tt.site === RL.x ? (0, DL.readTrap)(tt.error) : null,
+         Ut = null !== bt && (0, xh.h)(bt.kind, bt.refusedBytes) ? bt.refusedBytes : 0,
+         Gt = (0, IL.p)(),
+         et = null === ZU ? (0, IA.m)(function() {
```

#### 984. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8932` → after: `L9047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9047) · [Before (L8932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8932)

```diff
-             return (0, oJ.w)().buffer.byteLength
+             return (0, gp.o)().buffer.byteLength
```

#### 985. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8937` → after: `L9052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9052) · [Before (L8937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8937)

```diff
-         IP = GP > 0 && !wP && Rg() && !(0, ds.d)() ? (0, pA.n)() : void 0;
+         kt = Ut > 0 && !et && km() && !(0, wA.d)() ? (0, IL.t)() : void 0;
```

#### 986. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8939` → after: `L9054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9054) · [Before (L8939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8939)

```diff
-       if (Kg(), (0, ds.d)()) return kw.releaseNow(), console.warn(`${KS} the session stopped at ${PP.site} as the page reloads`, PP.error), void((0, uR.p)(PP.error) || (null === (gP = PP.header) || void 0 === gP ? void 0 : gP.lastError) === kR.B.CoreBusy || (0, ZA.reportStoppedCo … [truncated]
+       if (RT(), (0, wA.d)()) return we.releaseNow(), console.warn(`${xb} the session stopped at ${tt.site} as the page reloads`, tt.error), void((0, pL.s)(tt.error) || (null === (mt = tt.header) || void 0 === mt ? void 0 : mt.lastError) === Zh.F.CoreBusy || (0, DL.reportStoppedCo … [truncated]
```

#### 987. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8957-L8958` → after: `L9072-L9073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9072-L9073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9072-L9073) · [Before (L8957-L8958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8957-L8958)

```diff
-       Kw = !0, (0, YA.P)(), null === (JP = Cl) || void 0 === JP || JP.abort(), Cl = null, rs.e.release();
-       const SP = qw ? null !== (RP = AP.cancel) && void 0 !== RP ? RP : "general:back" : null;
+       ce = !0, se.done(), (0, sL.db)(), null === (pt = zG) || void 0 === pt || pt.abort(), zG = null, uA.d.release();
+       const bt = xe ? null !== (ht = Lt.cancel) && void 0 !== ht ? ht : "general:back" : null;
```

#### 988. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8962` → after: `L9077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9077) · [Before (L8962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8962)

```diff
-           if (null === RP || yR(!1) || yR(!0)) return void(0, gJ.h)();
+           if (null === ht || Kh(!1) || Kh(!0)) return void(0, Tp.g)();
```

#### 989. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8965` → after: `L9080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9080) · [Before (L8965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8965)

```diff
-         qw && (0, gJ.d)("/")
+         xe && (0, Tp.f)("/")
```

#### 990. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8977` → after: `L9092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9092) · [Before (L8977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8977)

```diff
-       return !(RP - pl[PP] < AG) && (pl[PP] = RP, console.warn(`${KS} ${JP}`), !0)
+       return !(ht - oG[tt] < AU) && (oG[tt] = ht, console.warn(`${xb} ${pt}`), !0)
```

#### 991. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8986` → after: `L9101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9101) · [Before (L8986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8986)

```diff
-       sP !== xl && Cg("dropped", `${sP} records dropped so far (input ${JP.dropped}, options ${fP}, net ${RP.dropped}, worker ${AP.dropped}, net-out ${Ll})`) && (xl = sP)
+       At !== IG && UT("dropped", `${At} records dropped so far (input ${pt.dropped}, options ${Rt}, net ${ht.dropped}, worker ${Lt.dropped}, net-out ${QG})`) && (IG = At)
```

#### 992. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8991` → after: `L9106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9106) · [Before (L8991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8991)

```diff
-       const RP = (0, aA.g)();
+       const ht = (0, XL.c)();
```

#### 993. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8993` → after: `L9108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9108) · [Before (L8993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8993)

```diff
-       const AP = (0, oA.q)(RP);
+       const Lt = (0, nL.o)(ht);
```

#### 994. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8996` → after: `L9111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9111) · [Before (L8996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8996)

```diff
-         horizontal: Math.min(AP.horizontal, null !== (PP = null === (JP = FG) || void 0 === JP ? void 0 : JP.shedDistanceInUse()) && void 0 !== PP ? PP : 1 / 0)
+         horizontal: Math.min(Lt.horizontal, null !== (tt = null === (pt = vU) || void 0 === pt ? void 0 : pt.shedDistanceInUse()) && void 0 !== tt ? tt : 1 / 0)
```

#### 995. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9004` → after: `L9119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9119) · [Before (L9004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9004)

```diff
-         samples: El ? ww : null,
+         samples: pe ? Te : null,
```

#### 996. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9006` → after: `L9121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9121) · [Before (L9006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9006)

```diff
-         renderDistance: null !== (JP = null === (RP = Ug()) || void 0 === RP ? void 0 : RP.horizontal) && void 0 !== JP ? JP : null
+         renderDistance: null !== (pt = null === (ht = eT()) || void 0 === ht ? void 0 : ht.horizontal) && void 0 !== pt ? pt : null
```

#### 997. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9011` → after: `L9126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9126) · [Before (L9011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9011)

```diff
-       al = PP, (0, YA.H)()
+       lG = tt, (0, sL.S)()
```

#### 998. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9019-L9020` → after: `L9134-L9135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9134-L9135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9134-L9135) · [Before (L9019-L9020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9019-L9020)

```diff
-         renderDistance: null !== (JP = null === AP || void 0 === AP ? void 0 : AP.horizontal) && void 0 !== JP ? JP : null,
-         renderDistanceVertical: null !== (RP = null === AP || void 0 === AP ? void 0 : AP.vertical) && void 0 !== RP ? RP : null,
+         renderDistance: null !== (pt = null === Lt || void 0 === Lt ? void 0 : Lt.horizontal) && void 0 !== pt ? pt : null,
+         renderDistanceVertical: null !== (ht = null === Lt || void 0 === Lt ? void 0 : Lt.vertical) && void 0 !== ht ? ht : null,
```

#### 999. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9023` → after: `L9138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9138) · [Before (L9023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9023)

```diff
-         renderBackend: (0, ds.G)(),
+         renderBackend: (0, wA.A)(),
```

#### 1000. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9025` → after: `L9140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9140) · [Before (L9025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9025)

```diff
-         ...(0, iA.e)(al)
+         ...(0, dL.b)(lG)
```

#### 1001. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9032` → after: `L9147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9147) · [Before (L9032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9032)

```diff
-       const fP = null !== (PP = null === (JP = Iw) || void 0 === JP ? void 0 : JP.canvas) && void 0 !== PP ? PP : null;
+       const Rt = null !== (tt = null === (pt = Oe) || void 0 === pt ? void 0 : pt.canvas) && void 0 !== tt ? tt : null;
```

#### 1002. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9035-L9037` → after: `L9150-L9152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9150-L9152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9150-L9152) · [Before (L9035-L9037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9035-L9037)

```diff
-         renderBackend: (0, ds.G)(),
-         canvasW: null !== (RP = null === fP || void 0 === fP ? void 0 : fP.width) && void 0 !== RP ? RP : null,
-         canvasH: null !== (AP = null === fP || void 0 === fP ? void 0 : fP.height) && void 0 !== AP ? AP : null,
+         renderBackend: (0, wA.A)(),
+         canvasW: null !== (ht = null === Rt || void 0 === Rt ? void 0 : Rt.width) && void 0 !== ht ? ht : null,
+         canvasH: null !== (Lt = null === Rt || void 0 === Rt ? void 0 : Rt.height) && void 0 !== Lt ? Lt : null,
```

#### 1003. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9046` → after: `L9161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9161) · [Before (L9046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9046)

```diff
-       console.info(`${KS} wasm memory at the session's end`, PP.details());
+       console.info(`${xb} wasm memory at the session's end`, tt.details());
```

#### 1004. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9058` → after: `L9173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9173) · [Before (L9058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9058)

```diff
-         renderBackend: null !== (JP = (0, ds.G)()) && void 0 !== JP ? JP : "none",
+         renderBackend: null !== (pt = (0, wA.A)()) && void 0 !== pt ? pt : "none",
```

#### 1005. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9060` → after: `L9175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9175) · [Before (L9060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9060)

```diff
-         deviceMemory: String(null !== sP && void 0 !== sP ? sP : "unreported")
+         deviceMemory: String(null !== At && void 0 !== At ? At : "unreported")
```

#### 1006. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9068` → after: `L9183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9183) · [Before (L9068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9068)

```diff
-         PP.crash(JA.E, RP)
+         tt.crash(RL.B, ht)
```

#### 1007. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9073` → after: `L9188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9188) · [Before (L9073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9073)

```diff
-       return XG ??= RP.e(93).then((() => RP(58657))).catch((PP => {
+       return PU ??= ht.e(93).then((() => ht(58800))).catch((tt => {
```

#### 1008. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9122` → after: `L9237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9237) · [Before (L9122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9122)

```diff
-         const SP = await (0, Vf.j)(PP, {
+         const bt = await (0, pA.n)(tt, {
```

#### 1009. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9127` → after: `L9242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9242) · [Before (L9127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9127)

```diff
-           reload: gJ.h
+           reload: Tp.g
```

#### 1010. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9141` → after: `L9256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9256) · [Before (L9141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9141)

```diff
-         } = await RP.e(140).then((() => RP(45425)));
+         } = await ht.e(140).then((() => ht(45709)));
```

#### 1011. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9169` → after: `L9284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9284) · [Before (L9169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9169)

```diff
-       vj || (vj = !0, aJ = (PP, JP) => (0, pJ.x)(xJ.g.get().getCurrentLanguageCode(), PP, JP), Vw("play", wJ), (0, jP.o)(new mj), GP.gameBridge.attach(uP), Tj().catch((() => {})), (0, QP.t)((PP => {
+       lT || (lT = !0, Cp = (tt, pt) => (0, ip.w)(qp.f.get().getCurrentLanguageCode(), tt, pt), hk("play", kp), (0, Tt.m)(new HT), Ut.gameBridge.attach(tp), vT().catch((() => {})), (0, xt.v)((tt => {
```

#### 1012. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9179-L9181` → after: `L9294-L9296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9294-L9296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9294-L9296) · [Before (L9179-L9181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9179-L9181)

```diff
-       booted: sP.p.INITIALISE_NOA,
-       texturesIn: sP.p.REGISTRATION,
-       modelsIn: sP.p.SETUP_LIFEFORMS
+       booted: At.k.INITIALISE_NOA,
+       texturesIn: At.k.REGISTRATION,
+       modelsIn: At.k.SETUP_LIFEFORMS
```

#### 1013. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9185` → after: `L9300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9300) · [Before (L9185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9185)

```diff
-       lP.m.lg("matchmakeAndPlayStepCompleted", {
+       Gt.m.bm("matchmakeAndPlayStepCompleted", {
```

#### 1014. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9196-L9198` → after: `L9311-L9313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9311-L9313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9311-L9313) · [Before (L9196-L9198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9196-L9198)

```diff
-       } = (0, jP.c)();
-       if (PP.code === AP.b.serverUpdating.code && !(0, jP.l)()) return (new mj).leaveLive(), void Dj(JP, RP);
-       kP.e.leftGame(JP, PP.code), lP.m.lg("unwantedLeftGame", {
+       } = (0, Tt.d)();
+       if (tt.code === Lt.c.serverUpdating.code && !(0, Tt.i)()) return (new HT).leaveLive(), void nT(pt, ht);
+       nt.d.leftGame(pt, tt.code), Gt.m.bm("unwantedLeftGame", {
```

#### 1015. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9213` → after: `L9328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9328) · [Before (L9213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9213)

```diff
-       } : "gameOrPluginKick" === PP.name ? (0, WJ.c)(PP.reason) : `You have disconnected from the server.\n${PP.reason}`
+       } : "gameOrPluginKick" === tt.name ? (0, Xp.c)(tt.reason) : `You have disconnected from the server.\n${tt.reason}`
```

#### 1016. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9218` → after: `L9333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9333) · [Before (L9218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9218)

```diff
-       AP = (0, wP.v)(PP, JP), Promise.resolve().then((() => RP(1857))).then((PP => {
+       Lt = (0, et.x)(tt, pt), Promise.resolve().then((() => ht(1847))).then((tt => {
```

#### 1017. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9224` → after: `L9339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9339) · [Before (L9224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9224)

```diff
-         console.warn("[bloxd-wasm-client] the page's router didn't navigate: loading the page instead", PP), (0, gJ.d)(AP)
+         console.warn("[bloxd-wasm-client] the page's router didn't navigate: loading the page instead", tt), (0, Tp.f)(Lt)
```

#### 1018. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9229` → after: `L9344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9344) · [Before (L9229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9229)

```diff
-       return yj ??= Promise.all([RP.e(94), RP.e(98), RP.e(95), RP.e(99), RP.e(96), RP.e(97), RP.e(120), RP.e(342), RP.e(343), RP.e(116), RP.e(231), RP.e(276), RP.e(259), RP.e(60)]).then((() => RP(45383))).then((PP => {
+       return XT ??= Promise.all([ht.e(94), ht.e(98), ht.e(95), ht.e(99), ht.e(96), ht.e(97), ht.e(120), ht.e(346), ht.e(347), ht.e(116), ht.e(232), ht.e(282), ht.e(264), ht.e(60)]).then((() => ht(45658))).then((tt => {
```

#### 1019. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9236` → after: `L9351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9351) · [Before (L9236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9236)

```diff
-                 null === JP || JP.isStopped || Bw ? console.warn(`${KS} the play sources threw as they attached, after the client stopped`, PP) : Bg({
+                 null === pt || pt.isStopped || ze ? console.warn(`${xb} the play sources threw as they attached, after the client stopped`, tt) : AT({
```

#### 1020. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9245` → after: `L9360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9360) · [Before (L9245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9245)

```diff
-         throw yj = null, new QP.b(PP)
+         throw XT = null, new xt.d(tt)
```

#### 1021. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9255` → after: `L9370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9370) · [Before (L9255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9255)

```diff
-       const GP = (0, gP.h)();
+       const Ut = (0, mt.g)();
```

#### 1022. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9268` → after: `L9383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9383) · [Before (L9268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9268)

```diff
-           SP = JP.place.gameNameWithVariation, await (0, zP.c)();
+           bt = pt.place.gameNameWithVariation, await (0, ft.e)();
```

#### 1023. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9270` → after: `L9385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9385) · [Before (L9270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9270)

```diff
-             target: await (0, AJ.e)(PP.userContext, JP.place, Ig(), GP),
+             target: await (0, Rp.f)(tt.userContext, pt.place, qm(), Ut),
```

#### 1024. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9272` → after: `L9387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9387) · [Before (L9272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9272)

```diff
-             freshMs: AJ.d
+             freshMs: Rp.e
```

#### 1025. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9278` → after: `L9393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9393) · [Before (L9278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9278)

```diff
-             (0, ZA.reportPageJoinFailure)(PP, nG, JP)
+             se.done(), (0, DL.reportPageJoinFailure)(tt, BU, pt)
```

#### 1026. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9297-L9298` → after: `L9412-L9413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9412-L9413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9412-L9413) · [Before (L9297-L9298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9297-L9298)

```diff
-             (0, gP.p)((() => {
-               PP.endJoinAd() && ((0, yP.v)(), oP.adEnded())
+             (0, mt.q)((() => {
+               tt.endJoinAd() && ((0, rt.w)(), ut.adEnded())
```

#### 1027. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9301` → after: `L9416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9416) · [Before (L9301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9301)

```diff
-           return pj || (pj = !0, (0, cP.e)()), zj ? (Hj(sP.p.CONNECT_TO_GAME_SERVER), Hj(sP.p.SHADER_PACK), function() {
+           return dT || (dT = !0, (0, gt.c)()), sT ? (PT(At.k.CONNECT_TO_GAME_SERVER), PT(At.k.SHADER_PACK), function() {
```

#### 1028. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9309` → after: `L9424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9424) · [Before (L9309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9309)

```diff
-               return null !== (PP = null === (JP = uG) || void 0 === JP ? void 0 : JP.couldntRunInJoinedGame()) && void 0 !== PP ? PP : null
+               return null !== (tt = null === (pt = pG) || void 0 === pt ? void 0 : pt.couldntRunInJoinedGame()) && void 0 !== tt ? tt : null
```

#### 1029. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9312` → after: `L9427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9427) · [Before (L9312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9312)

```diff
-           }(), fP.e.value(void 0)) : Wj("The server ended the game as it joined");
+           }(), Rt.d.value(void 0)) : xT("The server ended the game as it joined");
```

#### 1030. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9316` → after: `L9431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9431) · [Before (L9316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9316)

```diff
-             if ((wP.error instanceof JJ.m || wP.error instanceof JJ.d) && wP.error.code === AP.b.serverUpdating.code) {
+             if ((et.error instanceof hp.m || et.error instanceof hp.e) && et.error.code === Lt.c.serverUpdating.code) {
```

#### 1031. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9321` → after: `L9436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9436) · [Before (L9321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9321)

```diff
-               } = (0, jP.c)();
+               } = (0, Tt.d)();
```

#### 1032. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9324` → after: `L9439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9439) · [Before (L9324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9324)

```diff
-             return wP.error instanceof IJ.d ? fP.e.errorWithCode(wP.error.messageKey, sP.p.SHADER_PACK, {
+             return et.error instanceof mp.e ? Rt.d.errorWithCode(et.error.messageKey, At.k.SHADER_PACK, {
```

#### 1033. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9326-L9330` → after: `L9441-L9445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9441-L9445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9441-L9445) · [Before (L9326-L9330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9326-L9330)

```diff
-             }) : fP.e.errorWithCode(function(PP) {
-               if (PP instanceof JJ.u || PP instanceof dP.e) return PP.message;
-               if (aj(PP)) return (0, PJ.h)(PP.code, PP.serverText);
-               return PJ.e
-             }(wP.error), sP.p.CONNECT_TO_GAME_SERVER, {
+             }) : Rt.d.errorWithCode(function(tt) {
+               if (tt instanceof hp.x || tt instanceof yt.i) return tt.message;
+               if (yT(tt)) return (0, pp.i)(tt.code, tt.serverText);
+               return pp.d
+             }(et.error), At.k.CONNECT_TO_GAME_SERVER, {
```

#### 1034. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9334-L9336` → after: `L9449-L9451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9449-L9451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9449-L9451) · [Before (L9334-L9336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9334-L9336)

```diff
-               joinFailure: (0, RJ.g)(wP.error),
-               rematch: (0, qP.b)(wP.error),
-               gameRefused: (0, eP.b)(wP.error)
+               joinFailure: (0, Lp.j)(et.error),
+               rematch: (0, vt.c)(et.error),
+               gameRefused: (0, Zt.d)(et.error)
```

#### 1035. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9342` → after: `L9457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9457) · [Before (L9342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9342)

```diff
-         case "NR":
+         case "pA":
```

#### 1036. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9348` → after: `L9463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9463) · [Before (L9348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9348)

```diff
-       return PP instanceof JJ.m || PP instanceof JJ.d && "attach" !== PP.stage
+       return tt instanceof hp.m || tt instanceof hp.e && "attach" !== tt.stage
```

#### 1037. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9352` → after: `L9467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9467) · [Before (L9352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9352)

```diff
-       return !(PP instanceof JJ.u) && !aj(PP) && void 0 === (0, RJ.b)(PP)
+       return !(tt instanceof hp.x) && !yT(tt) && void 0 === (0, Lp.b)(tt)
```

#### 1038. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9356` → after: `L9471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9471) · [Before (L9356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9356)

```diff
-       return aj(PP) ? PP instanceof JJ.d && (0, PJ.f)(PP.code).requiresRefresh ? "medium" : "low" : Yj(PP) || PP instanceof JJ.u ? "medium" : "low"
+       return yT(tt) ? tt instanceof hp.e && (0, pp.e)(tt.code).requiresRefresh ? "medium" : "low" : NT(tt) || tt instanceof hp.x ? "medium" : "low"
```

#### 1039. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9360` → after: `L9475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9475) · [Before (L9360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9360)

```diff
-       return fP.e.errorWithCode(PP, sP.p.CONNECT_TO_GAME_SERVER, {
+       return Rt.d.errorWithCode(tt, At.k.CONNECT_TO_GAME_SERVER, {
```

#### 1040. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9362` → after: `L9477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9477) · [Before (L9362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9362)

```diff
-         NR: !0
+         pA: !0
```

#### 1041. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9370` → after: `L9485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9485) · [Before (L9370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9370)

```diff
-           (0, vP.e)(!0 === (null === (JP = (0, KP.k)()) || void 0 === JP || null === (RP = JP.currentViewer) || void 0 === RP ? void 0 : RP.unsavedChanges), PP)
+           (0, Ot.b)(!0 === (null === (pt = (0, Nt.m)()) || void 0 === pt || null === (ht = pt.currentViewer) || void 0 === ht ? void 0 : ht.unsavedChanges), tt)
```

#### 1042. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9377` → after: `L9492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9492) · [Before (L9377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9377)

```diff
-         zj = !1, (0, FP.i)();
+         sT = !1, (0, Ft.f)();
```

#### 1043. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9380` → after: `L9495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9495) · [Before (L9380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9380)

```diff
-           null === (JP = (0, QP.q)()) || void 0 === JP || JP.clearWasmCameraScreen()
+           null === (pt = (0, xt.t)()) || void 0 === pt || pt.clearWasmCameraScreen()
```

#### 1044. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9386` → after: `L9501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9501) · [Before (L9386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9386)

```diff
-         } = (0, jP.c)();
+         } = (0, Tt.d)();
```

#### 1045. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9390` → after: `L9505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9505) · [Before (L9390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9390)

```diff
-           (0, jP.r)({
+           (0, Tt.n)({
```

#### 1046. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9392` → after: `L9507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9507) · [Before (L9392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9392)

```diff
-           }), lP.m.lg("leaveGame", {
+           }), Gt.m.bm("leaveGame", {
```

#### 1047. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9394` → after: `L9509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9509) · [Before (L9394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9394)

```diff
-           }), (0, IP.D)()
+           }), (0, kt.K)()
```

#### 1048. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9402` → after: `L9517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9517) · [Before (L9402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9402)

```diff
-   45303: (PP, JP, RP) => {
+   45610: (tt, pt, ht) => {
```

#### 1049. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9405-L9407` → after: `L9522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9522) · [Before (L9405-L9407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9405-L9407)

```diff
-       f: () => AP,
-       h: () => GP,
-       j: () => SP
+       e: () => bt
```

#### 1050. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9419` → after: `L9534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9534) · [Before (L9419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9419)

```diff
-       return `it sent no start within ${Math.round(PP)} ms`
+       return `it sent no start within ${Math.round(tt)} ms`
```

#### 1051. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9462` → after: `L9577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9577) · [Before (L9462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9462)

```diff
-   43935: (PP, JP, RP) => {
+   44235: (tt, pt, ht) => {
```

#### 1052. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9466-L9467` → after: `L9581-L9582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9581-L9582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9581-L9582) · [Before (L9466-L9467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9466-L9467)

```diff
-     var AP = RP(457),
-       fP = RP(779);
+     var Lt = ht(432),
+       Rt = ht(741);
```

#### 1053. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9472-L9473` → after: `L9587-L9588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9587-L9588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9587-L9588) · [Before (L9472-L9473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9472-L9473)

```diff
-       const JP = (0, AP.ec)(PP);
-       return "greenville" === JP ? !(0, AP.ac)(PP) : "classic" !== JP ? sP.has(JP) : !(0, fP.o)(PP) && !SP.has((0, AP.ac)(PP))
+       const pt = (0, Lt.gc)(tt);
+       return "greenville" === pt ? !(0, Lt._b)(tt) : "classic" !== pt ? At.has(pt) : !(0, Rt.j)(tt) && !bt.has((0, Lt._b)(tt))
```

#### 1054. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9476` → after: `L9591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9591) · [Before (L9476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9476)

```diff
-   41645: (PP, JP, RP) => {
+   41916: (tt, pt, ht) => {
```

#### 1055. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9481-L9482` → after: `L9596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9596) · [Before (L9481-L9482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9481-L9482)

```diff
-       B: () => iP,
-       D: () => lP,
+       A: () => Gt,
```

#### 1056. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9484` → after: `L9598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9598) · [Before (L9484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9484)

```diff
-       F: () => xP,
+       G: () => it,
```

#### 1057. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9488` → after: `L9603-L9604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9603-L9604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9603-L9604) · [Before (L9488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9488)

```diff
-       j: () => OP,
+       i: () => Wt,
+       l: () => Ut,
```

#### 1058. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9490-L9493` → after: `L9606-L9608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9606-L9608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9606-L9608) · [Before (L9490-L9493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9490-L9493)

```diff
-       q: () => GP,
-       t: () => SP,
-       u: () => sP,
-       y: () => mP
+       o: () => At,
+       s: () => Xt,
+       w: () => jt
```

#### 1059. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9517` → after: `L9632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9632) · [Before (L9517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9517)

```diff
-       return `~${function(PP){return PP.length<2?PP:":"===PP[1]?PP[0]:PP[0]+PP[1]}(JP)}~${PP}`
+       return `~${function(tt){return tt.length<2?tt:":"===tt[1]?tt[0]:tt[0]+tt[1]}(pt)}~${tt}`
```

#### 1060. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9586` → after: `L9701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9701) · [Before (L9586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9586)

```diff
-       if (fP <= JP) return `t ${PP}`;
+       if (Rt <= pt) return `t ${tt}`;
```

#### 1061. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9638` → after: `L9753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9753) · [Before (L9638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9638)

```diff
-   45240: (PP, JP, RP) => {
+   45537: (tt, pt, ht) => {
```

#### 1062. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9640` → after: `L9755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9755) · [Before (L9640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9640)

```diff
-       c: () => AP
+       d: () => Lt
```

#### 1063. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9666` → after: `L9781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9781) · [Before (L9666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9666)

```diff
-   42766: (PP, JP, RP) => {
+   43024: (tt, pt, ht) => {
```

#### 1064. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9670` → after: `L9785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9785) · [Before (L9670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9670)

```diff
-     var AP = RP(3038);
+     var Lt = ht(3042);
```

#### 1065. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9674` → after: `L9789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9789) · [Before (L9674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9674)

```diff
-       const PP = () => (0, AP.D)();
+       const tt = () => (0, Lt.y)();
```

#### 1066. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9676-L9678` → after: `L9791-L9793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9791-L9793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9791-L9793) · [Before (L9676-L9678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9676-L9678)

```diff
-         memoryBytes: () => (0, AP.w)().buffer.byteLength,
-         reserveUpFront: JP => PP().sw(JP),
-         reserveAhead: JP => PP().ll(JP),
+         memoryBytes: () => (0, Lt.o)().buffer.byteLength,
+         reserveUpFront: pt => tt().Hm(pt),
+         reserveAhead: pt => tt().xm(pt),
```

#### 1067. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9680` → after: `L9795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9795) · [Before (L9680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9680)

```diff
-           PP().wg(JP)
+           tt().Vm(pt)
```

#### 1068. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9682` → after: `L9797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9797) · [Before (L9682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9682)

```diff
-         lowWater: () => fP[PP().EG()] ?? "none",
+         lowWater: () => Rt[tt().wm()] ?? "none",
```

#### 1069. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9684` → after: `L9799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9799) · [Before (L9684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9684)

```diff
-           const JP = new Uint32Array((0, AP.w)().buffer, PP, 17),
+           const pt = new Uint32Array((0, Lt.o)().buffer, tt, 17),
```

#### 1070. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9705-L9707` → after: `L9820-L9822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9820-L9822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9820-L9822) · [Before (L9705-L9707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9705-L9707)

```diff
-         }(PP().eg()),
-         takeBallast: () => PP().Kg(),
-         takePressure: () => PP().Bg()
+         }(tt().zm()),
+         takeBallast: () => tt().am(),
+         takePressure: () => tt().Em()
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530)

#### 1. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L4-L5)

```diff
-   68266: (PP, JP, RP) => {
-     PP.exports = RP.p + "static/media/bloxd_wasm_recorder_bg.13626a3c03ea5f65de75.wasm"
+   68438: (tt, pt, ht) => {
+     tt.exports = ht.p + "static/media/bloxd_wasm_recorder_bg.2f3666921f5d7064c918.wasm"
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L7` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L7) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L7)

```diff
-   68258: (PP, JP, RP) => {
+   68431: (tt, pt, ht) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L19-L21` → after: `L19-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L19-L21) · [Before (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L19-L21)

```diff
-       NwP: () => fP,
-       lgP: () => mP,
-       ES: () => sP,
+       Wet: () => Rt,
+       pmt: () => Xt,
+       ym: () => At,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L24-L26` → after: `L24-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L24-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L24-L26) · [Before (L24-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L24-L26)

```diff
-       BG: () => SP,
-       ZlP: () => GP,
-       WwP: () => lP
+       Nm: () => bt,
+       TGt: () => Ut,
+       Yet: () => Gt
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L35` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L35) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L35)

```diff
-         hP.ILgu(PP, 0)
+         Dt.Z2Td(tt, 0)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L38` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L38) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L38)

```diff
-         return 0 !== hP.eERa(this.__wbg_ptr)
+         return 0 !== Dt.bL4L(this.__wbg_ptr)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L41-L59` → after: `L41-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L41-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L41-L59) · [Before (L41-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L41-L59)

```diff
-         return 0 !== hP.CFoy(this.__wbg_ptr, PP, JP)
-       }
-       mwP(PP) {
-         return hP.nSNx(this.__wbg_ptr, PP) >>> 0
-       }
-       iwP() {
-         hP.kIPl(this.__wbg_ptr)
-       }
-       YwP() {
-         return hP.ao23(this.__wbg_ptr) >>> 0
-       }
-       awP() {
-         return hP.PfbJ(this.__wbg_ptr)
-       }
-       XwP() {
-         return hP.sAsB(this.__wbg_ptr) >>> 0
- ... (3 more removed lines; see GitHub link above)
+         return 0 !== Dt.QDys(this.__wbg_ptr, tt, pt)
+       }
+       Bet(tt) {
+         return Dt.ly5A(this.__wbg_ptr, tt) >>> 0
+       }
+       Qet() {
+         Dt.lPeo(this.__wbg_ptr)
+       }
+       Iet() {
+         return Dt.hYTe(this.__wbg_ptr) >>> 0
+       }
+       oet() {
+         return Dt.w0xb(this.__wbg_ptr)
+       }
+       Cet() {
+         return Dt.Biue(this.__wbg_ptr) >>> 0
+ ... (3 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L62` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L62) · [Before (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L62)

```diff
-         return hP.uonH(this.__wbg_ptr, PP) >>> 0
+         return Dt.NyMK(this.__wbg_ptr, tt) >>> 0
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L65` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L65) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L65)

```diff
-         const PP = hP.J3lT();
+         const tt = Dt.H6qZ();
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L68-L75` → after: `L68-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L68-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L68-L75) · [Before (L68-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L68-L75)

```diff
-       OwP() {
-         return hP.ltPm(this.__wbg_ptr) >>> 0
-       }
-       wgP() {
-         return hP.pnaH(this.__wbg_ptr) >>> 0
-       }
-       TwP(PP, JP, RP) {
-         return 0 !== hP.Ulmz(this.__wbg_ptr, PP, JP, RP)
+       Det() {
+         return Dt.hVUm(this.__wbg_ptr) >>> 0
+       }
+       hmt() {
+         return Dt.EMNC(this.__wbg_ptr) >>> 0
+       }
+       iet(tt, pt, ht) {
+         return 0 !== Dt.Zsc7(this.__wbg_ptr, tt, pt, ht)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L78` → after: `L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L78) · [Before (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L78)

```diff
-         return hP.Vzcp(this.__wbg_ptr, PP) >>> 0
+         return Dt.zC8P(this.__wbg_ptr, tt) >>> 0
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L81` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L81) · [Before (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L81)

```diff
-         return hP.q1ic(this.__wbg_ptr) >>> 0
+         return Dt.Mafx(this.__wbg_ptr) >>> 0
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L107` → after: `L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L107) · [Before (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L107)

```diff
-         }(PP, hP.Nh3p, hP.EeKC),
+         }(tt, Dt.tb7i, Dt.hfzC),
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L109` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L109) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L109)

```diff
-         fP = hP.aDLJ(RP, AP, JP);
+         Rt = Dt.mASG(ht, Lt, pt);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L114-L122` → after: `L114-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L114-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L114-L122) · [Before (L114-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L114-L122)

```diff
-       hP.r1az()
-     }
- 
-     function GP() {
-       return hP.oNzM() >>> 0
-     }
- 
-     function lP() {
-       return xP(hP.hTnc())
+       Dt.Pl46()
+     }
+ 
+     function Ut() {
+       return Dt.QYKR() >>> 0
+     }
+ 
+     function Gt() {
+       return it(Dt.LYqU())
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L128` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L128) · [Before (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L128)

```diff
-         JlZQ: {
+         mX5T: {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L130` → after: `L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L130) · [Before (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L130)

```diff
-           eqmP: function(PP, JP) {
+           bFco: function(tt, pt) {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L133` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L133) · [Before (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L133)

```diff
-           kAUr: function() {
+           q4e1: function() {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L136` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L136) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L136)

```diff
-           qru9: function(PP, JP) {
+           Q2JD: function(tt, pt) {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L139` → after: `L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L139) · [Before (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L139)

```diff
-           OICb: function(PP, JP) {
+           kk9n: function(tt, pt) {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L142` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L142) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L142)

```diff
-           sTea: function() {
+           eZ3l: function() {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L204` → after: `L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L204) · [Before (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L204)

```diff
-       return TP = PP, hP = PP.exports, DP = JP, vP = null, hP.FEcw(), hP
+       return Bt = tt, Dt = tt.exports, Yt = pt, Ot = null, Dt.cleH(), Dt
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L228` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L228) · [Before (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L228)

```diff
-           if (!PP.ok) throw new Error(`failed to fetch Wasm: ${PP.status} ${PP.statusText} fetching '${PP.url}'`);
+           if (!tt.ok) throw new Error(`failed to fetch Wasm: ${tt.status} ${tt.statusText} fetching '${tt.url}'`);
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L259-L260` → after: `L259-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L259-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L259-L260) · [Before (L259-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L259-L260)

```diff
-     var OP = RP(3042),
-       rP = RP(8724);
+     var st = ht(3050),
+       dt = ht(8997);
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L265` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L265) · [Before (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L265)

```diff
-         super((0, OP.D)(PP, JP), {
+         super((0, st.F)(tt, pt), {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L279` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L279) · [Before (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L279)

```diff
-           return RP = JP ??= (0, OP.F)(PP.url(), (0, rP.e)(PP.name, "optional")), await RP
+           return ht = pt ??= (0, st.H)(tt.url(), (0, dt.c)(tt.name, "optional")), await ht
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L281` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L281) · [Before (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L281)

```diff
-           throw JP === RP && (JP = null), PP.error((0, OP.H)(AP), AP)
+           throw pt === ht && (pt = null), tt.error((0, st.L)(Lt), Lt)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L315` → after: `L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L315) · [Before (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L315)

```diff
-       url: () => new RP.U(RP(68266)),
+       url: () => new ht.U(ht(68438)),
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L348` → after: `L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L348) · [Before (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L348)

```diff
-   8724: (PP, JP, RP) => {
+   8997: (tt, pt, ht) => {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L350-L354` → after: `L350-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L350-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L350-L354) · [Before (L350-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L350-L354)

```diff
-       e: () => SP
-     });
-     var AP = RP(3042),
-       fP = RP(6697),
-       sP = RP(6693);
+       c: () => bt
+     });
+     var Lt = ht(3050),
+       Rt = ht(6987),
+       At = ht(6975);
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L361` → after: `L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L361) · [Before (L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L361)

```diff
-           (0, sP.B)(PP, JP)
+           (0, At.y)(tt, pt)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L364` → after: `L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L364) · [Before (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L364)

```diff
-           (0, sP.B)(PP, "reload")
+           (0, At.y)(tt, "reload")
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L367` → after: `L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L367) · [Before (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L367)

```diff
-       throw new AP.h(`${PP} has no release digest, so this build refuses it`)
+       throw new Lt.l(`${tt} has no release digest, so this build refuses it`)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (37 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L4-L5)

```diff
-   68273: (PP, JP, RP) => {
-     PP.exports = RP.p + "static/media/bloxd_wasm_replay_bg.0cc30d15a4ad2cafe58b.wasm"
+   68453: (tt, pt, ht) => {
+     tt.exports = ht.p + "static/media/bloxd_wasm_replay_bg.bb3d06b270b20beae125.wasm"
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L7` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L7) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L7)

```diff
-   8724: (PP, JP, RP) => {
+   8997: (tt, pt, ht) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L9-L13) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L9-L13)

```diff
-       e: () => SP
-     });
-     var AP = RP(3042),
-       fP = RP(6697),
-       sP = RP(6693);
+       c: () => bt
+     });
+     var Lt = ht(3050),
+       Rt = ht(6987),
+       At = ht(6975);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L20` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L20) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L20)

```diff
-           (0, sP.B)(PP, JP)
+           (0, At.y)(tt, pt)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L23` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L23) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L23)

```diff
-           (0, sP.B)(PP, "reload")
+           (0, At.y)(tt, "reload")
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L26) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L26)

```diff
-       throw new AP.h(`${PP} has no release digest, so this build refuses it`)
+       throw new Lt.l(`${tt} has no release digest, so this build refuses it`)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L29` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L29) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L29)

```diff
-   68270: (PP, JP, RP) => {
+   68447: (tt, pt, ht) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L39-L41` → after: `L39-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L39-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L39-L41) · [Before (L39-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L39-L41)

```diff
-       cwP: () => fP,
-       lgP: () => OP,
-       ES: () => sP,
+       uet: () => Rt,
+       pmt: () => st,
+       ym: () => At,
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L44-L46` → after: `L44-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L44-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L44-L46) · [Before (L44-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L44-L46)

```diff
-       BG: () => SP,
-       ZlP: () => GP,
-       FwP: () => lP
+       Nm: () => bt,
+       TGt: () => Ut,
+       Fet: () => Gt
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L55-L58` → after: `L55-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L55-L58) · [Before (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L55-L58)

```diff
-         aP.EQxa(PP, 0)
-       }
-       qwP(PP, JP, RP, AP, fP, sP) {
-         aP.eSd2(this.__wbg_ptr, PP, JP, RP, AP, fP, sP)
+         Mt.Ksum(tt, 0)
+       }
+       xet(tt, pt, ht, Lt, Rt, At) {
+         Mt.h8Kp(this.__wbg_ptr, tt, pt, ht, Lt, Rt, At)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L61` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L61) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L61)

```diff
-         aP.dVQk(this.__wbg_ptr)
+         Mt.sTJ2(this.__wbg_ptr)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L64-L82` → after: `L64-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L64-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L64-L82) · [Before (L64-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L64-L82)

```diff
-         aP.RdpI(this.__wbg_ptr, PP, JP)
-       }
-       BwP(PP, JP) {
-         aP.QDz6(this.__wbg_ptr, PP, JP)
-       }
-       CwP() {
-         return aP.OYYH(this.__wbg_ptr) >>> 0
-       }
-       QwP() {
-         return aP.m30S(this.__wbg_ptr) >>> 0
-       }
-       MwP() {
-         return aP.FKhJ(this.__wbg_ptr) >>> 0
-       }
-       UwP() {
-         return aP.Vb3t(this.__wbg_ptr) >>> 0
- ... (3 more removed lines; see GitHub link above)
+         Mt.O7fO(this.__wbg_ptr, tt, pt)
+       }
+       cet(tt, pt) {
+         Mt.NM4E(this.__wbg_ptr, tt, pt)
+       }
+       aet() {
+         return Mt.QEWV(this.__wbg_ptr) >>> 0
+       }
+       zet() {
+         return Mt.iCKr(this.__wbg_ptr) >>> 0
+       }
+       Eet() {
+         return Mt.gpbz(this.__wbg_ptr) >>> 0
+       }
+       tkt() {
+         return Mt.TbKK(this.__wbg_ptr) >>> 0
+ ... (3 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L85` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L85) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L85)

```diff
-         const PP = aP.FdRt();
+         const tt = Mt.cXDf();
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L89-L92` → after: `L89-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L89-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L89-L92) · [Before (L89-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L89-L92)

```diff
-         aP.ocfk(this.__wbg_ptr)
-       }
-       OwP() {
-         return aP.nVM0(this.__wbg_ptr) >>> 0
+         Mt.vDC7(this.__wbg_ptr)
+       }
+       Det() {
+         return Mt.CErh(this.__wbg_ptr) >>> 0
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L95` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L95) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L95)

```diff
-         aP.vbwS(this.__wbg_ptr)
+         Mt.EGGB(this.__wbg_ptr)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L98` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L98) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L98)

```diff
-         aP.aiN0(this.__wbg_ptr)
+         Mt.R2MY(this.__wbg_ptr)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L101-L104` → after: `L101-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L101-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L101-L104) · [Before (L101-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L101-L104)

```diff
-         return aP.xyXo(this.__wbg_ptr) >>> 0
-       }
-       twP() {
-         aP.qk3P(this.__wbg_ptr)
+         return Mt.OdN4(this.__wbg_ptr) >>> 0
+       }
+       pkt() {
+         Mt.CCM6(this.__wbg_ptr)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L107-L112` → after: `L107-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L107-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L107-L112) · [Before (L107-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L107-L112)

```diff
-         aP.VvVw(this.__wbg_ptr, PP, JP)
-       }
-       VwP(PP) {
-         aP.qhnJ(this.__wbg_ptr, PP)
-       }
-       ewP(PP, JP) {
+         Mt.pIY4(this.__wbg_ptr, tt, pt)
+       }
+       Lkt(tt) {
+         Mt.cz8L(this.__wbg_ptr, tt)
+       }
+       Het(tt, pt) {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L119` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L119) · [Before (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L119)

```diff
-           }(JP, aP.ehF7),
+           }(pt, Mt.hNqn),
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L121-L127` → after: `L121-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L121-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L121-L127) · [Before (L121-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L121-L127)

```diff
-         aP.Shdx(this.__wbg_ptr, PP, RP, AP)
-       }
-       kwP(PP, JP) {
-         aP.j0Xp(this.__wbg_ptr, PP, JP)
-       }
-       bwP(PP) {
-         aP.ttEo(this.__wbg_ptr, PP)
+         Mt.V40C(this.__wbg_ptr, tt, ht, Lt)
+       }
+       Zet(tt, pt) {
+         Mt.XAeH(this.__wbg_ptr, tt, pt)
+       }
+       hkt(tt) {
+         Mt.iVrd(this.__wbg_ptr, tt)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L130` → after: `L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L130) · [Before (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L130)

```diff
-         return aP.IuE4(this.__wbg_ptr, PP) >>> 0
+         return Mt.aQ6d(this.__wbg_ptr, tt) >>> 0
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L133` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L133) · [Before (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L133)

```diff
-         return aP.YEbe(this.__wbg_ptr, PP, JP) >>> 0
+         return Mt.wyPv(this.__wbg_ptr, tt, pt) >>> 0
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L159` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L159) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L159)

```diff
-         }(PP, aP.ehF7, aP.YDuJ),
+         }(tt, Mt.hNqn, Mt.lRwk),
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L161` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L161) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L161)

```diff
-         fP = aP.R0PL(RP, AP, JP);
+         Rt = Mt.al4H(ht, Lt, pt);
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L166-L174` → after: `L166-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L166-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L166-L174) · [Before (L166-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L166-L174)

```diff
-       aP.riNG()
-     }
- 
-     function GP() {
-       return aP.yCDC() >>> 0
-     }
- 
-     function lP() {
-       return LP(aP.VNqE())
+       Mt.DGaa()
+     }
+ 
+     function Ut() {
+       return Mt.VgY6() >>> 0
+     }
+ 
+     function Gt() {
+       return qt(Mt.ZzNf())
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L180` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L180) · [Before (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L180)

```diff
-         PGUI: {
+         JSla: {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L182` → after: `L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L182) · [Before (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L182)

```diff
-           N5kh: function(PP, JP) {
+           mG8z: function(tt, pt) {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L185` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L185) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L185)

```diff
-           P9DS: function() {
+           S608: function() {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L188` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L188) · [Before (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L188)

```diff
-           K2cl: function(PP, JP) {
+           I6nF: function(tt, pt) {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L191` → after: `L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L191) · [Before (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L191)

```diff
-           H9Kv: function(PP, JP) {
+           zhTS: function(tt, pt) {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L194` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L194) · [Before (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L194)

```diff
-           HHPp: function() {
+           CxmA: function() {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L257` → after: `L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L257) · [Before (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L257)

```diff
-       return hP = PP, aP = PP.exports, TP = JP, jP = null, yP = null, aP.ZzCo(), aP
+       return Dt = tt, Mt = tt.exports, Bt = pt, Tt = null, rt = null, Mt.lrkO(), Mt
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L281` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L281) · [Before (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L281)

```diff
-           if (!PP.ok) throw new Error(`failed to fetch Wasm: ${PP.status} ${PP.statusText} fetching '${PP.url}'`);
+           if (!tt.ok) throw new Error(`failed to fetch Wasm: ${tt.status} ${tt.statusText} fetching '${tt.url}'`);
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L312-L313` → after: `L312-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L312-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L312-L313) · [Before (L312-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L312-L313)

```diff
-     var rP = RP(3042),
-       XP = RP(8724);
+     var dt = ht(3050),
+       Wt = ht(8997);
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L317` → after: `L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L317) · [Before (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L317)

```diff
-         super((0, rP.D)(PP, JP), {
+         super((0, dt.F)(tt, pt), {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L336` → after: `L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L336) · [Before (L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L336)

```diff
-           await JP, NP ??= (0, rP.F)(new RP.U(RP(68273)), (0, XP.e)("bloxd_wasm_replay", "optional"));
+           await pt, Pt ??= (0, dt.H)(new ht.U(ht(68453)), (0, Wt.c)("bloxd_wasm_replay", "optional"));
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L340` → after: `L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L340) · [Before (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L340)

```diff
-             throw NP = null, new oP((0, rP.H)(sP), sP)
+             throw Pt = null, new ut((0, dt.L)(At), At)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (106 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2)

#### 1. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L4)

```diff
-   37075: (PP, JP, RP) => {
+   37414: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L9-L10` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L10) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L9-L10)

```diff
-       l: () => wP,
-       o: () => GP
+       l: () => Ut
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L12-L13` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L12-L13) · [Before (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L12-L13)

```diff
-     var AP = RP(115),
-       fP = RP(2179);
+     var Lt = ht(97),
+       Rt = ht(2187);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L18` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L18) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L18)

```diff
-       return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${sP}`
+       return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${At}`
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L27` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L27) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L27)

```diff
-       return (0, fP.e)(new Blob([PP], {
+       return (0, Rt.b)(new Blob([tt], {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L32)

```diff
-   40852: (PP, JP, RP) => {
+   41108: (tt, pt, ht) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L34-L35` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L34-L35) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L34-L35)

```diff
-       b: () => gP,
-       c: () => jP
+       d: () => mt,
+       f: () => Tt
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L37-L39` → after: `L37-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L37-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L37-L39) · [Before (L37-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L37-L39)

```diff
-     var AP = RP(766),
-       fP = RP(36),
-       sP = RP(11319);
+     var Lt = ht(723),
+       Rt = ht(39),
+       At = ht(11620);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L52` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L52) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L52)

```diff
-         wP = await Promise.race([(async () => await fP.g.setItem(GP, RP) && fP.g.setItem(SP, sP))(), (0, AP.P)(IP).then((() => !1))]);
+         et = await Promise.race([(async () => await Rt.f.setItem(Ut, ht) && Rt.f.setItem(bt, At))(), (0, Lt.R)(kt).then((() => !1))]);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L56` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L56) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L56)

```diff
-         jg: wP
+         km: et
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L58` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L58) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L58)

```diff
-       fP.j.setItem(lP, gP)
+       Rt.h.setItem(Gt, mt)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L62-L63` → after: `L62-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L62-L63) · [Before (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L62-L63)

```diff
-       const JP = fP.j.getItem(lP);
-       null !== JP && fP.j.removeItem(lP);
+       const pt = Rt.h.getItem(Gt);
+       null !== pt && Rt.h.removeItem(Gt);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L65` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L65) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L65)

```diff
-         AP = await fP.g.getItem(GP),
+         Lt = await Rt.f.getItem(Ut),
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L69-L70` → after: `L69-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L69-L70) · [Before (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L69-L70)

```diff
-       if (null !== AP && (gP || ("number" !== typeof AP || RP - AP > wP)) && (jP = IP && gP && JP.jg ? await fP.g.getItem(SP) : null, await Promise.all([fP.g.removeItem(GP), fP.g.removeItem(SP)])), !IP) return null;
-       if ((null === (PP = jP) || void 0 === PP ? void 0 : PP.at) !== JP.at) throw new Error(sP.d.replayNotKept.text);
+       if (null !== Lt && (mt || ("number" !== typeof Lt || ht - Lt > et)) && (Tt = kt && mt && pt.km ? await Rt.f.getItem(bt) : null, await Promise.all([Rt.f.removeItem(Ut), Rt.f.removeItem(bt)])), !kt) return null;
+       if ((null === (tt = Tt) || void 0 === tt ? void 0 : tt.at) !== pt.at) throw new Error(At.b.replayNotKept.text);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L77` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L77) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L77)

```diff
-   40834: (PP, JP, RP) => {
+   41096: (tt, pt, ht) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L81` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L81) · [Before (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L81)

```diff
-       j: () => fP
+       i: () => Rt
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L93` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L93) · [Before (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L93)

```diff
-   11319: (PP, JP, RP) => {
+   11620: (tt, pt, ht) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L96-L98` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L98) · [Before (L96-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L96-L98)

```diff
-       g: () => wP,
-       k: () => IP,
-       l: () => lP
+       e: () => Gt
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L100` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L100) · [Before (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L100)

```diff
-     var AP = RP(23);
+     var Lt = ht(26);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L219` → after: `L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L219) · [Before (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L219)

```diff
-       AP.m.lg("hideBottomMessage", PP.text)
+       Lt.m.bm("hideBottomMessage", tt.text)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L224-L225` → after: `L224-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L224-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L224-L225) · [Before (L224-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L224-L225)

```diff
-       const RP = null !== (JP = PP.timeoutMs) && void 0 !== JP ? JP : "Error" === PP.type ? fP : sP;
-       AP.m.lg("showBottomMessage", {
+       const ht = null !== (pt = tt.timeoutMs) && void 0 !== pt ? pt : "Error" === tt.type ? Rt : At;
+       Lt.m.bm("showBottomMessage", {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L232` → after: `L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L232) · [Before (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L232)

```diff
-   40862: (PP, JP, RP) => {
+   41116: (tt, pt, ht) => {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L234-L235` → after: `L234-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L234-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L234-L235) · [Before (L234-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L234-L235)

```diff
-       e: () => AP,
-       g: () => fP
+       b: () => Lt,
+       d: () => Rt
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L288` → after: `L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L288) · [Before (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L288)

```diff
-   40867: (PP, JP, RP) => {
+   41123: (tt, pt, ht) => {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L294-L296` → after: `L294-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L294-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L294-L296) · [Before (L294-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L294-L296)

```diff
-     var AP = RP(16),
-       fP = RP(23),
-       sP = RP(40862);
+     var Lt = ht(22),
+       Rt = ht(26),
+       At = ht(41116);
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L303` → after: `L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L303) · [Before (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L303)

```diff
-         of sP.g) PP[JP] = !0;
+         of At.d) tt[pt] = !0;
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L309` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L309) · [Before (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L309)

```diff
-       fP.m.lg("replayViewer|uiVisibilityChanged")
+       Rt.m.bm("replayViewer|uiVisibilityChanged")
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L320` → after: `L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L320) · [Before (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L320)

```diff
-       }, "nametag" === PP && AP.e.set({
+       }, "nametag" === tt && Lt.b.set({
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L326` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L326) · [Before (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L326)

```diff
-       GP = SP(), AP.e.set({
+       Ut = bt(), Lt.b.set({
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L331` → after: `L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L331) · [Before (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L331)

```diff
-   43321: (PP, JP, RP) => {
+   43620: (tt, pt, ht) => {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L333` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L333) · [Before (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L333)

```diff
-       b: () => rP
+       c: () => dt
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L335-L338` → after: `L335-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L335-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L335-L338) · [Before (L335-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L335-L338)

```diff
-     var AP = RP(2179),
-       fP = RP(1658),
-       sP = RP(71),
-       SP = RP(1337),
+     var Lt = ht(2187),
+       Rt = ht(1631),
+       At = ht(64),
+       bt = ht(1330),
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L340-L341` → after: `L340-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L340-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L340-L341) · [Before (L340-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L340-L341)

```diff
-       lP = RP(1784),
-       wP = RP(115);
+       Gt = ht(1762),
+       et = ht(97);
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L346` → after: `L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L346) · [Before (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L346)

```diff
-       return "webm" === PP ? IP : gP
+       return "webm" === tt ? kt : mt
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L358` → after: `L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L358) · [Before (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L358)

```diff
-     var zP = RP(1536);
+     var ft = ht(1504);
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L427` → after: `L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L427) · [Before (L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L427)

```diff
-             children: `Your device does not support exporting. Try recording with an external software like ${PP}.`
+             children: `Your device does not support exporting. Try recording with an external software like ${tt}.`
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L502` → after: `L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L502) · [Before (L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L502)

```diff
-           children: [(0, zP.jsx)(lP.j, {
+           children: [(0, ft.jsx)(Gt.m, {
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L522-L526` → after: `L522-L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L522-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L522-L526) · [Before (L522-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L522-L526)

```diff
-     var ZP = RP(37075),
-       nP = RP(11319),
-       DP = RP(6921),
-       TP = RP(40862),
-       hP = RP(40867);
+     var It = ht(37414),
+       Qt = ht(11620),
+       Yt = ht(7199),
+       Bt = ht(41116),
+       Dt = ht(41123);
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L536` → after: `L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L536) · [Before (L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L536)

```diff
-           of TP.g)
+           of Bt.d)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L565` → after: `L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L565) · [Before (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L565)

```diff
-     var WP = RP(43148);
+     var lt = ht(43409);
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L569` → after: `L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L569) · [Before (L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L569)

```diff
-       PP.holdInput(!1), (0, WP.e)(!1)
+       tt.holdInput(!1), (0, lt.c)(!1)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L576` → after: `L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L576) · [Before (L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L576)

```diff
-       if (!(0, ZP.i)()) return void fP.NotificationProvider.showAlertPopup({
+       if (!(0, It.f)()) return void Rt.NotificationProvider.showAlertPopup({
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L578` → after: `L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L578) · [Before (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L578)

```diff
-         subtitle: nP.d.appCantSave.text,
+         subtitle: Qt.b.appCantSave.text,
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L620` → after: `L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L620) · [Before (L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L620)

```diff
-       const IP = null !== (JP = null === (RP = sP.startFailure) || void 0 === RP ? void 0 : RP.call(sP)) && void 0 !== JP ? JP : null;
+       const kt = null !== (pt = null === (ht = At.startFailure) || void 0 === ht ? void 0 : ht.call(At)) && void 0 !== pt ? pt : null;
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L626` → after: `L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L626) · [Before (L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L626)

```diff
-           return !(0, WP.b)() && ((0, WP.e)(!0), PP.holdInput(!0), !0)
+           return !(0, lt.b)() && ((0, lt.c)(!0), tt.holdInput(!0), !0)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L630` → after: `L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L630) · [Before (L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L630)

```diff
-         gP = await iP(SP.includeUi, (() => sP.canvas()), sP.Ep)
+         mt = await jt(bt.includeUi, (() => At.canvas()), At.Ri)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L643` → after: `L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L643) · [Before (L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L643)

```diff
-         yP = sP.playbackSpeed(), sP.closeViewer(), sP.setPlaybackSpeed(1), sP.pause(), sP.seekToTick(null !== GP && void 0 !== GP ? GP : 0);
+         rt = At.playbackSpeed(), At.closeViewer(), At.setPlaybackSpeed(1), At.pause(), At.seekToTick(null !== Ut && void 0 !== Ut ? Ut : 0);
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L651` → after: `L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L651) · [Before (L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L651)

```diff
-           return null !== RP && void 0 !== RP ? RP : null
+           return null !== ht && void 0 !== ht ? ht : null
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L658` → after: `L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L658) · [Before (L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L658)

```diff
-           if (!JP) throw new Error(`No MediaRecorder mime type available for ${PP}`);
+           if (!pt) throw new Error(`No MediaRecorder mime type available for ${tt}`);
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L701` → after: `L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L701) · [Before (L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L701)

```diff
-         const IP = null !== (hP = null === (rP = sP.playbackFailure) || void 0 === rP ? void 0 : rP.call(sP)) && void 0 !== hP ? hP : null;
+         const kt = null !== (Dt = null === (dt = At.playbackFailure) || void 0 === dt ? void 0 : dt.call(At)) && void 0 !== Dt ? Dt : null;
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L704` → after: `L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L704) · [Before (L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L704)

```diff
-           subtitle: `${IP} Nothing was saved.`
+           subtitle: `${kt} Nothing was saved.`
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L709` → after: `L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L709) · [Before (L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L709)

```diff
-         zP.size > 0 ? (0, AP.e)(zP, function(PP, JP) {
+         ft.size > 0 ? (0, Lt.b)(ft, function(tt, pt) {
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L713-L714` → after: `L713-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L713-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L713-L714) · [Before (L713-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L713-L714)

```diff
-           if (PP) return `${PP.replace(/\.bloxdreplay$/i,"")}.${RP}`;
-           return `bloxd-replay-${Date.now()}.${RP}`
+           if (tt) return `${tt.replace(/\.bloxdreplay$/i,"")}.${ht}`;
+           return `bloxd-replay-${Date.now()}.${ht}`
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L747` → after: `L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L747) · [Before (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L747)

```diff
-   6921: (PP, JP, RP) => {
+   7199: (tt, pt, ht) => {
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L758-L760` → after: `L758-L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L758-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L758-L760) · [Before (L758-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L758-L760)

```diff
-     var AP, fP = RP(6930),
-       sP = RP(5610),
-       SP = RP(6333);
+     var Lt, Rt = ht(7203),
+       At = ht(5821),
+       bt = ht(6644);
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L766` → after: `L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L766) · [Before (L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L766)

```diff
-       if (GP.ctx || !GP.usingWebAudio || "undefined" === typeof AudioContext || !(0, SP.k)()) return;
+       if (Ut.ctx || !Ut.usingWebAudio || "undefined" === typeof AudioContext || !(0, bt.g)()) return;
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L778` → after: `L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L778) · [Before (L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L778)

```diff
-       fP.gain.setValueAtTime(GP._muted ? 0 : null !== (PP = GP._volume) && void 0 !== PP ? PP : 1, AP.currentTime), fP.connect(AP.destination), GP.ctx = AP, GP.masterGain = fP, null === (JP = GP._setup) || void 0 === JP || JP.call(GP)
+       Rt.gain.setValueAtTime(Ut._muted ? 0 : null !== (tt = Ut._volume) && void 0 !== tt ? tt : 1, Lt.currentTime), Rt.connect(Lt.destination), Ut.ctx = Lt, Ut.masterGain = Rt, null === (pt = Ut._setup) || void 0 === pt || pt.call(Ut)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L822` → after: `L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L822) · [Before (L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L822)

```diff
-     }, (0, SP.k)() && (GP._unlockAudio = () => {
+     }, (0, bt.g)() && (Ut._unlockAudio = () => {
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L847` → after: `L847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L847) · [Before (L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L847)

```diff
-           } else "afterPaint" === AP && (AP = "queued", (0, sP.e)(JP.timeStamp, (() => {
+           } else "afterPaint" === Lt && (Lt = "queued", (0, At.c)(pt.timeStamp, (() => {
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L922` → after: `L922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L922) · [Before (L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L922)

```diff
-   55233: (PP, JP, RP) => {
+   55336: (tt, pt, ht) => {
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L924` → after: `L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L924) · [Before (L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L924)

```diff
-       b: () => AP,
+       d: () => Lt,
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L934` → after: `L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L934) · [Before (L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L934)

```diff
-   68213: (PP, JP, RP) => {
+   68392: (tt, pt, ht) => {
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L939-L944` → after: `L939-L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L939-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L939-L944) · [Before (L939-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L939-L944)

```diff
-     var AP = RP(11319),
-       fP = RP(40852),
-       sP = RP(40834),
-       SP = RP(40867),
-       GP = RP(6846),
-       lP = RP(55233);
+     var Lt = ht(11620),
+       Rt = ht(41108),
+       At = ht(41096),
+       bt = ht(41123),
+       Ut = ht(7139),
+       Gt = ht(55336);
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L946` → after: `L946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L946) · [Before (L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L946)

```diff
-       IP = new Set(["xy"]);
+       kt = new Set(["Dr"]);
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L950` → after: `L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L950) · [Before (L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L950)

```diff
-         this.deps = PP, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this … [truncated]
+         this.deps = tt, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this … [truncated]
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L959` → after: `L959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L959) · [Before (L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L959)

```diff
-         return null !== this.lastView && this.lastView.state !== GP.id.None
+         return null !== this.lastView && this.lastView.state !== Ut.nd.None
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L971` → after: `L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L971) · [Before (L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L971)

```diff
-         return this.cropping ? AP.d.cropBusy.text : null
+         return this.cropping ? Lt.b.cropBusy.text : null
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L982` → after: `L982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L982) · [Before (L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L982)

```diff
-           if (!wP.setPlayback(!0)) throw new Error(AP.d.cantOpen.text);
+           if (!et.setPlayback(!0)) throw new Error(Lt.b.cantOpen.text);
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L989` → after: `L989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L989) · [Before (L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L989)

```diff
-           gP = await wP.open(PP, (() => (0, fP.b)(PP, JP)))
+           mt = await et.open(tt, (() => (0, Rt.d)(tt, pt)))
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L993` → after: `L993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L993) · [Before (L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L993)

```diff
-         if (IP !== this.epoch && "reloading" !== gP) throw new Error(AP.d.coreStopped.text);
+         if (kt !== this.epoch && "reloading" !== mt) throw new Error(Lt.b.coreStopped.text);
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1002` → after: `L1002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1002) · [Before (L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1002)

```diff
-                 return AP.d.coreStopped;
+                 return Lt.b.coreStopped;
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1004` → after: `L1004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1004) · [Before (L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1004)

```diff
-                 return AP.d.viewerLoadFailed;
+                 return Lt.b.viewerLoadFailed;
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1006` → after: `L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1006) · [Before (L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1006)

```diff
-                 return AP.d.cantOpen
+                 return Lt.b.cantOpen
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1012` → after: `L1012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1012) · [Before (L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1012)

```diff
-         return this.rejectSave(new Error(AP.d.saveClosed.text)), this.fileName = null !== (RP = null !== (sP = JP.fileName) && void 0 !== sP ? sP : null === (SP = JP.fileHandle) || void 0 === SP ? void 0 : SP.name) && void 0 !== RP ? RP : null, this.fileHandle = null !== (lP = JP … [truncated]
+         return this.rejectSave(new Error(Lt.b.saveClosed.text)), this.fileName = null !== (ht = null !== (At = pt.fileName) && void 0 !== At ? At : null === (bt = pt.fileHandle) || void 0 === bt ? void 0 : bt.name) && void 0 !== ht ? ht : null, this.fileHandle = null !== (Gt = pt … [truncated]
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1020` → after: `L1020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1020) · [Before (L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1020)

```diff
-         this.holds.has("xy") || this.deps.client.play()
+         this.holds.has("Dr") || this.deps.client.play()
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1026` → after: `L1026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1026) · [Before (L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1026)

```diff
-         this.isOpen && this.pause(), this.hold("xy")
+         this.isOpen && this.pause(), this.hold("Dr")
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1031` → after: `L1031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1031) · [Before (L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1031)

```diff
-         null !== RP && (JP || PP < RP.cg) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(PP, JP)
+         null !== ht && (pt || tt < ht.Pm) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(tt, pt)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1041` → after: `L1041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1041) · [Before (L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1041)

```diff
-         null !== PP && PP.state !== GP.id.None && this.setCameraMode(lP.b[(lP.b.indexOf(PP.cameraMode) + 1) % lP.b.length])
+         null !== tt && tt.state !== Ut.nd.None && this.setCameraMode(Gt.d[(Gt.d.indexOf(tt.cameraMode) + 1) % Gt.d.length])
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1059` → after: `L1059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1059) · [Before (L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1059)

```diff
-         return !(JP <= PP) && (null !== this.pendingSave ? (this.deps.notify(AP.d.saveBusy), !1) : !!this.deps.client.crop(PP, JP) && (this.cropAsked = !0, this.hold("crop"), !0))
+         return !(pt <= tt) && (null !== this.pendingSave ? (this.deps.notify(Lt.b.saveBusy), !1) : !!this.deps.client.crop(tt, pt) && (this.cropAsked = !0, this.hold("crop"), !0))
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1062` → after: `L1062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1062) · [Before (L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1062)

```diff
-         return null !== this.pendingSave ? Promise.reject(new Error(AP.d.saveBusy.text)) : new Promise(((PP, JP) => {
+         return null !== this.pendingSave ? Promise.reject(new Error(Lt.b.saveBusy.text)) : new Promise(((tt, pt) => {
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1070` → after: `L1070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1070) · [Before (L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1070)

```diff
-             this.pendingSave === RP && this.rejectSave(PP instanceof Error ? PP : new Error(String(PP)))
+             this.pendingSave === ht && this.rejectSave(tt instanceof Error ? tt : new Error(String(tt)))
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1088` → after: `L1088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1088) · [Before (L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1088)

```diff
-         this.fileHandle = PP, this.fileName = null !== (RP = null !== (AP = null === PP || void 0 === PP ? void 0 : PP.name) && void 0 !== AP ? AP : JP) && void 0 !== RP ? RP : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this … [truncated]
+         this.fileHandle = tt, this.fileName = null !== (ht = null !== (Lt = null === tt || void 0 === tt ? void 0 : tt.name) && void 0 !== Lt ? Lt : pt) && void 0 !== ht ? ht : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this … [truncated]
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1091` → after: `L1091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1091) · [Before (L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1091)

```diff
-         this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(AP.d.coreStopped.text)), this.rejectSave(new Error(AP.d.saveClosed.text)), this.lastView = null, this.deps.onChange()
+         this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(Lt.b.coreStopped.text)), this.rejectSave(new Error(Lt.b.saveClosed.text)), this.lastView = null, this.deps.onChange()
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1097-L1098` → after: `L1097-L1098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1097-L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1097-L1098) · [Before (L1097-L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1097-L1098)

```diff
-         this.lastView = AP, this.opening && null !== AP && AP.state !== GP.id.None && AP.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, SP.e)()), this.cropAsked ? (this.cropAsked = !1, null !== AP && AP.state === GP.id.Cropping ? this.crop … [truncated]
-         const sP = 0 === this.settleFrames && 0 === (null !== (PP = null === (JP = (RP = this.deps).meshPending) || void 0 === JP ? void 0 : JP.call(RP)) && void 0 !== PP ? PP : 0);
+         this.lastView = Lt, this.opening && null !== Lt && Lt.state !== Ut.nd.None && Lt.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, bt.e)()), this.cropAsked ? (this.cropAsked = !1, null !== Lt && Lt.state === Ut.nd.Cropping ? this.crop … [truncated]
+         const At = 0 === this.settleFrames && 0 === (null !== (tt = null === (pt = (ht = this.deps).meshPending) || void 0 === pt ? void 0 : pt.call(ht)) && void 0 !== tt ? tt : 0);
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1114` → after: `L1114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1114) · [Before (L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1114)

```diff
-             const JP = (0, sP.h)(PP.version) ? AP.d.replayTooOld : AP.d.cantOpen;
+             const pt = (0, At.h)(tt.version) ? Lt.b.replayTooOld : Lt.b.cantOpen;
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1119` → after: `L1119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1119) · [Before (L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1119)

```diff
-             if (PP.code === GP.Zc.Busy) {
+             if (tt.code === Ut.$c.Busy) {
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1127` → after: `L1127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1127) · [Before (L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1127)

```diff
-             this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(AP.d.cropFailed);
+             this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(Lt.b.cropFailed);
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1132` → after: `L1132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1132) · [Before (L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1132)

```diff
-             this.moduleEnded(PP.reason === GP.ad.ModuleTrap ? AP.d.coreStopped : AP.d.cantOpen);
+             this.moduleEnded(tt.reason === Ut.ad.ModuleTrap ? Lt.b.coreStopped : Lt.b.cantOpen);
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1138` → after: `L1138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1138) · [Before (L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1138)

```diff
-             console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${PP.reason})`), this.seekAsked = !1, this.release("seek")
+             console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${tt.reason})`), this.seekAsked = !1, this.release("seek")
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1150` → after: `L1150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1150) · [Before (L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1150)

```diff
-         this.rejectSave(new Error(PP ? AP.d.saveBusy.text : "The replay couldn't be saved"))
+         this.rejectSave(new Error(tt ? Lt.b.saveBusy.text : "The replay couldn't be saved"))
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1156` → after: `L1156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1156) · [Before (L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1156)

```diff
-         null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(AP.d.cropBusy.text)) : this.deps.notify(AP.d.cropBusy)
+         null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(Lt.b.cropBusy.text)) : this.deps.notify(Lt.b.cropBusy)
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1181` → after: `L1181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1181) · [Before (L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1181)

```diff
-   68211: (PP, JP, RP) => {
+   68388: (tt, pt, ht) => {
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1187-L1190` → after: `L1187-L1190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1187-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1187-L1190) · [Before (L1187-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1187-L1190)

```diff
-     var AP = RP(43321),
-       fP = RP(68213),
-       sP = RP(6846),
-       SP = RP(3838);
+     var Lt = ht(43620),
+       Rt = ht(68392),
+       At = ht(7139),
+       bt = ht(3921);
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1197` → after: `L1197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1197) · [Before (L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1197)

```diff
-       return (null === (JP = PP.view) || void 0 === JP ? void 0 : JP.state) === sP.id.Cropping || PP.held.includes("crop")
+       return (null === (pt = tt.view) || void 0 === pt ? void 0 : pt.state) === At.nd.Cropping || tt.held.includes("crop")
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1201` → after: `L1201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1201) · [Before (L1201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1201)

```diff
-       return (0, AP.b)((() => function(PP) {
+       return (0, Lt.c)((() => function(tt) {
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1204` → after: `L1204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1204) · [Before (L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1204)

```diff
-           yP = null !== (JP = null === vP || void 0 === vP ? void 0 : vP.view) && void 0 !== JP ? JP : null,
+           rt = null !== (pt = null === Ot || void 0 === Ot ? void 0 : Ot.view) && void 0 !== pt ? pt : null,
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1206-L1207` → after: `L1206-L1207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1206-L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1206-L1207) · [Before (L1206-L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1206-L1207)

```diff
-         if (!vP || !yP || yP.state === sP.id.None || 0 === yP.totalTicks || !zP || IP(vP)) return null;
-         const pP = null !== (RP = PP.now) && void 0 !== RP ? RP : () => performance.now(),
+         if (!Ot || !rt || rt.state === At.nd.None || 0 === rt.totalTicks || !ft || kt(Ot)) return null;
+         const Kt = null !== (ht = tt.now) && void 0 !== ht ? ht : () => performance.now(),
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1211` → after: `L1211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1211) · [Before (L1211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1211)

```diff
-             return JP === vP && JP.id === xP && JP.isOpen ? JP : null
+             return pt === Ot && pt.id === it && pt.isOpen ? pt : null
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1213` → after: `L1213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1213) · [Before (L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1213)

```diff
-           HP = Math.min(null !== (AP = null === (fP = yP.mark) || void 0 === fP ? void 0 : fP.outTick) && void 0 !== AP ? AP : 1 / 0, yP.totalTicks - 1);
+           ot = Math.min(null !== (Lt = null === (Rt = rt.mark) || void 0 === Rt ? void 0 : Rt.outTick) && void 0 !== Lt ? Lt : 1 / 0, rt.totalTicks - 1);
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1218` → after: `L1218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1218) · [Before (L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1218)

```diff
-           return (null === (PP = LP()) || void 0 === PP || null === (JP = PP.view) || void 0 === JP ? void 0 : JP.state) === sP.id.Playing
+           return (null === (tt = qt()) || void 0 === tt || null === (pt = tt.view) || void 0 === pt ? void 0 : pt.state) === At.nd.Playing
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1221-L1222` → after: `L1221-L1222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1221-L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1221-L1222) · [Before (L1221-L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1221-L1222)

```diff
-           Ep: sP.wd,
-           playbackMarkInTick: null !== (gP = null === (jP = yP.mark) || void 0 === jP ? void 0 : jP.inTick) && void 0 !== gP ? gP : null,
+           Ri: At.xd,
+           playbackMarkInTick: null !== (mt = null === (Tt = rt.mark) || void 0 === Tt ? void 0 : Tt.inTick) && void 0 !== mt ? mt : null,
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1229` → after: `L1229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1229) · [Before (L1229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1229)

```diff
-             return null !== (PP = null === (JP = LP()) || void 0 === JP ? void 0 : JP.fileName) && void 0 !== PP ? PP : null
+             return null !== (tt = null === (pt = qt()) || void 0 === pt ? void 0 : pt.fileName) && void 0 !== tt ? tt : null
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1233` → after: `L1233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1233) · [Before (L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1233)

```diff
-             return null !== (PP = null === (JP = LP()) || void 0 === JP || null === (RP = JP.view) || void 0 === RP ? void 0 : RP.speed) && void 0 !== PP ? PP : 1
+             return null !== (tt = null === (pt = qt()) || void 0 === pt || null === (ht = pt.view) || void 0 === ht ? void 0 : ht.speed) && void 0 !== tt ? tt : 1
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1259` → after: `L1259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1259) · [Before (L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1259)

```diff
-             return null !== ZP && null !== LP() && (!!DP() || !nP && (null !== (PP = null === (JP = LP()) || void 0 === JP || null === (RP = JP.view) || void 0 === RP ? void 0 : RP.cg) && void 0 !== PP ? PP : 0) < HP && pP() - ZP < GP)
+             return null !== It && null !== qt() && (!!Yt() || !Qt && (null !== (tt = null === (pt = qt()) || void 0 === pt || null === (ht = pt.view) || void 0 === ht ? void 0 : ht.Pm) && void 0 !== tt ? tt : 0) < ot && Kt() - It < Ut)
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1273` → after: `L1273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1273) · [Before (L1273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1273)

```diff
-             return null === RP ? "The replay closed before the video finished." : (null !== (PP = null === (JP = RP.view) || void 0 === JP ? void 0 : JP.cg) && void 0 !== PP ? PP : 0) >= HP ? null : nP ? "The replay stopped before the video finished." : "The replay didn't start p … [truncated]
+             return null === ht ? "The replay closed before the video finished." : (null !== (tt = null === (pt = ht.view) || void 0 === pt ? void 0 : pt.Pm) && void 0 !== tt ? tt : 0) >= ot ? null : Qt ? "The replay stopped before the video finished." : "The replay didn't start p … [truncated]
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1282` → after: `L1282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1282) · [Before (L1282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1282)

```diff
-           holdInput: SP.f
+           holdInput: bt.d
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-550027724ffa650fcb817f19835ea0c48ad4e3e477339ce7fa31af944927f997)

#### 1. `bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js` (Changed code · before: `L83` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-550027724ffa650fcb817f19835ea0c48ad4e3e477339ce7fa31af944927f997R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-550027724ffa650fcb817f19835ea0c48ad4e3e477339ce7fa31af944927f997) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js#L83) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js#L83)

```diff
-         const yP = lP ? 1 << lP : fP,
+         const rt = Gt ? 1 << Gt : Rt,
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js` (Changed code · before: `L91` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-550027724ffa650fcb817f19835ea0c48ad4e3e477339ce7fa31af944927f997R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-550027724ffa650fcb817f19835ea0c48ad4e3e477339ce7fa31af944927f997) · [After (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js#L91) · [Before (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js#L91)

```diff
-         const xP = new RP((1 == JP ? zP || pP : JP ? 0 : pP) + 12);
+         const it = new ht((1 == pt ? ft || Kt : pt ? 0 : Kt) + 12);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js` (Changed code · before: `L97` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-550027724ffa650fcb817f19835ea0c48ad4e3e477339ce7fa31af944927f997R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-550027724ffa650fcb817f19835ea0c48ad4e3e477339ce7fa31af944927f997) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js#L97) · [Before (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js#L97)

```diff
-           w: JP && 1 != JP ? JP : xP.subarray(12),
+           w: pt && 1 != pt ? pt : it.subarray(12),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js` (Changed code · before: `L297` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-550027724ffa650fcb817f19835ea0c48ad4e3e477339ce7fa31af944927f997R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-550027724ffa650fcb817f19835ea0c48ad4e3e477339ce7fa31af944927f997) · [After (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js#L297) · [Before (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js#L297)

```diff
-             (YP ? TP : DP)(PP.subarray(sP, sP += aP), iP.subarray(WP), fP)
+             (Ct ? Bt : Yt)(tt.subarray(At, At += Mt), jt.subarray(lt), Rt)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js` (Changed code · before: `L362` → after: `L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-550027724ffa650fcb817f19835ea0c48ad4e3e477339ce7fa31af944927f997R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-550027724ffa650fcb817f19835ea0c48ad4e3e477339ce7fa31af944927f997) · [After (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js#L362) · [Before (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js#L362)

```diff
-             fP ? JP.y += YP : iP = SP(iP, 0, YP)
+             Rt ? pt.y += Ct : jt = bt(jt, 0, Ct)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js` (Changed code · before: `L440` → after: `L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-550027724ffa650fcb817f19835ea0c48ad4e3e477339ce7fa31af944927f997R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-550027724ffa650fcb817f19835ea0c48ad4e3e477339ce7fa31af944927f997) · [After (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js#L440) · [Before (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js#L440)

```diff
-         this.stop(RP instanceof RangeError ? `out of memory decoding ${this.href}: ${PP(RP)}` : `${this.href} did not decode: ${PP(RP)}`)
+         this.stop(ht instanceof RangeError ? `out of memory decoding ${this.href}: ${tt(ht)}` : `${this.href} did not decode: ${tt(ht)}`)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js` (Changed code · before: `L444` → after: `L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-550027724ffa650fcb817f19835ea0c48ad4e3e477339ce7fa31af944927f997R444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-550027724ffa650fcb817f19835ea0c48ad4e3e477339ce7fa31af944927f997) · [After (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js#L444) · [Before (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js#L444)

```diff
-       if (null === this.Lg) {
+       if (null === this.im) {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js` (Changed code · before: `L446` → after: `L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-550027724ffa650fcb817f19835ea0c48ad4e3e477339ce7fa31af944927f997R446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-550027724ffa650fcb817f19835ea0c48ad4e3e477339ce7fa31af944927f997) · [After (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js#L446) · [Before (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js#L446)

```diff
-         return this.href = JP, void(this.Lg = new aP(RP))
+         return this.href = pt, void(this.im = new Mt(ht))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js` (Changed code · before: `L449` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-550027724ffa650fcb817f19835ea0c48ad4e3e477339ce7fa31af944927f997R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-550027724ffa650fcb817f19835ea0c48ad4e3e477339ce7fa31af944927f997) · [After (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js#L449) · [Before (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js#L449)

```diff
-       const JP = this.Lg;
+       const pt = this.im;
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (35 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L4)

```diff
-   40115: (PP, JP, RP) => {
+   40399: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L13-L29` → after: `L13-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L13-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L13-L29) · [Before (L13-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L13-L29)

```diff
-     var AP = RP(445),
-       fP = RP(16),
-       sP = RP(4977),
-       SP = RP(5014),
-       GP = RP(1054),
-       lP = RP(115),
-       wP = RP(127),
-       IP = RP(4983),
-       gP = RP(36),
-       jP = RP(814),
-       vP = RP(1020),
-       yP = RP(1029),
-       zP = RP(1045),
-       pP = RP(4492),
-       xP = RP(457),
-       LP = RP(1035),
- ... (1 more removed lines; see GitHub link above)
+     var Lt = ht(424),
+       Rt = ht(22),
+       At = ht(5178),
+       bt = ht(5213),
+       Ut = ht(1026),
+       Gt = ht(97),
+       et = ht(111),
+       kt = ht(5181),
+       mt = ht(39),
+       Tt = ht(766),
+       Ot = ht(969),
+       rt = ht(983),
+       ft = ht(1007),
+       Kt = ht(2792),
+       it = ht(432),
+       qt = ht(991),
+ ... (1 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L34` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L34) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L34)

```diff
-       return `"${(PP.length>JP?`${PP.slice(0,JP)}...`:PP).replace(/[^ -~]|["\\]/g,"?")}"`
+       return `"${(tt.length>pt?`${tt.slice(0,pt)}...`:tt).replace(/[^ -~]|["\\]/g,"?")}"`
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L44` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L44) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L44)

```diff
-       return [`loss holds ${TP(PP.lossHolds)}`, `stops packs ${TP(PP.lossStopsPack)}`, `any loss ${TP(PP.anyLoss)}`, `old intel ${TP(PP.oldIntelDriver)}`, `few wasm memories ${TP(PP.fewWasmMemories)}`, `default off for packs ${TP(PP.defaultOffForPacks)}`, `default off reason ${nu … [truncated]
+       return [`loss holds ${Bt(tt.lossHolds)}`, `stops packs ${Bt(tt.lossStopsPack)}`, `any loss ${Bt(tt.anyLoss)}`, `old intel ${Bt(tt.oldIntelDriver)}`, `few wasm memories ${Bt(tt.fewWasmMemories)}`, `default off for packs ${Bt(tt.defaultOffForPacks)}`, `default off reason ${nu … [truncated]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L55` → after: `L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L55) · [Before (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L55)

```diff
-       return `renderer requested ${JP}, runs ${RP}, from ${AP}${null===fP?"":`, fell back: ${DP(fP,80)}`}`
+       return `renderer requested ${pt}, runs ${ht}, from ${Lt}${null===Rt?"":`, fell back: ${Yt(Rt,80)}`}`
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L59` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L59) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L59)

```diff
-       return PP ? `stopping packs: iOS, ${null!==JP&&void 0!==JP?JP:1} losses in a row within a day` : "stopping packs"
+       return tt ? `stopping packs: iOS, ${null!==pt&&void 0!==pt?pt:1} losses in a row within a day` : "stopping packs"
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L64-L68` → after: `L64-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L64-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L64-L68) · [Before (L64-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L64-L68)

```diff
-       return `pick (wasm): backend ${null!==(JP=PP.backend)&&void 0!==JP?JP:"none"}, webgpu fallback ${null!==(RP=PP.reason)&&void 0!==RP?RP:"none"}, from ${null!==(AP=PP.source)&&void 0!==AP?AP:"none"}, storage pull breaks ${TP(PP.storagePullBreaks)}; packs run ${TP("webgpu"===P … [truncated]
-     }
- 
-     function WP(PP, JP, RP) {
-       return `pack ${null===PP?"(name not read)":DP(PP,ZP)} ${JP}${null===RP?"":`, ${RP} variants`}`
+       return `pick (wasm): backend ${null!==(pt=tt.backend)&&void 0!==pt?pt:"none"}, webgpu fallback ${null!==(ht=tt.reason)&&void 0!==ht?ht:"none"}, from ${null!==(Lt=tt.source)&&void 0!==Lt?Lt:"none"}, storage pull breaks ${Bt(tt.storagePullBreaks)}; packs run ${Bt("webgpu"===t … [truncated]
+     }
+ 
+     function lt(tt, pt, ht) {
+       return `pack ${null===tt?"(name not read)":Yt(tt,It)} ${pt}${null===ht?"":`, ${ht} variants`}`
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L91` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L91) · [Before (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L91)

```diff
-       (0, pP.e)("webgpuloss", PP)
+       (0, Kt.j)("webgpuloss", tt)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L96-L99` → after: `L96-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L96-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L96-L99) · [Before (L96-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L96-L99)

```diff
-         lossHolds: (0, yP.z)(),
-         lossStopsPack: (0, yP.E)(),
-         anyLoss: (0, yP.m)(),
-         oldIntelDriver: !0 === gP.h.getItem(jP.ab),
+         lossHolds: (0, rt.v)(),
+         lossStopsPack: (0, rt.C)(),
+         anyLoss: (0, rt.k)(),
+         oldIntelDriver: !0 === mt.g.getItem(Tt._),
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L101-L106` → after: `L101-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L101-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L101-L106) · [Before (L101-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L101-L106)

```diff
-         defaultOffForPacks: fP.e.isWebGpuDefaultOff(),
-         defaultOffReason: fP.e.webGpuDefaultOffReason(),
-         settingStored: gP.h.getItem(AP.sc),
-         setting: fP.e.get("clientEscMenuOptions").useWebGpu,
-         urlRenderer: wP.currentUrl.getSearchParam(IP.d),
-         storedRenderer: gP.h.getItem(IP.h)
+         defaultOffForPacks: Rt.b.isWebGpuDefaultOff(),
+         defaultOffReason: Rt.b.webGpuDefaultOffReason(),
+         settingStored: mt.g.getItem(Lt.qc),
+         setting: Rt.b.get("clientEscMenuOptions").useWebGpu,
+         urlRenderer: et.currentUrl.getSearchParam(kt.b),
+         storedRenderer: mt.g.getItem(kt.f)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L114` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L114) · [Before (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L114)

```diff
-         if ("object" !== typeof PP) return `unreadable (${typeof PP})`;
+         if ("object" !== typeof tt) return `unreadable (${typeof tt})`;
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L117` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L117) · [Before (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L117)

```diff
-           SP = ["browser " + (JP ? "this one" : "another"), null === sP ? "no time" : `set ${((RP-sP)/xP.k).toFixed(1)} h ago`, `losses ${"number"===typeof fP.losses?fP.losses:"unset (1)"}${null!==sP&&RP-sP<xP.g?", the last within a day":""}`, `first page ${"hidden"===fP.firstPag … [truncated]
+           bt = ["browser " + (pt ? "this one" : "another"), null === At ? "no time" : `set ${((ht-At)/it.i).toFixed(1)} h ago`, `losses ${"number"===typeof Rt.losses?Rt.losses:"unset (1)"}${null!==At&&ht-At<it.g?", the last within a day":""}`, `first page ${"hidden"===Rt.firstPag … [truncated]
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L120` → after: `L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L120) · [Before (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L120)

```diff
-           SP.push(`cause ${PP} ${!0===fP.causeSent?"reported":"unreported"}`)
+           bt.push(`cause ${tt} ${!0===Rt.causeSent?"reported":"unreported"}`)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L125` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L125) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L125)

```diff
-           return "object" === typeof PP && null !== PP && PP.browser === (0, yP.i)()
+           return "object" === typeof tt && null !== tt && tt.browser === (0, rt.g)()
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L133` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L133) · [Before (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L133)

```diff
-       const PP = (0, yP.t)().now;
+       const tt = (0, rt.o)().now;
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L142-L143` → after: `L142-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L142-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L142-L143) · [Before (L142-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L142-L143)

```diff
-       } = (0, yP.t)(), AP = JSON.stringify(PP) === JSON.stringify(JP) ? "jg" : `now ${FP(JP)}`;
-       NP(`load (${GP.B?"wasm":"js"}, os ${(0,lP.getOperatingSystem)()}): stored loss ${FP(PP)}; ${AP}; cause kept apart ${function(PP,JP){if(null===PP||void 0===PP)return"none";const{reason:RP,at:AP}="object"===typeof PP?PP:{},fP="number"===typeof AP?`
+       } = (0, rt.o)(), Lt = JSON.stringify(tt) === JSON.stringify(pt) ? "km" : `now ${Ft(pt)}`;
+       Pt(`load (${Ut.A?"wasm":"js"}, os ${(0,Gt.getOperatingSystem)()}): stored loss ${Ft(tt)}; ${Lt}; cause kept apart ${function(tt,pt){if(null===tt||void 0===tt)return"none";const{reason:ht,at:Lt}="object"===typeof tt?tt:{},Rt="number"===typeof Lt?`
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L145` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L145) · [Before (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L145)

```diff
-           ((JP - AP) / xP.k).toFixed(1)
+           ((pt - Lt) / it.i).toFixed(1)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L153` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L153) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L153)

```diff
-         `}((0,zP.i)(),Date.now())}; unreported ${function(PP,JP){if(null===PP||void 0===PP||"object"!==typeof PP)return"none";const RP=PP;return JP.map((PP=>`${PP} ${"number"===typeof RP[PP]?RP[PP]:0}`)).join(", ")}(RP,yP.e)}; webgpu_loss_page ${yP.B}`), NP(`load: ${hP(cP())}; pa … [truncated]
+         `}((0,ft.d)(),Date.now())}; unreported ${function(tt,pt){if(null===tt||void 0===tt||"object"!==typeof tt)return"none";const ht=tt;return pt.map((tt=>`${tt} ${"number"===typeof ht[tt]?ht[tt]:0}`)).join(", ")}(ht,rt.f)}; webgpu_loss_page ${rt.x}`), Pt(`load: ${Dt(gt())}; pa … [truncated]
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L158-L160` → after: `L158-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L158-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L158-L160) · [Before (L158-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L158-L160)

```diff
-         const AP = PP.setting ? "the setting is on" : (0, HP.d)(PP.packActive, PP.defaultOffForPacks) ? "the pack forces it" : PP.packActive ? "the pack can't force it: default off for packs" : "no active pack, setting off";
-         return `engine (js): useWebGpu ${TP(PP.useWebGpu)} (${AP}); ${aP(JP)}; webgpu fallback ${null!==RP&&void 0!==RP?RP:"unset"}`
-       }(PP, (0, sP.l)(), (0, lP.getWebGpuFallbackReason)()))
+         const Lt = tt.setting ? "the setting is on" : (0, ot.c)(tt.packActive, tt.defaultOffForPacks) ? "the pack forces it" : tt.packActive ? "the pack can't force it: default off for packs" : "no active pack, setting off";
+         return `engine (js): useWebGpu ${Bt(tt.useWebGpu)} (${Lt}); ${Mt(pt)}; webgpu fallback ${null!==ht&&void 0!==ht?ht:"unset"}`
+       }(tt, (0, At.i)(), (0, Gt.getWebGpuFallbackReason)()))
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L177` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L177) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L177)

```diff
-           }] = await Promise.all([Promise.resolve().then((() => RP(4989))), RP.e(122).then((() => RP(55246))), RP.e(167).then((() => RP(57159)))]), lP = await fP.load();
+           }] = await Promise.all([Promise.resolve().then((() => ht(5186))), ht.e(122).then((() => ht(55343))), ht.e(166).then((() => ht(57261)))]), Gt = await Rt.load();
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L179` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L179) · [Before (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L179)

```diff
-           const wP = null !== (JP = sP()) && void 0 !== JP ? JP : SP(PP),
+           const et = null !== (pt = At()) && void 0 !== pt ? pt : bt(tt),
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L183` → after: `L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L183) · [Before (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L183)

```diff
-             text: `${"active"===lP.status?WP(lP.pack.name,"active",IP.length):WP(null,`blocked (${lP.messageKey})`,null!==(AP=null===IP||void 0===IP?void 0:IP.length)&&void 0!==AP?AP:null)}; game policy ${wP}, runs in it ${gP?"yes":"no"}`,
+             text: `${"active"===Gt.status?lt(Gt.pack.name,"active",kt.length):lt(null,`blocked (${Gt.messageKey})`,null!==(Lt=null===kt||void 0===kt?void 0:kt.length)&&void 0!==Lt?Lt:null)}; game policy ${et}, runs in it ${mt?"yes":"no"}`,
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L187` → after: `L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L187) · [Before (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L187)

```diff
-       if (null === SP) return void(OP.noPack() && NP(`join ${sP}: no shader pack on this page (further joins without one not logged)`));
+       if (null === bt) return void(st.noPack() && Pt(`join ${At}: no shader pack on this page (further joins without one not logged)`));
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L190` → after: `L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L190) · [Before (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L190)

```diff
-       if ("cap" === GP) return void NP(`join ${sP}: further joins not logged`);
+       if ("cap" === Ut) return void Pt(`join ${At}: further joins not logged`);
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L194-L196` → after: `L194-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L194-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L194-L196) · [Before (L194-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L194-L196)

```diff
-               return void 0 === PP.couldntRun ? "joined" : `joined without the pack: ${PP.couldntRun}`;
-             case "NR":
-               return "NR";
+               return void 0 === tt.couldntRun ? "joined" : `joined without the pack: ${tt.couldntRun}`;
+             case "pA":
+               return "pA";
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L198` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L198) · [Before (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L198)

```diff
-               return `failed: ${PP.messageKey}`
+               return `failed: ${tt.messageKey}`
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L201-L202` → after: `L201-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L201-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L201-L202) · [Before (L201-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L201-L202)

```diff
-         wP = ("ok" === JP.status ? JP.couldntRun : "failed" === JP.status ? JP.messageKey : void 0) === mP ? `; cause: ${fP()}` : "";
-       "outcome" !== GP ? (NP(`join ${sP}: ${SP.text}`), SP.runs && (NP(`join ${sP}: needs WebGPU; ${AP()}`), NP(`join ${sP}: ${hP(cP())}`)), NP(`join ${sP}: ${lP}${wP}`)) : NP(`join ${sP}: ${lP}${wP}`)
+         et = ("ok" === pt.status ? pt.couldntRun : "failed" === pt.status ? pt.messageKey : void 0) === Xt ? `; cause: ${Rt()}` : "";
+       "outcome" !== Ut ? (Pt(`join ${At}: ${bt.text}`), bt.runs && (Pt(`join ${At}: needs WebGPU; ${Lt()}`), Pt(`join ${At}: ${Dt(gt())}`)), Pt(`join ${At}: ${Gt}${et}`)) : Pt(`join ${At}: ${Gt}${et}`)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L208` → after: `L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L208) · [Before (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L208)

```diff
-       return KP(PP, RP, (() => `Lite runtime ${null===JP?"no":"yes, running "+(fP?"yes":"no")}; ${aP((0,sP.l)())}`), (() => function(PP, JP, RP, AP) {
+       return Nt(tt, ht, (() => `Lite runtime ${null===pt?"no":"yes, running "+(Rt?"yes":"no")}; ${Mt((0,At.i)())}`), (() => function(tt, pt, ht, Lt) {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L211` → after: `L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L211) · [Before (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L211)

```diff
-         if ((0, HP.d)(PP.packActive, PP.defaultOffForPacks)) return "the pack forced WebGPU, yet nothing asked for a renderer: unexpected";
+         if ((0, ot.c)(tt.packActive, tt.defaultOffForPacks)) return "the pack forced WebGPU, yet nothing asked for a renderer: unexpected";
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L213` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L213) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L213)

```diff
-         return `a loss ${YP(RP,AP)}`
+         return `a loss ${Ct(ht,Lt)}`
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L223` → after: `L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L223) · [Before (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L223)

```diff
-         couldntRun: null !== RP && void 0 !== RP ? RP : void 0
+         couldntRun: null !== ht && void 0 !== ht ? ht : void 0
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L226` → after: `L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L226) · [Before (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L226)

```diff
-         return null === PP ? "pick not seen" : "off_after_loss" === PP.reason ? `off after a loss, ${"pack"===PP.source?YP(RP,AP):`from ${null!==(GP=PP.source)&&void 0!==GP?GP:"none"}`}` : "not_requested" === PP.reason ? `not requested, from ${null!==(SP=PP.source)&&void 0!==SP?S … [truncated]
+         return null === tt ? "pick not seen" : "off_after_loss" === tt.reason ? `off after a loss, ${"pack"===tt.source?Ct(ht,Lt):`from ${null!==(Ut=tt.source)&&void 0!==Ut?Ut:"none"}`}` : "not_requested" === tt.reason ? `not requested, from ${null!==(bt=tt.source)&&void 0!==bt?b … [truncated]
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L236-L237` → after: `L236-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L236-L237) · [Before (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L236-L237)

```diff
-         return `loss (${PP}): ${JP}${null===RP?"":` ${DP(RP,nP)}`}; ${AP}`
-       }(PP, JP, RP, `stored ${FP((0,yP.t)().now)}; holds ${fP.lossHolds?"yes":"no"}, stops packs ${fP.lossStopsPack?"yes":"no"}`))
+         return `loss (${tt}): ${pt}${null===ht?"":` ${Yt(ht,Qt)}`}; ${Lt}`
+       }(tt, pt, ht, `stored ${Ft((0,rt.o)().now)}; holds ${Rt.lossHolds?"yes":"no"}, stops packs ${Rt.lossStopsPack?"yes":"no"}`))
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L240` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L240) · [Before (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L240)

```diff
-   37001: (PP, JP, RP) => {
+   37339: (tt, pt, ht) => {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L245` → after: `L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L245) · [Before (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L245)

```diff
-       d: () => AP
+       c: () => Lt
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (1190 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed)

#### 1. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1)

```diff
- /*! For license information please see i61msn.worldgenWorker.2399bc4f.chunk.js.LICENSE.txt */
+ /*! For license information please see 8wx45.worldgenWorker.78108669.chunk.js.LICENSE.txt */
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L4)

```diff
-       2023: PP => {
+       2033: tt => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L82)

```diff
-             return JP === 1 / 0 ? JP : void 0 !== JP ? Math.max(0, Math.ceil(JP - RP())) : 0
+             return pt === 1 / 0 ? pt : void 0 !== pt ? Math.max(0, Math.ceil(pt - ht())) : 0
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L151` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L151) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L151)

```diff
-       5087: PP => {
+       5284: tt => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L157` → after: `L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L157) · [Before (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L157)

```diff
-       5089: PP => {
+       5290: tt => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L167` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L167) · [Before (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L167)

```diff
-       44310: PP => {
+       44611: tt => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L171` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L171) · [Before (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L171)

```diff
-             for (var SP = fP[sP] = new Array(JP), GP = sP < AP / 2 ? sP : sP + 1, lP = 1; lP <= JP; lP++) {
+             for (var bt = Rt[At] = new Array(pt), Ut = At < Lt / 2 ? At : At + 1, Gt = 1; Gt <= pt; Gt++) {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L178-L180` → after: `L178-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L178-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L178-L180) · [Before (L178-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L178-L180)

```diff
-       5084: (PP, JP, RP) => {
-         var AP = RP(5087),
-           fP = RP(5089),
+       5280: (tt, pt, ht) => {
+         var Lt = ht(5284),
+           Rt = ht(5290),
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L325-L328` → after: `L325-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L325-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L325-L328) · [Before (L325-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L325-L328)

```diff
-       44289: (PP, JP, RP) => {
-         var AP = RP(44297).integer,
-           fP = RP(44305),
-           sP = RP(44308);
+       44585: (tt, pt, ht) => {
+         var Lt = ht(44594).integer,
+           Rt = ht(44603),
+           At = ht(44605);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L392-L395` → after: `L392-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L392-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L392-L395) · [Before (L392-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L392-L395)

```diff
-       44319: (PP, JP, RP) => {
-         var AP = RP(44297).array,
-           fP = RP(44305),
-           sP = RP(44308);
+       44613: (tt, pt, ht) => {
+         var Lt = ht(44594).array,
+           Rt = ht(44603),
+           At = ht(44605);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L478-L479` → after: `L478-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L478-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L478-L479) · [Before (L478-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L478-L479)

```diff
-       44308: (PP, JP, RP) => {
-         var AP = RP(44310);
+       44605: (tt, pt, ht) => {
+         var Lt = ht(44611);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L498-L500` → after: `L498-L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L498-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L498-L500) · [Before (L498-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L498-L500)

```diff
-       44282: (PP, JP, RP) => {
-         var AP = RP(44289),
-           fP = RP(44319);
+       44581: (tt, pt, ht) => {
+         var Lt = ht(44585),
+           Rt = ht(44613);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L521` → after: `L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L521) · [Before (L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L521)

```diff
-       44305: PP => {
+       44603: tt => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L535` → after: `L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L535) · [Before (L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L535)

```diff
-       44297: PP => {
+       44594: tt => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L561-L562` → after: `L561-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L561-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L561-L562) · [Before (L561-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L561-L562)

```diff
-       41657: (PP, JP, RP) => {
-         var AP = RP(41661);
+       41927: (tt, pt, ht) => {
+         var Lt = ht(41933);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L594` → after: `L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L594) · [Before (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L594)

```diff
-       41661: (PP, JP) => {
+       41933: (tt, pt) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L648` → after: `L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L648) · [Before (L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L648)

```diff
-       44222: (PP, JP, RP) => {
+       44522: (tt, pt, ht) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L650` → after: `L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L650) · [Before (L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L650)

```diff
-           e: () => IJ
+           c: () => mp
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L652-L654` → after: `L652-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L652-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L652-L654) · [Before (L652-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L652-L654)

```diff
-         var AP = RP(44243),
-           fP = RP(44235),
-           sP = RP(44328);
+         var Lt = ht(44550),
+           Rt = ht(44535),
+           At = ht(44628);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L663` → after: `L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L663) · [Before (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L663)

```diff
-           return SP(`${PP}Wasteland`)
+           return bt(`${tt}Wasteland`)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L698` → after: `L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L698) · [Before (L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L698)

```diff
-           return 36 * (1 === AP ? PP : JP) + 2 + Math.floor(32 * lP(PP, JP, RP ^ jP ^ AP))
+           return 36 * (1 === Lt ? tt : pt) + 2 + Math.floor(32 * Gt(tt, pt, ht ^ Tt ^ Lt))
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L700-L701` → after: `L700-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L700-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L700-L701) · [Before (L700-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L700-L701)

```diff
-         var pP = RP(44226),
-           xP = RP(44239);
+         var Kt = ht(44527),
+           it = ht(44544);
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L728` → after: `L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L728) · [Before (L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L728)

```diff
-             PP !== aP && (aP = PP, YP = (0, pP.j)(PP), iP = GP(PP))
+             tt !== Mt && (Mt = tt, Ct = (0, Kt.h)(tt), jt = Ut(tt))
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L777` → after: `L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L777) · [Before (L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L777)

```diff
-               return AP > RP && (sP = .25 - sP), PP < 0 && (sP = .5 - sP), JP < 0 ? 1 - sP : sP
+               return Lt > ht && (At = .25 - At), tt < 0 && (At = .5 - At), pt < 0 ? 1 - At : At
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L810` → after: `L810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L810) · [Before (L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L810)

```diff
-             return RP && rP(RP, PP, JP) ? RP : null
+             return ht && dt(ht, tt, pt) ? ht : null
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L817` → after: `L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L817) · [Before (L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L817)

```diff
-                 if (sP && fP >= sP.floorY - xP.e && AP <= sP.topY + HP) {
+                 if (At && Rt >= At.floorY - it.h && Lt <= At.topY + ot) {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L842` → after: `L842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L842) · [Before (L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L842)

```diff
-         var qP = RP(44267);
+         var vt = ht(44568);
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L846` → after: `L846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L846) · [Before (L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L846)

```diff
-             this.hg = JP, this.chances = fP, this.mound = sP, this.order = ["deadBush", "rock", "rubble", "dryCactus", "bone", "grass", "tallGrass"], this.ids = void 0, this.salt = void 0, this.sinkholes = void 0, this.salt = RP.salt ^ SP(AP), this.sinkholes = RP.sinkholes;
+             this.Bm = pt, this.chances = Rt, this.mound = At, this.order = ["deadBush", "rock", "rubble", "dryCactus", "bone", "grass", "tallGrass"], this.ids = void 0, this.salt = void 0, this.sinkholes = void 0, this.salt = ht.salt ^ bt(Lt), this.sinkholes = ht.sinkholes;
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L867` → after: `L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L867) · [Before (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L867)

```diff
-               for (let fP = 0; fP < GP.height && lP + fP < this.hg; fP++) lP + fP >= 0 && PP.set(AP - JP, lP + fP, sP - RP, GP.block);
+               for (let Rt = 0; Rt < Ut.height && Gt + Rt < this.Bm; Rt++) Gt + Rt >= 0 && tt.set(Lt - pt, Gt + Rt, At - ht, Ut.block);
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L874` → after: `L874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L874) · [Before (L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L874)

```diff
-               if (IP += null !== (gP = this.chances[jP]) && void 0 !== gP ? gP : 0, wP < IP) return void(eP.has(jP) && this.sinkholes.taking(AP, sP) || this.place(PP, AP - JP, SP + 1 - fP, sP - RP, jP, lP(AP, sP, 1540483477 ^ this.salt)))
+               if (kt += null !== (mt = this.chances[Tt]) && void 0 !== mt ? mt : 0, et < kt) return void(Zt.has(Tt) && this.sinkholes.taking(Lt, At) || this.place(tt, Lt - pt, bt + 1 - Rt, At - ht, Tt, Gt(Lt, At, 1540483477 ^ this.salt)))
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L879` → after: `L879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L879) · [Before (L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L879)

```diff
-                 RP + fP >= 0 && RP + fP < this.hg && PP.set(JP, RP + fP, AP, sP)
+                 ht + Rt >= 0 && ht + Rt < this.Bm && tt.set(pt, ht + Rt, Lt, At)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L896` → after: `L896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L896) · [Before (L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L896)

```diff
-             super.init(), this.floraGenerator = new dP(this.blockMetadata, this.hg, this.noise, this.seed, this.floraChances, ((PP, JP) => this.mound(PP, JP)))
+             super.init(), this.floraGenerator = new yt(this.blockMetadata, this.Bm, this.noise, this.seed, this.floraChances, ((tt, pt) => this.mound(tt, pt)))
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L934` → after: `L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L934) · [Before (L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L934)

```diff
-               return 0 === AP || 1 === AP && lP(PP, JP, RP ^ jP ^ 3) < .5 ? 2 - AP : 0
+               return 0 === Lt || 1 === Lt && Gt(tt, pt, ht ^ Tt ^ 3) < .5 ? 2 - Lt : 0
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L963` → after: `L963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L963) · [Before (L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L963)

```diff
-             })), this.canyon = new fP.h([{
+             })), this.canyon = new Rt.g([{
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L966` → after: `L966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L966) · [Before (L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L966)

```diff
-             }], `${PP}WastelandCanyon`), this.canyonWarp = new fP.h([{
+             }], `${tt}WastelandCanyon`), this.canyonWarp = new Rt.g([{
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L969` → after: `L969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L969) · [Before (L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L969)

```diff
-             }], `${PP}WastelandCanyonWarp`), this.canyonMask = new fP.h([{
+             }], `${tt}WastelandCanyonWarp`), this.canyonMask = new Rt.g([{
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L972` → after: `L972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L972) · [Before (L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L972)

```diff
-             }], `${PP}WastelandCanyonMask`), this.patchNoise = new fP.h([{
+             }], `${tt}WastelandCanyonMask`), this.patchNoise = new Rt.g([{
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L978` → after: `L978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L978) · [Before (L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L978)

```diff
-             }], `${PP}WastelandPatch`), this.fineNoise = new fP.h([{
+             }], `${tt}WastelandPatch`), this.fineNoise = new Rt.g([{
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L984` → after: `L984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L984) · [Before (L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L984)

```diff
-             }], `${PP}WastelandFine`)
+             }], `${tt}WastelandFine`)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1007-L1010` → after: `L1007-L1010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1007-L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1007-L1010) · [Before (L1007-L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1007-L1010)

```diff
-         var CP = RP(3604),
-           MP = RP(766),
-           UP = RP(43212),
-           tP = RP(44256);
+         var Ht = ht(3681),
+           Vt = ht(723),
+           ct = ht(43497),
+           zt = ht(44560);
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1020-L1021` → after: `L1020-L1021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1020-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1020-L1021) · [Before (L1020-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1020-L1021)

```diff
-             const PP = new UP.d;
-             return PP.set(0, 0, 0, VP("5BMAAh0CiAEBHQGIAQEdA4gBBB0BiAECHQ8AAoEBAYgBAYEBBIgBAYEBBYgBA4EBDwAFgQEBiAEFfwOBAQOIAQ8AAYIBBYABBX8BgAEBggEBgAEBggEBgAEBggEPAAGCAQWAAQV/AYIBBIABAYIBDwABggEFgAEFfwGAAQEAA4ABAYIBDwABggEFgAEFfwWAAQGCAQ8AAYIBAYABAQAMgAECggEPAAGCAQWAAQKCAQiAAQGCA … [truncated]
+             const tt = new ct.e;
+             return tt.set(0, 0, 0, St("5BMAAh0CiAEBHQGIAQEdA4gBBB0BiAECHQ8AAoEBAYgBAYEBBIgBAYEBBYgBA4EBDwAFgQEBiAEFfwOBAQOIAQ8AAYIBBYABBX8BgAEBggEBgAEBggEBgAEBggEPAAGCAQWAAQV/AYIBBIABAYIBDwABggEFgAEFfwGAAQEAA4ABAYIBDwABggEFgAEFfwWAAQGCAQ8AAYIBAYABAQAMgAECggEPAAGCAQWAAQKCAQiAAQGCA … [truncated]
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1061-L1062` → after: `L1061-L1062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1061-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1061-L1062) · [Before (L1061-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1061-L1062)

```diff
-               qualityDistribution: new CP.d([{
-                 value: MP.h.UNCOMMON,
+               qualityDistribution: new Ht.e([{
+                 value: Vt.g.UNCOMMON,
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1065` → after: `L1065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1065) · [Before (L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1065)

```diff
-                 value: MP.h.RARE,
+                 value: Vt.g.RARE,
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1068` → after: `L1068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1068) · [Before (L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1068)

```diff
-                 value: MP.h.EPIC,
+                 value: Vt.g.EPIC,
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1076` → after: `L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1076) · [Before (L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1076)

```diff
-               mobTypeDistribution: new CP.d([{
+               mobTypeDistribution: new Ht.e([{
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1094` → after: `L1094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1094) · [Before (L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1094)

```diff
-             super(PP, JP, RP, `${sP}DustFlats`, SP, GP, AJ(AP.m.MEDIUM, 1.25, PJ)), this.key = "dustFlats", this.floraChances = {
+             super(tt, pt, ht, `${At}DustFlats`, bt, Ut, Rp(Lt.o.MEDIUM, 1.25, pp)), this.key = "dustFlats", this.floraChances = {
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1098` → after: `L1098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1098) · [Before (L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1098)

```diff
-             }, this.deadTreeChance = 3, this.fallenLogChance = 1, this.outcropChance = vP.dustFlats, this.height = void 0, this.treeMinDist = 20, this.topsoilBlockType = this.ids["Dry Grass Block"], this.height = new fP.h([{
+             }, this.deadTreeChance = 3, this.fallenLogChance = 1, this.outcropChance = Ot.dustFlats, this.height = void 0, this.treeMinDist = 20, this.topsoilBlockType = this.ids["Dry Grass Block"], this.height = new Rt.g([{
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1104` → after: `L1104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1104) · [Before (L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1104)

```diff
-             }], `${sP}DustFlatsHeight`)
+             }], `${At}DustFlatsHeight`)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1119` → after: `L1119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1119) · [Before (L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1119)

```diff
-             super(PP, JP, RP, `${AP}ScorchedMesa`, sP, SP), this.key = "scorchedMesa", this.floraChances = {
+             super(tt, pt, ht, `${Lt}ScorchedMesa`, At, bt), this.key = "scorchedMesa", this.floraChances = {
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1123` → after: `L1123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1123) · [Before (L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1123)

```diff
-             }, this.outcropChance = vP.scorchedMesa, this.deadTreeChance = 1, this.strataDepth = 90, this.canyonStrength = 1.3, this.height = void 0, this.bandPalette = void 0, this.treeMinDist = 45, this.topsoilBlockType = this.ids["Red Sand"], this.lowsoilBlockType = this.ids[" … [truncated]
+             }, this.outcropChance = Ot.scorchedMesa, this.deadTreeChance = 1, this.strataDepth = 90, this.canyonStrength = 1.3, this.height = void 0, this.bandPalette = void 0, this.treeMinDist = 45, this.topsoilBlockType = this.ids["Red Sand"], this.lowsoilBlockType = this.ids[" … [truncated]
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1129` → after: `L1129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1129) · [Before (L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1129)

```diff
-             }], `${AP}ScorchedMesaHeight`);
+             }], `${Lt}ScorchedMesaHeight`);
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1161` → after: `L1161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1161) · [Before (L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1161)

```diff
-             super(PP, JP, RP, `${AP}ShatteredHighlands`, sP, SP), this.key = "shatteredHighlands", this.floraChances = {
+             super(tt, pt, ht, `${Lt}ShatteredHighlands`, At, bt), this.key = "shatteredHighlands", this.floraChances = {
```
