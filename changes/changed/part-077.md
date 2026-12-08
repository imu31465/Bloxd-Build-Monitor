# Changed — Bundle Modifications Report (Part 077 / 085)

- **Updated at**: `2026-12-09T00:35 JST`
- **Part**: `77 / 85` (**401** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 076](part-076.md) · [Part 078 →](part-078.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (c6caxy.bad429cd → i61msn.7a9e44af · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (1083 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074)

#### 967. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8679-L8681` → after: `L8685-L8687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8685-L8687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8685-L8687) · [Before (L8679-L8681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8679-L8681)

```diff
-             const rb = bb.headerWord(tQ.I.LoadSteps);
-             null === xm || gm === af && !xm.frame(bf, 0 !== (rb & tQ.V.TerrainDrawn)) || (xm = null);
-             if (0 === (rb & tQ.U.PlayerBound)) return;
+             const GP = PP.headerWord(qR.K.LoadSteps);
+             null === aw || Ww === Dl && !aw.frame(sl, 0 !== (GP & qR.X.TerrainDrawn)) || (aw = null);
+             if (0 === (GP & qR.V.PlayerBound)) return;
```

#### 968. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8686` → after: `L8692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8692) · [Before (L8686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8686)

```diff
-             const Ab = null !== (Lb = null === fb || void 0 === fb ? void 0 : fb.firstView) && void 0 !== Lb ? Lb : hQ.T.NotYet;
+             const IP = null !== (JP = null === lP || void 0 === lP ? void 0 : lP.firstView) && void 0 !== JP ? JP : kR.T.NotYet;
```

#### 969. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8688` → after: `L8694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8694) · [Before (L8688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8688)

```diff
-             if (Tm && (!0 !== (null === (Yb = (0, yb.e)()) || void 0 === Yb ? void 0 : Yb.isSessionLive) || !mb)) return;
+             if (Lw && (!0 !== (null === (AP = (0, QP.h)()) || void 0 === AP ? void 0 : AP.isSessionLive) || !wP)) return;
```

#### 970. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8690` → after: `L8696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8696) · [Before (L8690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8690)

```diff
-             gm = af, om.shown(), Zf && null !== Jf && (0, ZV.e)(Jf.game, null !== (Fb = bb.firstViewTerrainCodes()) && void 0 !== Fb ? Fb : []);
+             Ww = Dl, Nw.shown(), El && null !== Ol && (0, Ef.d)(Ol.game, null !== (gP = PP.firstViewTerrainCodes()) && void 0 !== gP ? gP : []);
```

#### 971. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8693` → after: `L8699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8699) · [Before (L8693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8693)

```diff
-                 af === wb && (0, Gb.C)()
+                 Dl === jP && (0, yP.q)()
```

#### 972. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8704` → after: `L8710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8710) · [Before (L8704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8704)

```diff
-             Tm = !0, zm.shown(), performance.mark(WH.d), null === (Hb = Fm) || void 0 === Hb || Hb.view(), (0, vY.p)("render") && Promise.all([Qb.e(100), Qb.e(63)]).then((() => Qb(6638))).then((bb => {
+             Lw = !0, Yw.shown(), performance.mark(Vs.c), null === (sP = yw) || void 0 === sP || sP.view(), (0, EA.h)("render") && Promise.all([RP.e(101), RP.e(63)]).then((() => RP(6671))).then((PP => {
```

#### 973. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8714` → after: `L8720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8720) · [Before (L8714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8714)

```diff
-             null !== Tb && (0, Gb.V)("wasm_view_links", Xb, (0, kb.Bb)(Tb));
+             null !== zP && (0, yP.D)("wasm_view_links", vP, (0, pP.Nb)(zP));
```

#### 974. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8717-L8718` → after: `L8723-L8724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8723-L8724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8723-L8724) · [Before (L8717-L8718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8717-L8718)

```diff
-               lb = Zf ? bb.readFirstViewWait(ib, null !== ab && void 0 !== ab ? ab : 0) : null;
-             null !== lb && (0, Gb.T)(lb);
+               HP = El ? PP.readFirstViewWait(xP, null !== LP && void 0 !== LP ? LP : 0) : null;
+             null !== HP && (0, yP.C)(HP);
```

#### 975. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8725` → after: `L8731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8731) · [Before (L8725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8725)

```diff
-               if (console.warn(`${BS} playable at ${Xb} ms on the first view's ${Lb} backstop, ${Qb}: it wasn't drawn whole in time`), Nb = {
+               if (console.warn(`${KS} playable at ${vP} ms on the first view's ${JP} backstop, ${RP}: it wasn't drawn whole in time`), ZP = {
```

#### 976. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8728` → after: `L8734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8734) · [Before (L8728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8728)

```diff
-                 }, (0, Gb.V)("wasm_view_backstop", Xb, `${Lb}:${Qb}`), "long" === Lb) {
+                 }, (0, yP.D)("wasm_view_backstop", vP, `${JP}:${RP}`), "long" === JP) {
```

#### 977. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8730-L8731` → after: `L8736-L8737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8736-L8737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8736-L8737) · [Before (L8730-L8731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8730-L8731)

```diff
-                 const Lb = null !== (sb = null === (xb = Jf) || void 0 === xb ? void 0 : xb.game) && void 0 !== sb ? sb : "";
-                 xm = new OY.b((() => {
+                 const JP = null !== (nP = null === (DP = Ol) || void 0 === DP ? void 0 : DP.game) && void 0 !== nP ? nP : "";
+                 aw = new cA.e((() => {
```

#### 978. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8736` → after: `L8742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8742) · [Before (L8736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8736)

```diff
-                   (0, NY.reportFirstViewNoTerrain)(Lb, Qb, Yb, kr), (0, CL.w)("noTerrain")
+                   (0, ZA.reportFirstViewNoTerrain)(JP, RP, AP, nG), (0, eJ.n)("noTerrain")
```

#### 979. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8739` → after: `L8745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8745) · [Before (L8739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8739)

```diff
-             } else console.info(`${BS} playable at ${Xb} ms${Zf?"":" (no renderer)"}`);
+             } else console.info(`${KS} playable at ${vP} ms${El?"":" (no renderer)"}`);
```

#### 980. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8746-L8748` → after: `L8752-L8754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8752-L8754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8752-L8754) · [Before (L8746-L8748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8746-L8748)

```diff
-               console.error(`${BS} item sprites didn't load, so item particles show the missing texture`, bb)
-             })), kH.e.warm()
-           }(bb), Xb && null !== af && 0 !== (bb.headerWord(tQ.I.LoadSteps) & tQ.V.MeshLanded) && (em = af), (0, iH.e)(null !== af && em === af && gm !== af), (0, iH.h)(null !== af));
+               console.error(`${KS} item sprites didn't load, so item particles show the missing texture`, PP)
+             })), ns.d.warm()
+           }(PP), vP && null !== Dl && 0 !== (PP.headerWord(qR.K.LoadSteps) & qR.X.MeshLanded) && (Ow = Dl), (0, Ds.j)(null !== Dl && Ow === Dl && Ww !== Dl), (0, Ds.k)(null !== Dl));
```

#### 981. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8758-L8759` → after: `L8764-L8765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8764-L8765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8764-L8765) · [Before (L8758-L8759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8758-L8759)

```diff
-               if ((0, CQ.e)(ib)) {
-                 bb.crashOn(LY.l, ib);
+               if ((0, eR.j)(xP)) {
+                 PP.crashOn(JA.n, xP);
```

#### 982. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8762` → after: `L8768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8768) · [Before (L8762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8762)

```diff
-               console.error(`${BV} an input action listener threw`, ib)
+               console.error(`${ef} an input action listener threw`, xP)
```

#### 983. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8765` → after: `L8771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8771) · [Before (L8765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8765)

```diff
-           }(bb), Vb && (0, mQ.b)();
+           }(PP), fP && (0, wR.c)();
```

#### 984. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8774` → after: `L8780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8780) · [Before (L8774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8774)

```diff
-       console.error(`${BS} a frame-start listener threw`, bb)
+       console.error(`${KS} a frame-start listener threw`, PP)
```

#### 985. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8783` → after: `L8789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8789) · [Before (L8783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8783)

```diff
-       console.error(`${BS} a before-frame listener threw`, bb)
+       console.error(`${KS} a before-frame listener threw`, PP)
```

#### 986. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8790` → after: `L8796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8796) · [Before (L8790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8790)

```diff
-       if (Yb.isStopped || tm || (0, OH.e)()) return void zm.shown();
+       if (AP.isStopped || Bw || (0, ds.d)()) return void Yw.shown();
```

#### 987. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8799-L8800` → after: `L8805-L8806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8805-L8806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8805-L8806) · [Before (L8799-L8800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8799-L8800)

```diff
-         bound: 0 !== (rb & tQ.U.PlayerBound),
-         preload: 0 !== (rb & tQ.U.JoinPreload),
+         bound: 0 !== (GP & qR.V.PlayerBound),
+         preload: 0 !== (GP & qR.V.JoinPreload),
```

#### 988. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8802` → after: `L8808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8808) · [Before (L8802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8802)

```diff
-         renderPending: null !== (Lb = null === (Qb = Yb.lastHeader) || void 0 === Qb ? void 0 : Qb.renderPending) && void 0 !== Lb ? Lb : 0,
+         renderPending: null !== (JP = null === (RP = AP.lastHeader) || void 0 === RP ? void 0 : RP.renderPending) && void 0 !== JP ? JP : 0,
```

#### 989. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8804` → after: `L8810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8810) · [Before (L8804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8804)

```diff
-         canvasEmpty: null !== rm && (0, BY.e)(rm.element, rm.canvas)
+         canvasEmpty: null !== Iw && (0, FA.h)(Iw.element, Iw.canvas)
```

#### 990. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8806` → after: `L8812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8812) · [Before (L8806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8806)

```diff
-       fb.bound && null === fb.wait && console.warn(`${BS} the first view's wait couldn't be read as the load ended: its report says lacked none`), (0, NY.reportFirstViewUnshown)(Pm, Vb, fb, Sb, kr), "hidden" !== bb && "pagehide" !== bb || (0, NY.flushCrashReports)(FL.b)
+       lP.bound && null === lP.wait && console.warn(`${KS} the first view's wait couldn't be read as the load ended: its report says lacked none`), (0, ZA.reportFirstViewUnshown)(iw, fP, lP, SP, nG), "hidden" !== PP && "pagehide" !== PP || (0, ZA.flushCrashReports)(gJ.b)
```

#### 991. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8818-L8819` → after: `L8824-L8825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8824-L8825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8824-L8825) · [Before (L8818-L8819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8818-L8819)

```diff
-       const Lb = (0, yb.e)(),
-         Qb = (0, yb.n)(),
+       const JP = (0, QP.h)(),
+         RP = (0, QP.q)(),
```

#### 992. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8821` → after: `L8827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8827) · [Before (L8821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8821)

```diff
-         Vb = bb.headerWord(tQ.I.LoadSteps);
+         fP = PP.headerWord(qR.K.LoadSteps);
```

#### 993. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8839` → after: `L8845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8845) · [Before (L8839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8839)

```diff
-         return 0 !== (bb & tQ.V[Qb])
+         return 0 !== (PP & qR.X[RP])
```

#### 994. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8852` → after: `L8858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8858) · [Before (L8852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8852)

```diff
-           Yb = am.take(bb.headerWord(tQ.I.LoadSteps), {
+           AP = nw.take(PP.headerWord(qR.K.LoadSteps), {
```

#### 995. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8859` → after: `L8865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8865) · [Before (L8859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8859)

```diff
-         for (const Hb of MF(Yb))(0, Gb.N)(Hb, Vb)
+         for (const sP of og(AP))(0, yP.x)(sP, fP)
```

#### 996. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8861-L8862` → after: `L8867-L8868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8867-L8868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8867-L8868) · [Before (L8861-L8862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8861-L8862)

```diff
-       if (null === lm && IF() && (lm = performance.now()), null === af || 0 === (bb.headerWord(tQ.I.LoadSteps) & tQ.U.PlayerBound) ? sm = null : sm ??= performance.now(), null === Nf && null === af) return;
-       null === lm || Nm || (Nm = !0, (0, Gb.V)("wasm_startup_loaded", lm));
+       if (null === Dw && Fg() && (Dw = performance.now()), null === Dl || 0 === (PP.headerWord(qR.K.LoadSteps) & qR.V.PlayerBound) ? hw = null : hw ??= performance.now(), null === hl && null === Dl) return;
+       null === Dw || Tw || (Tw = !0, (0, yP.D)("wasm_startup_loaded", Dw));
```

#### 997. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8864-L8865` → after: `L8870-L8871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8870-L8871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8870-L8871) · [Before (L8864-L8865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8864-L8865)

```diff
-       null !== af ? Qb = -1 : !0 === (null === (Lb = hf) || void 0 === Lb ? void 0 : Lb.activated) && (Qb = ~tQ.V.TerrainDrawn);
-       const Yb = bb.headerWord(tQ.I.LoadSteps) & Qb & ~im;
+       null !== Dl ? RP = -1 : !0 === (null === (JP = Kl) || void 0 === JP ? void 0 : JP.activated) && (RP = ~qR.X.TerrainDrawn);
+       const AP = PP.headerWord(qR.K.LoadSteps) & RP & ~Zw;
```

#### 998. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8870-L8871` → after: `L8876-L8877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8876-L8877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8876-L8877) · [Before (L8870-L8871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8870-L8871)

```diff
-       0 !== (Yb & tQ.V.PlayerChunk) && (zm.playerChunk(Vb, document.hidden), Pm = null !== (Hb = null !== (Sb = null === (rb = Jf) || void 0 === rb ? void 0 : rb.game) && void 0 !== Sb ? Sb : sf) && void 0 !== Hb ? Hb : "", (0, NY.warmCrashCounts)());
-       for (const fb of MF(Yb))(0, Gb.V)(fb, Vb)
+       0 !== (AP & qR.X.PlayerChunk) && (Yw.playerChunk(fP, document.hidden), iw = null !== (sP = null !== (SP = null === (GP = Ol) || void 0 === GP ? void 0 : GP.game) && void 0 !== SP ? SP : al) && void 0 !== sP ? sP : "", (0, ZA.warmCrashCounts)());
+       for (const lP of og(AP))(0, yP.D)(lP, fP)
```

#### 999. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8904` → after: `L8910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8910) · [Before (L8904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8904)

```diff
-       tm = !0, pm.stop(), om.end(), (0, HS.endLookDebugTake)(), AS = null, tA(), (0, cb.K)().unlockPointer(), (0, cb.G)(null), null === (bb = hr) || void 0 === bb || bb(), hr = null, null === (Lb = (0, yb.n)()) || void 0 === Lb || Lb.followCursorAim(null), (0, mQ.C)(), (0, yb.c)( … [truncated]
+       Bw = !0, Xw.stop(), Nw.end(), (0, IS.endLookDebugTake)(), zS = null, KI(), (0, BP.L)().unlockPointer(), (0, BP.H)(null), null === (PP = BG) || void 0 === PP || PP(), BG = null, null === (JP = (0, QP.q)()) || void 0 === JP || JP.followCursorAim(null), (0, wR.A)(), (0, QP.f)( … [truncated]
```

#### 1000. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8906` → after: `L8912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8912) · [Before (L8906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8906)

```diff
-       or = null, ab && (ab.stop(), vF(ab)), null === (wb = yr) || void 0 === wb || wb.dispose(), yr = null, null === (Xb = Wr) || void 0 === Xb || Xb.dispose(), Wr = null, tr = null, null === (Gb = qr) || void 0 === Gb || Gb(), qr = null, null === (Tb = Or) || void 0 === Tb || Tb … [truncated]
+       FG = null, LP && (LP.stop(), Pj(LP)), null === (jP = bG) || void 0 === jP || jP.dispose(), bG = null, null === (vP = VG) || void 0 === vP || vP.dispose(), VG = null, QG = null, null === (yP = MG) || void 0 === yP || yP(), MG = null, null === (zP = dG) || void 0 === zP || zP … [truncated]
```

#### 1001. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8912-L8913` → after: `L8918-L8919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8918-L8919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8918-L8919) · [Before (L8912-L8913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8912-L8913)

```diff
-         console.warn(`${BS} the sky's images didn't release`, Nb)
-       }(0, aH.f)(null), null === (ib = mr) || void 0 === ib || ib.pagePreviews().endSession(null === (0, IL.p)())
+         console.warn(`${KS} the sky's images didn't release`, ZP)
+       }(0, Ts.g)(null), null === (xP = yG) || void 0 === xP || xP.pagePreviews().endSession(null === (0, oJ.o)())
```

#### 1002. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8918-L8924` → after: `L8924-L8930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8924-L8930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8924-L8930) · [Before (L8918-L8924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8918-L8924)

```diff
-       const Vb = null !== (Qb = null === (Yb = or) || void 0 === Yb ? void 0 : Yb.details()) && void 0 !== Qb ? Qb : {},
-         Hb = bb.site === tS || bb.site === CS || bb.site === NY.RENDER_RELOAD_SITE || bb.site === qS ? bb.error instanceof WebAssembly.RuntimeError || bb.error instanceof ZQ.b : !(0, dQ.n)(bb.error) && (0, LY.N)(bb);
-       Hb && bb.error instanceof Error && (0, IL.V)(bb.error);
-       const Sb = Hb || bb.site === LY.x ? (0, NY.readTrap)(bb.error) : null,
-         rb = null !== Sb && (0, uQ.d)(Sb.kind, Sb.refusedBytes) ? Sb.refusedBytes : 0,
-         fb = (0, kY.p)(),
-         mb = null === jr ? (0, XH.r)(function() {
+       const fP = null !== (RP = null === (AP = FG) || void 0 === AP ? void 0 : AP.details()) && void 0 !== RP ? RP : {},
+         sP = PP.site === QS || PP.site === CS || PP.site === ZA.RENDER_RELOAD_SITE || PP.site === MS ? PP.error instanceof WebAssembly.RuntimeError || PP.error instanceof tR.d : !(0, uR.p)(PP.error) && (0, JA.K)(PP);
+       sP && PP.error instanceof Error && (0, oJ.X)(PP.error);
+       const SP = sP || PP.site === JA.B ? (0, ZA.readTrap)(PP.error) : null,
+         GP = null !== SP && (0, KR.g)(SP.kind, SP.refusedBytes) ? SP.refusedBytes : 0,
+         lP = (0, pA.l)(),
+         wP = null === kG ? (0, Ls.t)(function() {
```

#### 1003. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8931` → after: `L8937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8937) · [Before (L8931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8931)

```diff
-         Ab = rb > 0 && !mb && dA() && !(0, OH.e)() ? (0, kY.q)() : void 0;
+         IP = GP > 0 && !wP && Rg() && !(0, ds.d)() ? (0, pA.n)() : void 0;
```

#### 1004. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8933` → after: `L8939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8939) · [Before (L8933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8933)

```diff
-       if (tF(), (0, OH.e)()) return Im.releaseNow(), console.warn(`${BS} the session stopped at ${bb.site} as the page reloads`, bb.error), void((0, dQ.n)(bb.error) || (null === (Fb = bb.header) || void 0 === Fb ? void 0 : Fb.lastError) === hQ.D.CoreBusy || (0, NY.reportStoppedCo … [truncated]
+       if (Kg(), (0, ds.d)()) return kw.releaseNow(), console.warn(`${KS} the session stopped at ${PP.site} as the page reloads`, PP.error), void((0, uR.p)(PP.error) || (null === (gP = PP.header) || void 0 === gP ? void 0 : gP.lastError) === kR.B.CoreBusy || (0, ZA.reportStoppedCo … [truncated]
```

#### 1005. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8951-L8952` → after: `L8957-L8958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8957-L8958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8957-L8958) · [Before (L8951-L8952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8951-L8952)

```diff
-       hm = !0, (0, JY.V)(), null === (Lb = qf) || void 0 === Lb || Lb.abort(), qf = null, JH.c.release();
-       const Sb = Em ? null !== (Qb = Yb.cancel) && void 0 !== Qb ? Qb : "general:back" : null;
+       Kw = !0, (0, YA.P)(), null === (JP = Cl) || void 0 === JP || JP.abort(), Cl = null, rs.e.release();
+       const SP = qw ? null !== (RP = AP.cancel) && void 0 !== RP ? RP : "general:back" : null;
```

#### 1006. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8959` → after: `L8965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8965) · [Before (L8959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8959)

```diff
-         Em && (0, FL.e)("/")
+         qw && (0, gJ.d)("/")
```

#### 1007. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8971` → after: `L8977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8977) · [Before (L8971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8971)

```diff
-       return !(Qb - Ff[bb] < RS) && (Ff[bb] = Qb, console.warn(`${BS} ${Lb}`), !0)
+       return !(RP - pl[PP] < AG) && (pl[PP] = RP, console.warn(`${KS} ${JP}`), !0)
```

#### 1008. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8980` → after: `L8986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8986) · [Before (L8980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8980)

```diff
-       Hb !== wf && uF("dropped", `${Hb} records dropped so far (input ${Lb.dropped}, options ${Vb}, net ${Qb.dropped}, worker ${Yb.dropped}, net-out ${Xf})`) && (wf = Hb)
+       sP !== xl && Cg("dropped", `${sP} records dropped so far (input ${JP.dropped}, options ${fP}, net ${RP.dropped}, worker ${AP.dropped}, net-out ${Ll})`) && (xl = sP)
```

#### 1009. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8985` → after: `L8991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8991) · [Before (L8985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8985)

```diff
-       const Qb = (0, gY.h)();
+       const RP = (0, aA.g)();
```

#### 1010. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8987` → after: `L8993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8993) · [Before (L8987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8987)

```diff
-       const Yb = (0, IY.m)(Qb);
+       const AP = (0, oA.q)(RP);
```

#### 1011. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8990` → after: `L8996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8996) · [Before (L8990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8990)

```diff
-         horizontal: Math.min(Yb.horizontal, null !== (bb = null === (Lb = or) || void 0 === Lb ? void 0 : Lb.shedDistanceInUse()) && void 0 !== bb ? bb : 1 / 0)
+         horizontal: Math.min(AP.horizontal, null !== (PP = null === (JP = FG) || void 0 === JP ? void 0 : JP.shedDistanceInUse()) && void 0 !== PP ? PP : 1 / 0)
```

#### 1012. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8998` → after: `L9004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9004) · [Before (L8998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8998)

```diff
-         samples: Zf ? Sm : null,
+         samples: El ? ww : null,
```

#### 1013. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9000` → after: `L9006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9006) · [Before (L9000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9000)

```diff
-         renderDistance: null !== (Lb = null === (Qb = yF()) || void 0 === Qb ? void 0 : Qb.horizontal) && void 0 !== Lb ? Lb : null
+         renderDistance: null !== (JP = null === (RP = Ug()) || void 0 === RP ? void 0 : RP.horizontal) && void 0 !== JP ? JP : null
```

#### 1014. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9005` → after: `L9011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9011) · [Before (L9005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9005)

```diff
-       sf = bb, (0, JY.L)()
+       al = PP, (0, YA.H)()
```

#### 1015. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9013-L9014` → after: `L9019-L9020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9019-L9020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9019-L9020) · [Before (L9013-L9014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9013-L9014)

```diff
-         renderDistance: null !== (Lb = null === Yb || void 0 === Yb ? void 0 : Yb.horizontal) && void 0 !== Lb ? Lb : null,
-         renderDistanceVertical: null !== (Qb = null === Yb || void 0 === Yb ? void 0 : Yb.vertical) && void 0 !== Qb ? Qb : null,
+         renderDistance: null !== (JP = null === AP || void 0 === AP ? void 0 : AP.horizontal) && void 0 !== JP ? JP : null,
+         renderDistanceVertical: null !== (RP = null === AP || void 0 === AP ? void 0 : AP.vertical) && void 0 !== RP ? RP : null,
```

#### 1016. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9017` → after: `L9023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9023) · [Before (L9017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9017)

```diff
-         renderBackend: (0, OH.E)(),
+         renderBackend: (0, ds.G)(),
```

#### 1017. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9019` → after: `L9025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9025) · [Before (L9019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9019)

```diff
-         ...(0, eY.c)(sf)
+         ...(0, iA.e)(al)
```

#### 1018. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9026` → after: `L9032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9032) · [Before (L9026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9026)

```diff
-       const Vb = null !== (bb = null === (Lb = rm) || void 0 === Lb ? void 0 : Lb.canvas) && void 0 !== bb ? bb : null;
+       const fP = null !== (PP = null === (JP = Iw) || void 0 === JP ? void 0 : JP.canvas) && void 0 !== PP ? PP : null;
```

#### 1019. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9029-L9031` → after: `L9035-L9037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9035-L9037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9035-L9037) · [Before (L9029-L9031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9029-L9031)

```diff
-         renderBackend: (0, OH.E)(),
-         canvasW: null !== (Qb = null === Vb || void 0 === Vb ? void 0 : Vb.width) && void 0 !== Qb ? Qb : null,
-         canvasH: null !== (Yb = null === Vb || void 0 === Vb ? void 0 : Vb.height) && void 0 !== Yb ? Yb : null,
+         renderBackend: (0, ds.G)(),
+         canvasW: null !== (RP = null === fP || void 0 === fP ? void 0 : fP.width) && void 0 !== RP ? RP : null,
+         canvasH: null !== (AP = null === fP || void 0 === fP ? void 0 : fP.height) && void 0 !== AP ? AP : null,
```

#### 1020. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9040` → after: `L9046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9046) · [Before (L9040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9040)

```diff
-       console.info(`${BS} wasm memory at the session's end`, bb.details());
+       console.info(`${KS} wasm memory at the session's end`, PP.details());
```

#### 1021. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9052` → after: `L9058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9058) · [Before (L9052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9052)

```diff
-         renderBackend: null !== (Lb = (0, OH.E)()) && void 0 !== Lb ? Lb : "none",
+         renderBackend: null !== (JP = (0, ds.G)()) && void 0 !== JP ? JP : "none",
```

#### 1022. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9054` → after: `L9060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9060) · [Before (L9054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9054)

```diff
-         deviceMemory: String(null !== Hb && void 0 !== Hb ? Hb : "unreported")
+         deviceMemory: String(null !== sP && void 0 !== sP ? sP : "unreported")
```

#### 1023. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9062` → after: `L9068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9068) · [Before (L9062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9062)

```diff
-         bb.crash(LY.B, Qb)
+         PP.crash(JA.E, RP)
```

#### 1024. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9067` → after: `L9073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9073) · [Before (L9067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9067)

```diff
-       return er ??= Qb.e(92).then((() => Qb(58247))).catch((bb => {
+       return XG ??= RP.e(93).then((() => RP(58657))).catch((PP => {
```

#### 1025. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9116` → after: `L9122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9122) · [Before (L9116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9116)

```diff
-         const Sb = await (0, UV.k)(bb, {
+         const SP = await (0, Vf.j)(PP, {
```

#### 1026. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9135` → after: `L9141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9141) · [Before (L9135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9135)

```diff
-         } = await Qb.e(139).then((() => Qb(45021)));
+         } = await RP.e(140).then((() => RP(45425)));
```

#### 1027. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9163` → after: `L9169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9169) · [Before (L9163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9163)

```diff
-       Aw || (Aw = !0, gL = (bb, Lb) => (0, kL.A)(iL.f.get().getCurrentLanguageCode(), bb, Lb), Dm("play", mL), (0, wb.p)(new Jw), rb.gameBridge.attach(db), Nw().catch((() => {})), (0, yb.q)((bb => {
+       vj || (vj = !0, aJ = (PP, JP) => (0, pJ.x)(xJ.g.get().getCurrentLanguageCode(), PP, JP), Vw("play", wJ), (0, jP.o)(new mj), GP.gameBridge.attach(uP), Tj().catch((() => {})), (0, QP.t)((PP => {
```

#### 1028. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9173-L9175` → after: `L9179-L9181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9179-L9181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9179-L9181) · [Before (L9173-L9175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9173-L9175)

```diff
-       booted: Hb.m.INITIALISE_NOA,
-       texturesIn: Hb.m.REGISTRATION,
-       modelsIn: Hb.m.SETUP_LIFEFORMS
+       booted: sP.p.INITIALISE_NOA,
+       texturesIn: sP.p.REGISTRATION,
+       modelsIn: sP.p.SETUP_LIFEFORMS
```

#### 1029. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9179` → after: `L9185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9185) · [Before (L9179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9179)

```diff
-       fb.i.YF("matchmakeAndPlayStepCompleted", {
+       lP.m.lg("matchmakeAndPlayStepCompleted", {
```

#### 1030. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9190-L9192` → after: `L9196-L9198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9196-L9198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9196-L9198) · [Before (L9190-L9192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9190-L9192)

```diff
-       } = (0, wb.e)();
-       if (bb.code === Yb.d.serverUpdating.code && !(0, wb.l)()) return (new Jw).leaveLive(), void lw(Lb, Qb);
-       hb.c.leftGame(Lb, bb.code), fb.i.YF("unwantedLeftGame", {
+       } = (0, jP.c)();
+       if (PP.code === AP.b.serverUpdating.code && !(0, jP.l)()) return (new mj).leaveLive(), void Dj(JP, RP);
+       kP.e.leftGame(JP, PP.code), lP.m.lg("unwantedLeftGame", {
```

#### 1031. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9207` → after: `L9213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9213) · [Before (L9207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9207)

```diff
-       } : "gameOrPluginKick" === bb.name ? (0, KL.e)(bb.reason) : `You have disconnected from the server.\n${bb.reason}`
+       } : "gameOrPluginKick" === PP.name ? (0, WJ.c)(PP.reason) : `You have disconnected from the server.\n${PP.reason}`
```

#### 1032. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9212` → after: `L9218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9218) · [Before (L9212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9212)

```diff
-       Yb = (0, mb.v)(bb, Lb), Promise.resolve().then((() => Qb(1889))).then((bb => {
+       AP = (0, wP.v)(PP, JP), Promise.resolve().then((() => RP(1857))).then((PP => {
```

#### 1033. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9218` → after: `L9224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9224) · [Before (L9218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9218)

```diff
-         console.warn("[bloxd-wasm-client] the page's router didn't navigate: loading the page instead", bb), (0, FL.e)(Yb)
+         console.warn("[bloxd-wasm-client] the page's router didn't navigate: loading the page instead", PP), (0, gJ.d)(AP)
```

#### 1034. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9223` → after: `L9229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9229) · [Before (L9223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9223)

```diff
-       return Fw ??= Promise.all([Qb.e(93), Qb.e(97), Qb.e(94), Qb.e(98), Qb.e(95), Qb.e(96), Qb.e(119), Qb.e(340), Qb.e(115), Qb.e(341), Qb.e(230), Qb.e(275), Qb.e(258), Qb.e(60)]).then((() => Qb(44977))).then((bb => {
+       return yj ??= Promise.all([RP.e(94), RP.e(98), RP.e(95), RP.e(99), RP.e(96), RP.e(97), RP.e(120), RP.e(342), RP.e(343), RP.e(116), RP.e(231), RP.e(276), RP.e(259), RP.e(60)]).then((() => RP(45383))).then((PP => {
```

#### 1035. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9230` → after: `L9236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9236) · [Before (L9230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9230)

```diff
-                 null === Lb || Lb.isStopped || tm ? console.warn(`${BS} the play sources threw as they attached, after the client stopped`, bb) : CF({
+                 null === JP || JP.isStopped || Bw ? console.warn(`${KS} the play sources threw as they attached, after the client stopped`, PP) : Bg({
```

#### 1036. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9249` → after: `L9255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9255) · [Before (L9249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9249)

```diff
-       const rb = (0, Fb.g)();
+       const GP = (0, gP.h)();
```

#### 1037. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9262` → after: `L9268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9268) · [Before (L9262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9262)

```diff
-           Sb = Lb.place.gameNameWithVariation, await (0, Tb.d)();
+           SP = JP.place.gameNameWithVariation, await (0, zP.c)();
```

#### 1038. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9266` → after: `L9272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9272) · [Before (L9266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9266)

```diff
-             freshMs: YL.b
+             freshMs: AJ.d
```

#### 1039. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9291-L9292` → after: `L9297-L9298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9297-L9298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9297-L9298) · [Before (L9291-L9292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9291-L9292)

```diff
-             (0, Fb.s)((() => {
-               bb.endJoinAd() && ((0, Gb.J)(), Ib.adEnded())
+             (0, gP.p)((() => {
+               PP.endJoinAd() && ((0, yP.v)(), oP.adEnded())
```

#### 1040. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9295` → after: `L9301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9301) · [Before (L9295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9295)

```diff
-           return Xw || (Xw = !0, (0, Ob.e)()), ww ? (kw(Hb.m.CONNECT_TO_GAME_SERVER), kw(Hb.m.SHADER_PACK), function() {
+           return pj || (pj = !0, (0, cP.e)()), zj ? (Hj(sP.p.CONNECT_TO_GAME_SERVER), Hj(sP.p.SHADER_PACK), function() {
```

#### 1041. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9303` → after: `L9309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9309) · [Before (L9303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9303)

```diff
-               return null !== (bb = null === (Lb = Ur) || void 0 === Lb ? void 0 : Lb.couldntRunInJoinedGame()) && void 0 !== bb ? bb : null
+               return null !== (PP = null === (JP = uG) || void 0 === JP ? void 0 : JP.couldntRunInJoinedGame()) && void 0 !== PP ? PP : null
```

#### 1042. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9306` → after: `L9312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9312) · [Before (L9306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9306)

```diff
-           }(), Vb.d.value(void 0)) : gw("The server ended the game as it joined");
+           }(), fP.e.value(void 0)) : Wj("The server ended the game as it joined");
```

#### 1043. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9310` → after: `L9316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9316) · [Before (L9310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9310)

```diff
-             if ((mb.error instanceof LL.n || mb.error instanceof LL.c) && mb.error.code === Yb.d.serverUpdating.code) {
+             if ((wP.error instanceof JJ.m || wP.error instanceof JJ.d) && wP.error.code === AP.b.serverUpdating.code) {
```

#### 1044. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9315` → after: `L9321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9321) · [Before (L9315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9315)

```diff
-               } = (0, wb.e)();
+               } = (0, jP.c)();
```

#### 1045. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9318` → after: `L9324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9324) · [Before (L9318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9318)

```diff
-             return mb.error instanceof AL.d ? Vb.d.errorWithCode(mb.error.messageKey, Hb.m.SHADER_PACK, {
+             return wP.error instanceof IJ.d ? fP.e.errorWithCode(wP.error.messageKey, sP.p.SHADER_PACK, {
```

#### 1046. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9320-L9321` → after: `L9326-L9327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9326-L9327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9326-L9327) · [Before (L9320-L9321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9320-L9321)

```diff
-             }) : Vb.d.errorWithCode(function(bb) {
-               if (bb instanceof LL.w || bb instanceof qb.f) return bb.message;
+             }) : fP.e.errorWithCode(function(PP) {
+               if (PP instanceof JJ.u || PP instanceof dP.e) return PP.message;
```

#### 1047. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9323-L9324` → after: `L9329-L9330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9329-L9330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9329-L9330) · [Before (L9323-L9324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9323-L9324)

```diff
-               return bL.b
-             }(mb.error), Hb.m.CONNECT_TO_GAME_SERVER, {
+               return PJ.e
+             }(wP.error), sP.p.CONNECT_TO_GAME_SERVER, {
```

#### 1048. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9328-L9330` → after: `L9334-L9336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9334-L9336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9334-L9336) · [Before (L9328-L9330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9328-L9330)

```diff
-               joinFailure: (0, QL.e)(mb.error),
-               rematch: (0, tb.e)(mb.error),
-               gameRefused: (0, Cb.e)(mb.error)
+               joinFailure: (0, RJ.g)(wP.error),
+               rematch: (0, qP.b)(wP.error),
+               gameRefused: (0, eP.b)(wP.error)
```

#### 1049. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9336` → after: `L9342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9342) · [Before (L9336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9336)

```diff
-         case "Hb":
+         case "NR":
```

#### 1050. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9342` → after: `L9348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9348) · [Before (L9342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9342)

```diff
-       return bb instanceof LL.n || bb instanceof LL.c && "attach" !== bb.stage
+       return PP instanceof JJ.m || PP instanceof JJ.d && "attach" !== PP.stage
```

#### 1051. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9346` → after: `L9352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9352) · [Before (L9346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9346)

```diff
-       return !(bb instanceof LL.w) && !xw(bb) && void 0 === (0, QL.b)(bb)
+       return !(PP instanceof JJ.u) && !aj(PP) && void 0 === (0, RJ.b)(PP)
```

#### 1052. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9350` → after: `L9356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9356) · [Before (L9350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9350)

```diff
-       return xw(bb) ? bb instanceof LL.c && (0, bL.f)(bb.code).requiresRefresh ? "medium" : "low" : zw(bb) || bb instanceof LL.w ? "medium" : "low"
+       return aj(PP) ? PP instanceof JJ.d && (0, PJ.f)(PP.code).requiresRefresh ? "medium" : "low" : Yj(PP) || PP instanceof JJ.u ? "medium" : "low"
```

#### 1053. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9354` → after: `L9360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9360) · [Before (L9354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9354)

```diff
-       return Vb.d.errorWithCode(bb, Hb.m.CONNECT_TO_GAME_SERVER, {
+       return fP.e.errorWithCode(PP, sP.p.CONNECT_TO_GAME_SERVER, {
```

#### 1054. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9356` → after: `L9362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9362) · [Before (L9356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9356)

```diff
-         Hb: !0
+         NR: !0
```

#### 1055. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9361` → after: `L9367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9367) · [Before (L9361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9361)

```diff
-         if ((0, ub.c)()) {
+         if ((0, KP.e)()) {
```

#### 1056. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9363-L9364` → after: `L9369-L9370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9369-L9370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9369-L9370) · [Before (L9363-L9364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9363-L9364)

```diff
-           if ((0, Sb.e)()) return;
-           (0, Xb.e)(!0 === (null === (Lb = (0, ub.g)()) || void 0 === Lb || null === (Qb = Lb.currentViewer) || void 0 === Qb ? void 0 : Qb.unsavedChanges), bb)
+           if ((0, SP.b)()) return;
+           (0, vP.e)(!0 === (null === (JP = (0, KP.k)()) || void 0 === JP || null === (RP = JP.currentViewer) || void 0 === RP ? void 0 : RP.unsavedChanges), PP)
```

#### 1057. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9371` → after: `L9377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9377) · [Before (L9371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9371)

```diff
-         ww = !1, (0, Bb.h)();
+         zj = !1, (0, FP.i)();
```

#### 1058. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9374` → after: `L9380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9380) · [Before (L9374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9374)

```diff
-           null === (Lb = (0, yb.n)()) || void 0 === Lb || Lb.clearWasmCameraScreen()
+           null === (JP = (0, QP.q)()) || void 0 === JP || JP.clearWasmCameraScreen()
```

#### 1059. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9380` → after: `L9386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9386) · [Before (L9380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9380)

```diff
-         } = (0, wb.e)();
+         } = (0, jP.c)();
```

#### 1060. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9384` → after: `L9390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9390) · [Before (L9384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9384)

```diff
-           (0, wb.s)({
+           (0, jP.r)({
```

#### 1061. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9386` → after: `L9392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9392) · [Before (L9386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9386)

```diff
-           }), fb.i.YF("leaveGame", {
+           }), lP.m.lg("leaveGame", {
```

#### 1062. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9388` → after: `L9394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9394) · [Before (L9388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9388)

```diff
-           }), (0, Ab.S)()
+           }), (0, IP.D)()
```

#### 1063. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9392` → after: `L9398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9398) · [Before (L9392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9392)

```diff
-         return (0, ub.c)()
+         return (0, KP.e)()
```

#### 1064. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9396` → after: `L9402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9402) · [Before (L9396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9396)

```diff
-   44927: (bb, Lb, Qb) => {
+   45303: (PP, JP, RP) => {
```

#### 1065. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9398-L9401` → after: `L9404-L9407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9404-L9407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9404-L9407) · [Before (L9398-L9401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9398-L9401)

```diff
-       e: () => Vb,
-       g: () => Yb,
-       k: () => rb,
-       o: () => Sb
+       d: () => fP,
+       f: () => AP,
+       h: () => GP,
+       j: () => SP
```

#### 1066. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9413` → after: `L9419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9419) · [Before (L9413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9413)

```diff
-       return `it sent no start within ${Math.round(bb)} ms`
+       return `it sent no start within ${Math.round(PP)} ms`
```

#### 1067. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9456` → after: `L9462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9462) · [Before (L9456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9456)

```diff
-   43542: (bb, Lb, Qb) => {
+   43935: (PP, JP, RP) => {
```

#### 1068. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9460-L9461` → after: `L9466-L9467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9466-L9467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9466-L9467) · [Before (L9460-L9461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9460-L9461)

```diff
-     var Yb = Qb(445),
-       Vb = Qb(760);
+     var AP = RP(457),
+       fP = RP(779);
```

#### 1069. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9466-L9467` → after: `L9472-L9473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9472-L9473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9472-L9473) · [Before (L9466-L9467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9466-L9467)

```diff
-       const Lb = (0, Yb.dc)(bb);
-       return "greenville" === Lb ? !(0, Yb.Zb)(bb) : "classic" !== Lb ? Hb.has(Lb) : !(0, Vb.l)(bb) && !Sb.has((0, Yb.Zb)(bb))
+       const JP = (0, AP.ec)(PP);
+       return "greenville" === JP ? !(0, AP.ac)(PP) : "classic" !== JP ? sP.has(JP) : !(0, fP.o)(PP) && !SP.has((0, AP.ac)(PP))
```

#### 1070. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9470` → after: `L9476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9476) · [Before (L9470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9470)

```diff
-   41314: (bb, Lb, Qb) => {
+   41645: (PP, JP, RP) => {
```

#### 1071. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9476` → after: `L9482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9482) · [Before (L9476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9476)

```diff
-       C: () => pb,
+       D: () => lP,
```

#### 1072. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9479-L9485` → after: `L9485-L9491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9485-L9491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9485-L9491) · [Before (L9479-L9485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9479-L9485)

```diff
-       H: () => lb,
-       L: () => ib,
-       e: () => ab,
-       i: () => Kb,
-       l: () => Jb,
-       o: () => Mb,
-       r: () => jb,
+       b: () => LP,
+       f: () => WP,
+       h: () => YP,
+       j: () => OP,
+       n: () => XP,
+       q: () => GP,
+       t: () => SP,
```

#### 1073. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9511` → after: `L9517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9517) · [Before (L9511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9511)

```diff
-       return `~${function(bb){return bb.length<2?bb:":"===bb[1]?bb[0]:bb[0]+bb[1]}(Lb)}~${bb}`
+       return `~${function(PP){return PP.length<2?PP:":"===PP[1]?PP[0]:PP[0]+PP[1]}(JP)}~${PP}`
```

#### 1074. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9580` → after: `L9586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9586) · [Before (L9580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9580)

```diff
-       if (Vb <= Lb) return `t ${bb}`;
+       if (fP <= JP) return `t ${PP}`;
```

#### 1075. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9632` → after: `L9638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9638) · [Before (L9632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9632)

```diff
-   44877: (bb, Lb, Qb) => {
+   45240: (PP, JP, RP) => {
```

#### 1076. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9634` → after: `L9640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9640) · [Before (L9634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9634)

```diff
-       d: () => Yb
+       c: () => AP
```

#### 1077. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9660` → after: `L9666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9666) · [Before (L9660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9660)

```diff
-   42402: (bb, Lb, Qb) => {
+   42766: (PP, JP, RP) => {
```

#### 1078. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9662` → after: `L9668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9668) · [Before (L9662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9662)

```diff
-       c: () => Hb
+       d: () => sP
```

#### 1079. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9664` → after: `L9670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9670) · [Before (L9664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9664)

```diff
-     var Yb = Qb(2975);
+     var AP = RP(3038);
```

#### 1080. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9671-L9672` → after: `L9677-L9678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9677-L9678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9677-L9678) · [Before (L9671-L9672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9671-L9672)

```diff
-         reserveUpFront: Lb => bb().EF(Lb),
-         reserveAhead: Lb => bb().fA(Lb),
+         reserveUpFront: JP => PP().sw(JP),
+         reserveAhead: JP => PP().ll(JP),
```

#### 1081. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9674` → after: `L9680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9680) · [Before (L9674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9674)

```diff
-           bb().OF(Lb)
+           PP().wg(JP)
```

#### 1082. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9676` → after: `L9682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9682) · [Before (L9676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9676)

```diff
-         lowWater: () => Vb[bb().xf()] ?? "none",
+         lowWater: () => fP[PP().EG()] ?? "none",
```

#### 1083. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9699-L9701` → after: `L9705-L9707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9705-L9707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9705-L9707) · [Before (L9699-L9701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9699-L9701)

```diff
-         }(bb().BF()),
-         takeBallast: () => bb().hF(),
-         takePressure: () => bb().tF()
+         }(PP().eg()),
+         takeBallast: () => PP().Kg(),
+         takePressure: () => PP().Bg()
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (35 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530)

#### 1. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L1-L2` → after: `L1-L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L1-L2) · [Before (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L1-L2)

```diff
- export const id = 85;
- export const ids = [85];
+ export const id = 86;
+ export const ids = [86];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L4-L5)

```diff
-   68055: (bb, Lb, Qb) => {
-     bb.exports = Qb.p + "static/media/bloxd_wasm_recorder_bg.5d95c4ce8692ae66ea08.wasm"
+   68266: (PP, JP, RP) => {
+     PP.exports = RP.p + "static/media/bloxd_wasm_recorder_bg.13626a3c03ea5f65de75.wasm"
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L7` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L7) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L7)

```diff
-   68051: (bb, Lb, Qb) => {
+   68258: (PP, JP, RP) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L19-L21` → after: `L19-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L19-L21) · [Before (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L19-L21)

```diff
-       YAb: () => Vb,
-       XFb: () => pb,
-       US: () => Hb,
+       NwP: () => fP,
+       lgP: () => mP,
+       ES: () => sP,
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L24-L26` → after: `L24-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L24-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L24-L26) · [Before (L24-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L24-L26)

```diff
-       Or: () => Sb,
-       Dfb: () => rb,
-       Rmb: () => fb
+       BG: () => SP,
+       ZlP: () => GP,
+       WwP: () => lP
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L35` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L35) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L35)

```diff
-         Pb.V9c9(bb, 0)
+         hP.ILgu(PP, 0)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L38` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L38) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L38)

```diff
-         return 0 !== Pb.FBJA(this.__wbg_ptr)
+         return 0 !== hP.eERa(this.__wbg_ptr)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L41-L59` → after: `L41-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L41-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L41-L59) · [Before (L41-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L41-L59)

```diff
-         return 0 !== Pb.BUCm(this.__wbg_ptr, bb, Lb)
-       }
-       dmb(bb) {
-         return Pb.DSCD(this.__wbg_ptr, bb) >>> 0
-       }
-       vmb() {
-         Pb.SesU(this.__wbg_ptr)
-       }
-       nmb() {
-         return Pb.qemx(this.__wbg_ptr) >>> 0
-       }
-       Zmb() {
-         return Pb.kHXU(this.__wbg_ptr)
-       }
-       LAb() {
-         return Pb.J1B7(this.__wbg_ptr) >>> 0
- ... (3 more removed lines; see GitHub link above)
+         return 0 !== hP.CFoy(this.__wbg_ptr, PP, JP)
+       }
+       mwP(PP) {
+         return hP.nSNx(this.__wbg_ptr, PP) >>> 0
+       }
+       iwP() {
+         hP.kIPl(this.__wbg_ptr)
+       }
+       YwP() {
+         return hP.ao23(this.__wbg_ptr) >>> 0
+       }
+       awP() {
+         return hP.PfbJ(this.__wbg_ptr)
+       }
+       XwP() {
+         return hP.sAsB(this.__wbg_ptr) >>> 0
+ ... (3 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L62` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L62) · [Before (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L62)

```diff
-         return Pb.LMP1(this.__wbg_ptr, bb) >>> 0
+         return hP.uonH(this.__wbg_ptr, PP) >>> 0
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L65` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L65) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L65)

```diff
-         const bb = Pb.ShWK();
+         const PP = hP.J3lT();
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L68-L75` → after: `L68-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L68-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L68-L75) · [Before (L68-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L68-L75)

```diff
-       bAb() {
-         return Pb.ctOz(this.__wbg_ptr) >>> 0
-       }
-       GFb() {
-         return Pb.I8FU(this.__wbg_ptr) >>> 0
-       }
-       Umb(bb, Lb, Qb) {
-         return 0 !== Pb.OEki(this.__wbg_ptr, bb, Lb, Qb)
+       OwP() {
+         return hP.ltPm(this.__wbg_ptr) >>> 0
+       }
+       wgP() {
+         return hP.pnaH(this.__wbg_ptr) >>> 0
+       }
+       TwP(PP, JP, RP) {
+         return 0 !== hP.Ulmz(this.__wbg_ptr, PP, JP, RP)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L78` → after: `L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L78) · [Before (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L78)

```diff
-         return Pb.UaBv(this.__wbg_ptr, bb) >>> 0
+         return hP.Vzcp(this.__wbg_ptr, PP) >>> 0
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L81` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L81) · [Before (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L81)

```diff
-         return Pb.eVaG(this.__wbg_ptr) >>> 0
+         return hP.q1ic(this.__wbg_ptr) >>> 0
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L107` → after: `L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L107) · [Before (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L107)

```diff
-         }(bb, Pb.UeMQ, Pb.aIoz),
+         }(PP, hP.Nh3p, hP.EeKC),
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L109` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L109) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L109)

```diff
-         Vb = Pb.VFYI(Qb, Yb, Lb);
+         fP = hP.aDLJ(RP, AP, JP);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L114-L122` → after: `L114-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L114-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L114-L122) · [Before (L114-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L114-L122)

```diff
-       Pb.Me5B()
-     }
- 
-     function rb() {
-       return Pb.oh9z() >>> 0
-     }
- 
-     function fb() {
-       return ib(Pb.DSY1())
+       hP.r1az()
+     }
+ 
+     function GP() {
+       return hP.oNzM() >>> 0
+     }
+ 
+     function lP() {
+       return xP(hP.hTnc())
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L128` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L128) · [Before (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L128)

```diff
-         gKAI: {
+         JlZQ: {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L130` → after: `L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L130) · [Before (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L130)

```diff
-           CvOW: function(bb, Lb) {
+           eqmP: function(PP, JP) {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L133` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L133) · [Before (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L133)

```diff
-           gJZM: function() {
+           kAUr: function() {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L136` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L136) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L136)

```diff
-           T2VO: function(bb, Lb) {
+           qru9: function(PP, JP) {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L139` → after: `L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L139) · [Before (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L139)

```diff
-           Bq1c: function(bb, Lb) {
+           OICb: function(PP, JP) {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L142` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L142) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L142)

```diff
-           Ak7f: function() {
+           sTea: function() {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L204` → after: `L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L204) · [Before (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L204)

```diff
-       return zb = bb, Pb = bb.exports, xb = Lb, Xb = null, Pb.pgRg(), Pb
+       return TP = PP, hP = PP.exports, DP = JP, vP = null, hP.FEcw(), hP
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L228` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L228) · [Before (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L228)

```diff
-           if (!bb.ok) throw new Error(`failed to fetch Wasm: ${bb.status} ${bb.statusText} fetching '${bb.url}'`);
+           if (!PP.ok) throw new Error(`failed to fetch Wasm: ${PP.status} ${PP.statusText} fetching '${PP.url}'`);
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L259-L260` → after: `L259-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L259-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L259-L260) · [Before (L259-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L259-L260)

```diff
-     var Mb = Qb(2979),
-       ob = Qb(8640);
+     var OP = RP(3042),
+       rP = RP(8724);
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L265` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L265) · [Before (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L265)

```diff
-         super((0, Mb.C)(bb, Lb), {
+         super((0, OP.D)(PP, JP), {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L279` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L279) · [Before (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L279)

```diff
-           return Qb = Lb ??= (0, Mb.F)(bb.url(), (0, ob.c)(bb.name, "optional")), await Qb
+           return RP = JP ??= (0, OP.F)(PP.url(), (0, rP.e)(PP.name, "optional")), await RP
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L281` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L281) · [Before (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L281)

```diff
-           throw Lb === Qb && (Lb = null), bb.error((0, Mb.J)(Yb), Yb)
+           throw JP === RP && (JP = null), PP.error((0, OP.H)(AP), AP)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L315` → after: `L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L315) · [Before (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L315)

```diff
-       url: () => new Qb.U(Qb(68055)),
+       url: () => new RP.U(RP(68266)),
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L348` → after: `L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L348) · [Before (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L348)

```diff
-   8640: (bb, Lb, Qb) => {
+   8724: (PP, JP, RP) => {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L350-L354` → after: `L350-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L350-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L350-L354) · [Before (L350-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L350-L354)

```diff
-       c: () => Sb
-     });
-     var Yb = Qb(2979),
-       Vb = Qb(6668),
-       Hb = Qb(6655);
+       e: () => SP
+     });
+     var AP = RP(3042),
+       fP = RP(6697),
+       sP = RP(6693);
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L357` → after: `L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L357) · [Before (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L357)

```diff
-       const Qb = Object.prototype.hasOwnProperty.call(Vb.c, bb) ? Vb.c[bb]() : void 0;
+       const RP = Object.prototype.hasOwnProperty.call(fP.d, PP) ? fP.d[PP]() : void 0;
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L361` → after: `L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L361) · [Before (L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L361)

```diff
-           (0, Hb.z)(bb, Lb)
+           (0, sP.B)(PP, JP)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L364` → after: `L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L364) · [Before (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L364)

```diff
-           (0, Hb.z)(bb, "reload")
+           (0, sP.B)(PP, "reload")
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L367` → after: `L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L367) · [Before (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L367)

```diff
-       throw new Yb.i(`${bb} has no release digest, so this build refuses it`)
+       throw new AP.h(`${PP} has no release digest, so this build refuses it`)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (39 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L1-L2` → after: `L1-L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L1-L2) · [Before (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L1-L2)

```diff
- export const id = 86;
- export const ids = [86];
+ export const id = 87;
+ export const ids = [87];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L4-L5)

```diff
-   68068: (bb, Lb, Qb) => {
-     bb.exports = Qb.p + "static/media/bloxd_wasm_replay_bg.c2c3f27cda9206170dd3.wasm"
+   68273: (PP, JP, RP) => {
+     PP.exports = RP.p + "static/media/bloxd_wasm_replay_bg.0cc30d15a4ad2cafe58b.wasm"
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L7` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L7) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L7)

```diff
-   8640: (bb, Lb, Qb) => {
+   8724: (PP, JP, RP) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L9-L13) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L9-L13)

```diff
-       c: () => Sb
-     });
-     var Yb = Qb(2979),
-       Vb = Qb(6668),
-       Hb = Qb(6655);
+       e: () => SP
+     });
+     var AP = RP(3042),
+       fP = RP(6697),
+       sP = RP(6693);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L16` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L16) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L16)

```diff
-       const Qb = Object.prototype.hasOwnProperty.call(Vb.c, bb) ? Vb.c[bb]() : void 0;
+       const RP = Object.prototype.hasOwnProperty.call(fP.d, PP) ? fP.d[PP]() : void 0;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L20` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L20) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L20)

```diff
-           (0, Hb.z)(bb, Lb)
+           (0, sP.B)(PP, JP)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L23` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L23) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L23)

```diff
-           (0, Hb.z)(bb, "reload")
+           (0, sP.B)(PP, "reload")
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L26) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L26)

```diff
-       throw new Yb.i(`${bb} has no release digest, so this build refuses it`)
+       throw new AP.h(`${PP} has no release digest, so this build refuses it`)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L29` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L29) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L29)

```diff
-   68059: (bb, Lb, Qb) => {
+   68270: (PP, JP, RP) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L39-L41` → after: `L39-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L39-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L39-L41) · [Before (L39-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L39-L41)

```diff
-       VAb: () => Vb,
-       XFb: () => Mb,
-       US: () => Hb,
+       cwP: () => fP,
+       lgP: () => OP,
+       ES: () => sP,
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L44-L46` → after: `L44-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L44-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L44-L46) · [Before (L44-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L44-L46)

```diff
-       Or: () => Sb,
-       Dfb: () => rb,
-       HAb: () => fb
+       BG: () => SP,
+       ZlP: () => GP,
+       FwP: () => lP
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L55-L58` → after: `L55-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L55-L58) · [Before (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L55-L58)

```diff
-         gb.W4E1(bb, 0)
-       }
-       rAb(bb, Lb, Qb, Yb, Vb, Hb) {
-         gb.nbJc(this.__wbg_ptr, bb, Lb, Qb, Yb, Vb, Hb)
+         aP.EQxa(PP, 0)
+       }
+       qwP(PP, JP, RP, AP, fP, sP) {
+         aP.eSd2(this.__wbg_ptr, PP, JP, RP, AP, fP, sP)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L61` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L61) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L61)

```diff
-         gb.GHA9(this.__wbg_ptr)
+         aP.dVQk(this.__wbg_ptr)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L64-L82` → after: `L64-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L64-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L64-L82) · [Before (L64-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L64-L82)

```diff
-         gb.OPxc(this.__wbg_ptr, bb, Lb)
-       }
-       AAb(bb, Lb) {
-         gb.ttSS(this.__wbg_ptr, bb, Lb)
-       }
-       XAb() {
-         return gb.Vt5p(this.__wbg_ptr) >>> 0
-       }
-       FAb() {
-         return gb.wO87(this.__wbg_ptr) >>> 0
-       }
-       GAb() {
-         return gb.hHUe(this.__wbg_ptr) >>> 0
-       }
-       TAb() {
-         return gb.Rioq(this.__wbg_ptr) >>> 0
- ... (3 more removed lines; see GitHub link above)
+         aP.RdpI(this.__wbg_ptr, PP, JP)
+       }
+       BwP(PP, JP) {
+         aP.QDz6(this.__wbg_ptr, PP, JP)
+       }
+       CwP() {
+         return aP.OYYH(this.__wbg_ptr) >>> 0
+       }
+       QwP() {
+         return aP.m30S(this.__wbg_ptr) >>> 0
+       }
+       MwP() {
+         return aP.FKhJ(this.__wbg_ptr) >>> 0
+       }
+       UwP() {
+         return aP.Vb3t(this.__wbg_ptr) >>> 0
+ ... (3 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L85` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L85) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L85)

```diff
-         const bb = gb.vg3e();
+         const PP = aP.FdRt();
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L89-L92` → after: `L89-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L89-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L89-L92) · [Before (L89-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L89-L92)

```diff
-         gb.yAin(this.__wbg_ptr)
-       }
-       bAb() {
-         return gb.dzmB(this.__wbg_ptr) >>> 0
+         aP.ocfk(this.__wbg_ptr)
+       }
+       OwP() {
+         return aP.nVM0(this.__wbg_ptr) >>> 0
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L95` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L95) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L95)

```diff
-         gb.GQyq(this.__wbg_ptr)
+         aP.vbwS(this.__wbg_ptr)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L98` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L98) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L98)

```diff
-         gb.xmDS(this.__wbg_ptr)
+         aP.aiN0(this.__wbg_ptr)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L101-L104` → after: `L101-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L101-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L101-L104) · [Before (L101-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L101-L104)

```diff
-         return gb.uIjA(this.__wbg_ptr) >>> 0
-       }
-       kAb() {
-         gb.vUrq(this.__wbg_ptr)
+         return aP.xyXo(this.__wbg_ptr) >>> 0
+       }
+       twP() {
+         aP.qk3P(this.__wbg_ptr)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L107-L112` → after: `L107-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L107-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L107-L112) · [Before (L107-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L107-L112)

```diff
-         gb.grBZ(this.__wbg_ptr, bb, Lb)
-       }
-       aAb(bb) {
-         gb.Iqng(this.__wbg_ptr, bb)
-       }
-       fAb(bb, Lb) {
+         aP.VvVw(this.__wbg_ptr, PP, JP)
+       }
+       VwP(PP) {
+         aP.qhnJ(this.__wbg_ptr, PP)
+       }
+       ewP(PP, JP) {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L119` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L119) · [Before (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L119)

```diff
-           }(Lb, gb.HVsa),
+           }(JP, aP.ehF7),
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L121-L127` → after: `L121-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L121-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L121-L127) · [Before (L121-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L121-L127)

```diff
-         gb.WY8U(this.__wbg_ptr, bb, Qb, Yb)
-       }
-       SAb(bb, Lb) {
-         gb.zFDF(this.__wbg_ptr, bb, Lb)
-       }
-       iAb(bb) {
-         gb.UAC0(this.__wbg_ptr, bb)
+         aP.Shdx(this.__wbg_ptr, PP, RP, AP)
+       }
+       kwP(PP, JP) {
+         aP.j0Xp(this.__wbg_ptr, PP, JP)
+       }
+       bwP(PP) {
+         aP.ttEo(this.__wbg_ptr, PP)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L130` → after: `L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L130) · [Before (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L130)

```diff
-         return gb.nkrw(this.__wbg_ptr, bb) >>> 0
+         return aP.IuE4(this.__wbg_ptr, PP) >>> 0
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L133` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L133) · [Before (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L133)

```diff
-         return gb.qneB(this.__wbg_ptr, bb, Lb) >>> 0
+         return aP.YEbe(this.__wbg_ptr, PP, JP) >>> 0
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L159` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L159) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L159)

```diff
-         }(bb, gb.HVsa, gb.swdj),
+         }(PP, aP.ehF7, aP.YDuJ),
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L161` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L161) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L161)

```diff
-         Vb = gb.q486(Qb, Yb, Lb);
+         fP = aP.R0PL(RP, AP, JP);
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L166-L174` → after: `L166-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L166-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L166-L174) · [Before (L166-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L166-L174)

```diff
-       gb.cA0s()
-     }
- 
-     function rb() {
-       return gb.Dt8p() >>> 0
-     }
- 
-     function fb() {
-       return ab(gb.ozJ9())
+       aP.riNG()
+     }
+ 
+     function GP() {
+       return aP.yCDC() >>> 0
+     }
+ 
+     function lP() {
+       return LP(aP.VNqE())
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L180` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L180) · [Before (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L180)

```diff
-         q5KO: {
+         PGUI: {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L182` → after: `L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L182) · [Before (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L182)

```diff
-           nXBw: function(bb, Lb) {
+           N5kh: function(PP, JP) {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L185` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L185) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L185)

```diff
-           Hpc9: function() {
+           P9DS: function() {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L188` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L188) · [Before (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L188)

```diff
-           EvMZ: function(bb, Lb) {
+           K2cl: function(PP, JP) {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L191` → after: `L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L191) · [Before (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L191)

```diff
-           SUXZ: function(bb, Lb) {
+           H9Kv: function(PP, JP) {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L194` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L194) · [Before (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L194)

```diff
-           g74l: function() {
+           HHPp: function() {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L257` → after: `L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L257) · [Before (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L257)

```diff
-       return Pb = bb, gb = bb.exports, zb = Lb, wb = null, Gb = null, gb.dM02(), gb
+       return hP = PP, aP = PP.exports, TP = JP, jP = null, yP = null, aP.ZzCo(), aP
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L281` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L281) · [Before (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L281)

```diff
-           if (!bb.ok) throw new Error(`failed to fetch Wasm: ${bb.status} ${bb.statusText} fetching '${bb.url}'`);
+           if (!PP.ok) throw new Error(`failed to fetch Wasm: ${PP.status} ${PP.statusText} fetching '${PP.url}'`);
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L312-L313` → after: `L312-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L312-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L312-L313) · [Before (L312-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L312-L313)

```diff
-     var ob = Qb(2979),
-       jb = Qb(8640);
+     var rP = RP(3042),
+       XP = RP(8724);
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L317` → after: `L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L317) · [Before (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L317)

```diff
-         super((0, ob.C)(bb, Lb), {
+         super((0, rP.D)(PP, JP), {
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L336` → after: `L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L336) · [Before (L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L336)

```diff
-           await Lb, Eb ??= (0, ob.F)(new Qb.U(Qb(68068)), (0, jb.c)("bloxd_wasm_replay", "optional"));
+           await JP, NP ??= (0, rP.F)(new RP.U(RP(68273)), (0, XP.e)("bloxd_wasm_replay", "optional"));
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L340` → after: `L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L340) · [Before (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L340)

```diff
-             throw Eb = null, new Ib((0, ob.J)(Hb), Hb)
+             throw NP = null, new oP((0, rP.H)(sP), sP)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (112 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2)

#### 1. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1-L2` → after: `L1-L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1-L2) · [Before (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1-L2)

```diff
- export const id = 87;
- export const ids = [81, 87, 122];
+ export const id = 88;
+ export const ids = [82, 88, 123];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L4)

```diff
-   36786: (bb, Lb, Qb) => {
+   37075: (PP, JP, RP) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L9-L10` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L9-L10) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L9-L10)

```diff
-       j: () => mb,
-       l: () => rb
+       l: () => wP,
+       o: () => GP
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L12-L13` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L12-L13) · [Before (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L12-L13)

```diff
-     var Yb = Qb(111),
-       Vb = Qb(2184);
+     var AP = RP(115),
+       fP = RP(2179);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L18` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L18) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L18)

```diff
-       return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${Hb}`
+       return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${sP}`
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L27` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L27) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L27)

```diff
-       return (0, Vb.b)(new Blob([bb], {
+       return (0, fP.e)(new Blob([PP], {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L32)

```diff
-   40500: (bb, Lb, Qb) => {
+   40852: (PP, JP, RP) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L37-L39` → after: `L37-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L37-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L37-L39) · [Before (L37-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L37-L39)

```diff
-     var Yb = Qb(745),
-       Vb = Qb(40),
-       Hb = Qb(11163);
+     var AP = RP(766),
+       fP = RP(36),
+       sP = RP(11319);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L52` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L52) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L52)

```diff
-         mb = await Promise.race([(async () => await Vb.f.setItem(rb, Qb) && Vb.f.setItem(Sb, Hb))(), (0, Yb.S)(Ab).then((() => !1))]);
+         wP = await Promise.race([(async () => await fP.g.setItem(GP, RP) && fP.g.setItem(SP, sP))(), (0, AP.P)(IP).then((() => !1))]);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L56` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L56) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L56)

```diff
-         SF: mb
+         jg: wP
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L58` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L58) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L58)

```diff
-       Vb.m.setItem(fb, Fb)
+       fP.j.setItem(lP, gP)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L62-L63` → after: `L62-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L62-L63) · [Before (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L62-L63)

```diff
-       const Lb = Vb.m.getItem(fb);
-       null !== Lb && Vb.m.removeItem(fb);
+       const JP = fP.j.getItem(lP);
+       null !== JP && fP.j.removeItem(lP);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L65` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L65) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L65)

```diff
-         Yb = await Vb.f.getItem(rb),
+         AP = await fP.g.getItem(GP),
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L69-L70` → after: `L69-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L69-L70) · [Before (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L69-L70)

```diff
-       if (null !== Yb && (Fb || ("number" !== typeof Yb || Qb - Yb > mb)) && (wb = Ab && Fb && Lb.SF ? await Vb.f.getItem(Sb) : null, await Promise.all([Vb.f.removeItem(rb), Vb.f.removeItem(Sb)])), !Ab) return null;
-       if ((null === (bb = wb) || void 0 === bb ? void 0 : bb.at) !== Lb.at) throw new Error(Hb.e.replayNotKept.text);
+       if (null !== AP && (gP || ("number" !== typeof AP || RP - AP > wP)) && (jP = IP && gP && JP.jg ? await fP.g.getItem(SP) : null, await Promise.all([fP.g.removeItem(GP), fP.g.removeItem(SP)])), !IP) return null;
+       if ((null === (PP = jP) || void 0 === PP ? void 0 : PP.at) !== JP.at) throw new Error(sP.d.replayNotKept.text);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L77` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L77) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L77)

```diff
-   40485: (bb, Lb, Qb) => {
+   40834: (PP, JP, RP) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L80-L81` → after: `L80-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L80-L81) · [Before (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L80-L81)

```diff
-       g: () => Hb,
-       h: () => Vb
+       h: () => sP,
+       j: () => fP
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L93` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L93) · [Before (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L93)

```diff
-   11163: (bb, Lb, Qb) => {
+   11319: (PP, JP, RP) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L95` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L95) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L95)

```diff
-       e: () => Sb,
+       d: () => SP,
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L97-L98` → after: `L97-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L97-L98) · [Before (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L97-L98)

```diff
-       h: () => Ab,
-       j: () => fb
+       k: () => IP,
+       l: () => lP
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L100` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L100) · [Before (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L100)

```diff
-     var Yb = Qb(30);
+     var AP = RP(23);
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L219` → after: `L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L219) · [Before (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L219)

```diff
-       Yb.i.YF("hideBottomMessage", bb.text)
+       AP.m.lg("hideBottomMessage", PP.text)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L224-L225` → after: `L224-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L224-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L224-L225) · [Before (L224-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L224-L225)

```diff
-       const Qb = null !== (Lb = bb.timeoutMs) && void 0 !== Lb ? Lb : "Error" === bb.type ? Vb : Hb;
-       Yb.i.YF("showBottomMessage", {
+       const RP = null !== (JP = PP.timeoutMs) && void 0 !== JP ? JP : "Error" === PP.type ? fP : sP;
+       AP.m.lg("showBottomMessage", {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L232` → after: `L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L232) · [Before (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L232)

```diff
-   40508: (bb, Lb, Qb) => {
+   40862: (PP, JP, RP) => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L234-L235` → after: `L234-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L234-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L234-L235) · [Before (L234-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L234-L235)

```diff
-       c: () => Yb,
-       d: () => Vb
+       e: () => AP,
+       g: () => fP
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L288` → after: `L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L288) · [Before (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L288)

```diff
-   40516: (bb, Lb, Qb) => {
+   40867: (PP, JP, RP) => {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L290-L292` → after: `L290-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L290-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L290-L292) · [Before (L290-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L290-L292)

```diff
-       c: () => mb,
-       f: () => Fb,
-       g: () => Ab
+       b: () => wP,
+       e: () => gP,
+       i: () => IP
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L294-L296` → after: `L294-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L294-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L294-L296) · [Before (L294-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L294-L296)

```diff
-     var Yb = Qb(23),
-       Vb = Qb(30),
-       Hb = Qb(40508);
+     var AP = RP(16),
+       fP = RP(23),
+       sP = RP(40862);
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L303` → after: `L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L303) · [Before (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L303)

```diff
-         of Hb.d) bb[Lb] = !0;
+         of sP.g) PP[JP] = !0;
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L309` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L309) · [Before (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L309)

```diff
-       Vb.i.YF("replayViewer|uiVisibilityChanged")
+       fP.m.lg("replayViewer|uiVisibilityChanged")
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L320` → after: `L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L320) · [Before (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L320)

```diff
-       }, "nametag" === bb && Yb.c.set({
+       }, "nametag" === PP && AP.e.set({
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L326` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L326) · [Before (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L326)

```diff
-       rb = Sb(), Yb.c.set({
+       GP = SP(), AP.e.set({
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L331` → after: `L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L331) · [Before (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L331)

```diff
-   42935: (bb, Lb, Qb) => {
+   43321: (PP, JP, RP) => {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L335-L338` → after: `L335-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L335-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L335-L338) · [Before (L335-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L335-L338)

```diff
-     var Yb = Qb(2184),
-       Vb = Qb(1694),
-       Hb = Qb(73),
-       Sb = Qb(1385),
+     var AP = RP(2179),
+       fP = RP(1658),
+       sP = RP(71),
+       SP = RP(1337),
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L340-L341` → after: `L340-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L340-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L340-L341) · [Before (L340-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L340-L341)

```diff
-       fb = Qb(1811),
-       mb = Qb(111);
+       lP = RP(1784),
+       wP = RP(115);
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L346` → after: `L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L346) · [Before (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L346)

```diff
-       return "webm" === bb ? Ab : Fb
+       return "webm" === PP ? IP : gP
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L358` → after: `L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L358) · [Before (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L358)

```diff
-     var Tb = Qb(1569);
+     var zP = RP(1536);
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L427` → after: `L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L427) · [Before (L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L427)

```diff
-             children: `Your device does not support exporting. Try recording with an external software like ${bb}.`
+             children: `Your device does not support exporting. Try recording with an external software like ${PP}.`
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L430` → after: `L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L430) · [Before (L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L430)

```diff
-             children: (0, Tb.jsx)(fb.S, {
+             children: (0, zP.jsx)(lP.J, {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L502` → after: `L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L502) · [Before (L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L502)

```diff
-           children: [(0, Tb.jsx)(fb.m, {
+           children: [(0, zP.jsx)(lP.j, {
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L512` → after: `L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L512) · [Before (L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L512)

```diff
-           }), (0, Tb.jsx)(fb.S, {
+           }), (0, zP.jsx)(lP.J, {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L522-L526` → after: `L522-L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L522-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L522-L526) · [Before (L522-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L522-L526)

```diff
-     var Nb = Qb(36786),
-       sb = Qb(11163),
-       xb = Qb(6887),
-       zb = Qb(40508),
-       Pb = Qb(40516);
+     var ZP = RP(37075),
+       nP = RP(11319),
+       DP = RP(6921),
+       TP = RP(40862),
+       hP = RP(40867);
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L531` → after: `L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L531) · [Before (L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L531)

```diff
-         const bb = (0, Pb.c)();
+         const PP = (0, hP.b)();
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L536` → after: `L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L536) · [Before (L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L536)

```diff
-           of zb.d)
+           of TP.g)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L565` → after: `L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L565) · [Before (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L565)

```diff
-     var Kb = Qb(42765);
+     var WP = RP(43148);
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L569` → after: `L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L569) · [Before (L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L569)

```diff
-       bb.holdInput(!1), (0, Kb.i)(!1)
+       PP.holdInput(!1), (0, WP.e)(!1)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L573` → after: `L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L573) · [Before (L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L573)

```diff
-       if ((0, Kb.e)() || pb) return;
+       if ((0, WP.b)() || mP) return;
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L578` → after: `L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L578) · [Before (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L578)

```diff
-         subtitle: sb.e.appCantSave.text,
+         subtitle: nP.d.appCantSave.text,
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L620` → after: `L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L620) · [Before (L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L620)

```diff
-       const Ab = null !== (Lb = null === (Qb = Hb.startFailure) || void 0 === Qb ? void 0 : Qb.call(Hb)) && void 0 !== Lb ? Lb : null;
+       const IP = null !== (JP = null === (RP = sP.startFailure) || void 0 === RP ? void 0 : RP.call(sP)) && void 0 !== JP ? JP : null;
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L626` → after: `L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L626) · [Before (L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L626)

```diff
-           return !(0, Kb.e)() && ((0, Kb.i)(!0), bb.holdInput(!0), !0)
+           return !(0, WP.b)() && ((0, WP.e)(!0), PP.holdInput(!0), !0)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L630` → after: `L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L630) · [Before (L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L630)

```diff
-         Fb = await eb(Sb.includeUi, (() => Hb.canvas()), Hb.Uk)
+         gP = await iP(SP.includeUi, (() => sP.canvas()), sP.Ep)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L643` → after: `L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L643) · [Before (L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L643)

```diff
-         Gb = Hb.playbackSpeed(), Hb.closeViewer(), Hb.setPlaybackSpeed(1), Hb.pause(), Hb.seekToTick(null !== rb && void 0 !== rb ? rb : 0);
+         yP = sP.playbackSpeed(), sP.closeViewer(), sP.setPlaybackSpeed(1), sP.pause(), sP.seekToTick(null !== GP && void 0 !== GP ? GP : 0);
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L651` → after: `L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L651) · [Before (L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L651)

```diff
-           return null !== Qb && void 0 !== Qb ? Qb : null
+           return null !== RP && void 0 !== RP ? RP : null
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L658` → after: `L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L658) · [Before (L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L658)

```diff
-           if (!Lb) throw new Error(`No MediaRecorder mime type available for ${bb}`);
+           if (!JP) throw new Error(`No MediaRecorder mime type available for ${PP}`);
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L701` → after: `L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L701) · [Before (L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L701)

```diff
-         const Ab = null !== (Pb = null === (ob = Hb.playbackFailure) || void 0 === ob ? void 0 : ob.call(Hb)) && void 0 !== Pb ? Pb : null;
+         const IP = null !== (hP = null === (rP = sP.playbackFailure) || void 0 === rP ? void 0 : rP.call(sP)) && void 0 !== hP ? hP : null;
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L704` → after: `L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L704) · [Before (L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L704)

```diff
-           subtitle: `${Ab} Nothing was saved.`
+           subtitle: `${IP} Nothing was saved.`
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L709` → after: `L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L709) · [Before (L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L709)

```diff
-         Tb.size > 0 ? (0, Yb.b)(Tb, function(bb, Lb) {
+         zP.size > 0 ? (0, AP.e)(zP, function(PP, JP) {
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L713-L714` → after: `L713-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L713-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L713-L714) · [Before (L713-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L713-L714)

```diff
-           if (bb) return `${bb.replace(/\.bloxdreplay$/i,"")}.${Qb}`;
-           return `bloxd-replay-${Date.now()}.${Qb}`
+           if (PP) return `${PP.replace(/\.bloxdreplay$/i,"")}.${RP}`;
+           return `bloxd-replay-${Date.now()}.${RP}`
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L747` → after: `L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L747) · [Before (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L747)

```diff
-   6887: (bb, Lb, Qb) => {
+   6921: (PP, JP, RP) => {
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L758-L760` → after: `L758-L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L758-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L758-L760) · [Before (L758-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L758-L760)

```diff
-     var Yb, Vb = Qb(6896),
-       Hb = Qb(5503),
-       Sb = Qb(6276);
+     var AP, fP = RP(6930),
+       sP = RP(5610),
+       SP = RP(6333);
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L766` → after: `L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L766) · [Before (L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L766)

```diff
-       if (rb.ctx || !rb.usingWebAudio || "undefined" === typeof AudioContext || !(0, Sb.g)()) return;
+       if (GP.ctx || !GP.usingWebAudio || "undefined" === typeof AudioContext || !(0, SP.k)()) return;
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L778` → after: `L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L778) · [Before (L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L778)

```diff
-       Vb.gain.setValueAtTime(rb._muted ? 0 : null !== (bb = rb._volume) && void 0 !== bb ? bb : 1, Yb.currentTime), Vb.connect(Yb.destination), rb.ctx = Yb, rb.masterGain = Vb, null === (Lb = rb._setup) || void 0 === Lb || Lb.call(rb)
+       fP.gain.setValueAtTime(GP._muted ? 0 : null !== (PP = GP._volume) && void 0 !== PP ? PP : 1, AP.currentTime), fP.connect(AP.destination), GP.ctx = AP, GP.masterGain = fP, null === (JP = GP._setup) || void 0 === JP || JP.call(GP)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L822` → after: `L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L822) · [Before (L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L822)

```diff
-     }, (0, Sb.g)() && (rb._unlockAudio = () => {
+     }, (0, SP.k)() && (GP._unlockAudio = () => {
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L855` → after: `L855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L855) · [Before (L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L855)

```diff
-       for (const Hb of Sb.b) document.addEventListener(Hb, mb, {
+       for (const sP of SP.c) document.addEventListener(sP, wP, {
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L922` → after: `L922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L922) · [Before (L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L922)

```diff
-   54638: (bb, Lb, Qb) => {
+   55233: (PP, JP, RP) => {
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L924` → after: `L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L924) · [Before (L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L924)

```diff
-       c: () => Yb,
+       b: () => AP,
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L934` → after: `L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L934) · [Before (L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L934)

```diff
-   68010: (bb, Lb, Qb) => {
+   68213: (PP, JP, RP) => {
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L939-L944` → after: `L939-L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L939-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L939-L944) · [Before (L939-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L939-L944)

```diff
-     var Yb = Qb(11163),
-       Vb = Qb(40500),
-       Hb = Qb(40485),
-       Sb = Qb(40516),
-       rb = Qb(6814),
-       fb = Qb(54638);
+     var AP = RP(11319),
+       fP = RP(40852),
+       sP = RP(40834),
+       SP = RP(40867),
+       GP = RP(6846),
+       lP = RP(55233);
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L946` → after: `L946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L946) · [Before (L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L946)

```diff
-       Ab = new Set(["FG"]);
+       IP = new Set(["xy"]);
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L950` → after: `L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L950) · [Before (L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L950)

```diff
-         this.deps = bb, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this … [truncated]
+         this.deps = PP, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this … [truncated]
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L959` → after: `L959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L959) · [Before (L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L959)

```diff
-         return null !== this.lastView && this.lastView.state !== rb.rd.None
+         return null !== this.lastView && this.lastView.state !== GP.id.None
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L964` → after: `L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L964) · [Before (L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L964)

```diff
-       get zA() {
+       get held() {
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L971` → after: `L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L971) · [Before (L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L971)

```diff
-         return this.cropping ? Yb.e.cropBusy.text : null
+         return this.cropping ? AP.d.cropBusy.text : null
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L982` → after: `L982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L982) · [Before (L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L982)

```diff
-           if (!mb.setPlayback(!0)) throw new Error(Yb.e.cantOpen.text);
+           if (!wP.setPlayback(!0)) throw new Error(AP.d.cantOpen.text);
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L993` → after: `L993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L993) · [Before (L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L993)

```diff
-         if (Ab !== this.epoch && "reloading" !== Fb) throw new Error(Yb.e.coreStopped.text);
+         if (IP !== this.epoch && "reloading" !== gP) throw new Error(AP.d.coreStopped.text);
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1001-L1006` → after: `L1001-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1001-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1001-L1006) · [Before (L1001-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1001-L1006)

```diff
-               case rb.ld.ModuleTrap:
-                 return Yb.e.coreStopped;
-               case rb.ld.ModuleLoad:
-                 return Yb.e.viewerLoadFailed;
-               case rb.ld.TooLarge:
-                 return Yb.e.cantOpen
+               case GP.ad.ModuleTrap:
+                 return AP.d.coreStopped;
+               case GP.ad.ModuleLoad:
+                 return AP.d.viewerLoadFailed;
+               case GP.ad.TooLarge:
+                 return AP.d.cantOpen
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1012` → after: `L1012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1012) · [Before (L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1012)

```diff
-         return this.rejectSave(new Error(Yb.e.saveClosed.text)), this.fileName = null !== (Qb = null !== (Hb = Lb.fileName) && void 0 !== Hb ? Hb : null === (Sb = Lb.fileHandle) || void 0 === Sb ? void 0 : Sb.name) && void 0 !== Qb ? Qb : null, this.fileHandle = null !== (fb = Lb … [truncated]
+         return this.rejectSave(new Error(AP.d.saveClosed.text)), this.fileName = null !== (RP = null !== (sP = JP.fileName) && void 0 !== sP ? sP : null === (SP = JP.fileHandle) || void 0 === SP ? void 0 : SP.name) && void 0 !== RP ? RP : null, this.fileHandle = null !== (lP = JP … [truncated]
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1020` → after: `L1020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1020) · [Before (L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1020)

```diff
-         this.holds.has("FG") || this.deps.client.play()
+         this.holds.has("xy") || this.deps.client.play()
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1026` → after: `L1026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1026) · [Before (L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1026)

```diff
-         this.isOpen && this.pause(), this.hold("FG")
+         this.isOpen && this.pause(), this.hold("xy")
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1031` → after: `L1031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1031) · [Before (L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1031)

```diff
-         null !== Qb && (Lb || bb < Qb.pF) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(bb, Lb)
+         null !== RP && (JP || PP < RP.cg) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(PP, JP)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1041` → after: `L1041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1041) · [Before (L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1041)

```diff
-         null !== bb && bb.state !== rb.rd.None && this.setCameraMode(fb.c[(fb.c.indexOf(bb.cameraMode) + 1) % fb.c.length])
+         null !== PP && PP.state !== GP.id.None && this.setCameraMode(lP.b[(lP.b.indexOf(PP.cameraMode) + 1) % lP.b.length])
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1059` → after: `L1059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1059) · [Before (L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1059)

```diff
-         return !(Lb <= bb) && (null !== this.pendingSave ? (this.deps.notify(Yb.e.saveBusy), !1) : !!this.deps.client.crop(bb, Lb) && (this.cropAsked = !0, this.hold("crop"), !0))
+         return !(JP <= PP) && (null !== this.pendingSave ? (this.deps.notify(AP.d.saveBusy), !1) : !!this.deps.client.crop(PP, JP) && (this.cropAsked = !0, this.hold("crop"), !0))
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1062` → after: `L1062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1062) · [Before (L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1062)

```diff
-         return null !== this.pendingSave ? Promise.reject(new Error(Yb.e.saveBusy.text)) : new Promise(((bb, Lb) => {
+         return null !== this.pendingSave ? Promise.reject(new Error(AP.d.saveBusy.text)) : new Promise(((PP, JP) => {
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1070` → after: `L1070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1070) · [Before (L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1070)

```diff
-             this.pendingSave === Qb && this.rejectSave(bb instanceof Error ? bb : new Error(String(bb)))
+             this.pendingSave === RP && this.rejectSave(PP instanceof Error ? PP : new Error(String(PP)))
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1088` → after: `L1088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1088) · [Before (L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1088)

```diff
-         this.fileHandle = bb, this.fileName = null !== (Qb = null !== (Yb = null === bb || void 0 === bb ? void 0 : bb.name) && void 0 !== Yb ? Yb : Lb) && void 0 !== Qb ? Qb : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this … [truncated]
+         this.fileHandle = PP, this.fileName = null !== (RP = null !== (AP = null === PP || void 0 === PP ? void 0 : PP.name) && void 0 !== AP ? AP : JP) && void 0 !== RP ? RP : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this … [truncated]
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1091` → after: `L1091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1091) · [Before (L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1091)

```diff
-         this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(Yb.e.coreStopped.text)), this.rejectSave(new Error(Yb.e.saveClosed.text)), this.lastView = null, this.deps.onChange()
+         this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(AP.d.coreStopped.text)), this.rejectSave(new Error(AP.d.saveClosed.text)), this.lastView = null, this.deps.onChange()
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1097-L1098` → after: `L1097-L1098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1097-L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1097-L1098) · [Before (L1097-L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1097-L1098)

```diff
-         this.lastView = Yb, this.opening && null !== Yb && Yb.state !== rb.rd.None && Yb.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, Sb.f)()), this.cropAsked ? (this.cropAsked = !1, null !== Yb && Yb.state === rb.rd.Cropping ? this.crop … [truncated]
-         const Hb = 0 === this.settleFrames && 0 === (null !== (bb = null === (Lb = (Qb = this.deps).meshPending) || void 0 === Lb ? void 0 : Lb.call(Qb)) && void 0 !== bb ? bb : 0);
+         this.lastView = AP, this.opening && null !== AP && AP.state !== GP.id.None && AP.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, SP.e)()), this.cropAsked ? (this.cropAsked = !1, null !== AP && AP.state === GP.id.Cropping ? this.crop … [truncated]
+         const sP = 0 === this.settleFrames && 0 === (null !== (PP = null === (JP = (RP = this.deps).meshPending) || void 0 === JP ? void 0 : JP.call(RP)) && void 0 !== PP ? PP : 0);
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1105` → after: `L1105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1105) · [Before (L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1105)

```diff
-         (0, Sb.f)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
+         (0, SP.e)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1109` → after: `L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1109) · [Before (L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1109)

```diff
-           case rb.ld.TooLarge:
+           case GP.ad.TooLarge:
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1111-L1112` → after: `L1111-L1112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1111-L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1111-L1112) · [Before (L1111-L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1111-L1112)

```diff
-           case rb.ld.Open:
-           case rb.ld.NothingStaged: {
+           case GP.ad.Open:
+           case GP.ad.NothingStaged: {
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1114` → after: `L1114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1114) · [Before (L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1114)

```diff
-             const Lb = (0, Hb.g)(bb.version) ? Yb.e.replayTooOld : Yb.e.cantOpen;
+             const JP = (0, sP.h)(PP.version) ? AP.d.replayTooOld : AP.d.cantOpen;
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1118-L1119` → after: `L1118-L1119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1118-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1118-L1119) · [Before (L1118-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1118-L1119)

```diff
-           case rb.ld.Crop:
-             if (bb.code === rb.hd.Busy) {
+           case GP.ad.Crop:
+             if (PP.code === GP.Zc.Busy) {
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1127` → after: `L1127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1127) · [Before (L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1127)

```diff
-             this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(Yb.e.cropFailed);
+             this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(AP.d.cropFailed);
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1129-L1132` → after: `L1129-L1132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1129-L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1129-L1132) · [Before (L1129-L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1129-L1132)

```diff
-           case rb.ld.ModuleTrap:
-           case rb.ld.ModuleLoad:
-           case rb.ld.Port:
-             this.moduleEnded(bb.reason === rb.ld.ModuleTrap ? Yb.e.coreStopped : Yb.e.cantOpen);
+           case GP.ad.ModuleTrap:
+           case GP.ad.ModuleLoad:
+           case GP.ad.Port:
+             this.moduleEnded(PP.reason === GP.ad.ModuleTrap ? AP.d.coreStopped : AP.d.cantOpen);
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1134` → after: `L1134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1134) · [Before (L1134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1134)

```diff
-           case rb.ld.NotLive:
+           case GP.ad.NotLive:
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1138` → after: `L1138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1138) · [Before (L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1138)

```diff
-             console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${bb.reason})`), this.seekAsked = !1, this.release("seek")
+             console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${PP.reason})`), this.seekAsked = !1, this.release("seek")
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1150` → after: `L1150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1150) · [Before (L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1150)

```diff
-         this.rejectSave(new Error(bb ? Yb.e.saveBusy.text : "The replay couldn't be saved"))
+         this.rejectSave(new Error(PP ? AP.d.saveBusy.text : "The replay couldn't be saved"))
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1156` → after: `L1156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1156) · [Before (L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1156)

```diff
-         null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(Yb.e.cropBusy.text)) : this.deps.notify(Yb.e.cropBusy)
+         null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(AP.d.cropBusy.text)) : this.deps.notify(AP.d.cropBusy)
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1181` → after: `L1181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1181) · [Before (L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1181)

```diff
-   68004: (bb, Lb, Qb) => {
+   68211: (PP, JP, RP) => {
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1187-L1190` → after: `L1187-L1190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1187-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1187-L1190) · [Before (L1187-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1187-L1190)

```diff
-     var Yb = Qb(42935),
-       Vb = Qb(68010),
-       Hb = Qb(6814),
-       Sb = Qb(3798);
+     var AP = RP(43321),
+       fP = RP(68213),
+       sP = RP(6846),
+       SP = RP(3838);
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1197` → after: `L1197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1197) · [Before (L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1197)

```diff
-       return (null === (Lb = bb.view) || void 0 === Lb ? void 0 : Lb.state) === Hb.rd.Cropping || bb.zA.includes("crop")
+       return (null === (JP = PP.view) || void 0 === JP ? void 0 : JP.state) === sP.id.Cropping || PP.held.includes("crop")
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1204` → after: `L1204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1204) · [Before (L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1204)

```diff
-           Gb = null !== (Lb = null === Xb || void 0 === Xb ? void 0 : Xb.view) && void 0 !== Lb ? Lb : null,
+           yP = null !== (JP = null === vP || void 0 === vP ? void 0 : vP.view) && void 0 !== JP ? JP : null,
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1206-L1207` → after: `L1206-L1207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1206-L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1206-L1207) · [Before (L1206-L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1206-L1207)

```diff
-         if (!Xb || !Gb || Gb.state === Hb.rd.None || 0 === Gb.totalTicks || !Tb || Ab(Xb)) return null;
-         const kb = null !== (Qb = bb.now) && void 0 !== Qb ? Qb : () => performance.now(),
+         if (!vP || !yP || yP.state === sP.id.None || 0 === yP.totalTicks || !zP || IP(vP)) return null;
+         const pP = null !== (RP = PP.now) && void 0 !== RP ? RP : () => performance.now(),
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1211` → after: `L1211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1211) · [Before (L1211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1211)

```diff
-             return Lb === Xb && Lb.id === ib && Lb.isOpen ? Lb : null
+             return JP === vP && JP.id === xP && JP.isOpen ? JP : null
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1213` → after: `L1213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1213) · [Before (L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1213)

```diff
-           lb = Math.min(null !== (Yb = null === (Vb = Gb.mark) || void 0 === Vb ? void 0 : Vb.outTick) && void 0 !== Yb ? Yb : 1 / 0, Gb.totalTicks - 1);
+           HP = Math.min(null !== (AP = null === (fP = yP.mark) || void 0 === fP ? void 0 : fP.outTick) && void 0 !== AP ? AP : 1 / 0, yP.totalTicks - 1);
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1218` → after: `L1218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1218) · [Before (L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1218)

```diff
-           return (null === (bb = ab()) || void 0 === bb || null === (Lb = bb.view) || void 0 === Lb ? void 0 : Lb.state) === Hb.rd.Playing
+           return (null === (PP = LP()) || void 0 === PP || null === (JP = PP.view) || void 0 === JP ? void 0 : JP.state) === sP.id.Playing
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1221-L1222` → after: `L1221-L1222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1221-L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1221-L1222) · [Before (L1221-L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1221-L1222)

```diff
-           Uk: Hb.Gd,
-           playbackMarkInTick: null !== (Fb = null === (wb = Gb.mark) || void 0 === wb ? void 0 : wb.inTick) && void 0 !== Fb ? Fb : null,
+           Ep: sP.wd,
+           playbackMarkInTick: null !== (gP = null === (jP = yP.mark) || void 0 === jP ? void 0 : jP.inTick) && void 0 !== gP ? gP : null,
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1229` → after: `L1229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1229) · [Before (L1229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1229)

```diff
-             return null !== (bb = null === (Lb = ab()) || void 0 === Lb ? void 0 : Lb.fileName) && void 0 !== bb ? bb : null
+             return null !== (PP = null === (JP = LP()) || void 0 === JP ? void 0 : JP.fileName) && void 0 !== PP ? PP : null
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1233` → after: `L1233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1233) · [Before (L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1233)

```diff
-             return null !== (bb = null === (Lb = ab()) || void 0 === Lb || null === (Qb = Lb.view) || void 0 === Qb ? void 0 : Qb.speed) && void 0 !== bb ? bb : 1
+             return null !== (PP = null === (JP = LP()) || void 0 === JP || null === (RP = JP.view) || void 0 === RP ? void 0 : RP.speed) && void 0 !== PP ? PP : 1
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1254` → after: `L1254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1254) · [Before (L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1254)

```diff
-               null === Qb ? (clearInterval(Lb), bb()) : Qb.zA.includes("seek") || (clearInterval(Lb), setTimeout(bb, mb))
+               null === RP ? (clearInterval(JP), PP()) : RP.held.includes("seek") || (clearInterval(JP), setTimeout(PP, wP))
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1259` → after: `L1259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1259) · [Before (L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1259)

```diff
-             return null !== Nb && null !== ab() && (!!xb() || !sb && (null !== (bb = null === (Lb = ab()) || void 0 === Lb || null === (Qb = Lb.view) || void 0 === Qb ? void 0 : Qb.pF) && void 0 !== bb ? bb : 0) < lb && kb() - Nb < rb)
+             return null !== ZP && null !== LP() && (!!DP() || !nP && (null !== (PP = null === (JP = LP()) || void 0 === JP || null === (RP = JP.view) || void 0 === RP ? void 0 : RP.cg) && void 0 !== PP ? PP : 0) < HP && pP() - ZP < GP)
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1273` → after: `L1273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1273) · [Before (L1273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1273)

```diff
-             return null === Qb ? "The replay closed before the video finished." : (null !== (bb = null === (Lb = Qb.view) || void 0 === Lb ? void 0 : Lb.pF) && void 0 !== bb ? bb : 0) >= lb ? null : sb ? "The replay stopped before the video finished." : "The replay didn't start p … [truncated]
+             return null === RP ? "The replay closed before the video finished." : (null !== (PP = null === (JP = RP.view) || void 0 === JP ? void 0 : JP.cg) && void 0 !== PP ? PP : 0) >= HP ? null : nP ? "The replay stopped before the video finished." : "The replay didn't start p … [truncated]
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1282` → after: `L1282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1282) · [Before (L1282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1282)

```diff
-           holdInput: Sb.h
+           holdInput: SP.f
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-550027724ffa650fcb817f19835ea0c48ad4e3e477339ce7fa31af944927f997)

#### 1. `bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js` (Changed code · before: `L83` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-550027724ffa650fcb817f19835ea0c48ad4e3e477339ce7fa31af944927f997R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-550027724ffa650fcb817f19835ea0c48ad4e3e477339ce7fa31af944927f997) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js#L83) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js#L83)

```diff
-         const Gb = fb ? 1 << fb : Vb,
+         const yP = lP ? 1 << lP : fP,
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js` (Changed code · before: `L91` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-550027724ffa650fcb817f19835ea0c48ad4e3e477339ce7fa31af944927f997R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-550027724ffa650fcb817f19835ea0c48ad4e3e477339ce7fa31af944927f997) · [After (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js#L91) · [Before (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js#L91)

```diff
-         const ib = new Qb((1 == Lb ? Tb || kb : Lb ? 0 : kb) + 12);
+         const xP = new RP((1 == JP ? zP || pP : JP ? 0 : pP) + 12);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js` (Changed code · before: `L97` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-550027724ffa650fcb817f19835ea0c48ad4e3e477339ce7fa31af944927f997R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-550027724ffa650fcb817f19835ea0c48ad4e3e477339ce7fa31af944927f997) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js#L97) · [Before (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js#L97)

```diff
-           w: Lb && 1 != Lb ? Lb : ib.subarray(12),
+           w: JP && 1 != JP ? JP : xP.subarray(12),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js` (Changed code · before: `L297` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-550027724ffa650fcb817f19835ea0c48ad4e3e477339ce7fa31af944927f997R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-550027724ffa650fcb817f19835ea0c48ad4e3e477339ce7fa31af944927f997) · [After (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js#L297) · [Before (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js#L297)

```diff
-             (Jb ? zb : xb)(bb.subarray(Hb, Hb += gb), eb.subarray(Kb), Vb)
+             (YP ? TP : DP)(PP.subarray(sP, sP += aP), iP.subarray(WP), fP)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js` (Changed code · before: `L362` → after: `L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-550027724ffa650fcb817f19835ea0c48ad4e3e477339ce7fa31af944927f997R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-550027724ffa650fcb817f19835ea0c48ad4e3e477339ce7fa31af944927f997) · [After (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js#L362) · [Before (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js#L362)

```diff
-             Vb ? Lb.y += Jb : eb = Sb(eb, 0, Jb)
+             fP ? JP.y += YP : iP = SP(iP, 0, YP)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js` (Changed code · before: `L378` → after: `L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-550027724ffa650fcb817f19835ea0c48ad4e3e477339ce7fa31af944927f997R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-550027724ffa650fcb817f19835ea0c48ad4e3e477339ce7fa31af944927f997) · [After (L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js#L378) · [Before (L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js#L378)

```diff
-     zA = 0;
+     held = 0;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js` (Changed code · before: `L386` → after: `L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-550027724ffa650fcb817f19835ea0c48ad4e3e477339ce7fa31af944927f997R386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-550027724ffa650fcb817f19835ea0c48ad4e3e477339ce7fa31af944927f997) · [After (L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js#L386) · [Before (L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js#L386)

```diff
-       if (this.parts.push(bb), this.zA += bb.length, this.zA < this.needed) return;
+       if (this.parts.push(PP), this.held += PP.length, this.held < this.needed) return;
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js` (Changed code · before: `L395` → after: `L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-550027724ffa650fcb817f19835ea0c48ad4e3e477339ce7fa31af944927f997R395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-550027724ffa650fcb817f19835ea0c48ad4e3e477339ce7fa31af944927f997) · [After (L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js#L395) · [Before (L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js#L395)

```diff
-       })(this.parts, this.zA);
+       })(this.parts, this.held);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js` (Changed code · before: `L424` → after: `L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-550027724ffa650fcb817f19835ea0c48ad4e3e477339ce7fa31af944927f997R424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-550027724ffa650fcb817f19835ea0c48ad4e3e477339ce7fa31af944927f997) · [After (L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js#L424) · [Before (L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js#L424)

```diff
-       this.parts = Vb.length ? [Vb] : [], this.zA = Vb.length, Yb.b = 0
+       this.parts = fP.length ? [fP] : [], this.held = fP.length, AP.b = 0
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js` (Changed code · before: `L440` → after: `L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-550027724ffa650fcb817f19835ea0c48ad4e3e477339ce7fa31af944927f997R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-550027724ffa650fcb817f19835ea0c48ad4e3e477339ce7fa31af944927f997) · [After (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js#L440) · [Before (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js#L440)

```diff
-         this.stop(Qb instanceof RangeError ? `out of memory decoding ${this.href}: ${bb(Qb)}` : `${this.href} did not decode: ${bb(Qb)}`)
+         this.stop(RP instanceof RangeError ? `out of memory decoding ${this.href}: ${PP(RP)}` : `${this.href} did not decode: ${PP(RP)}`)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js` (Changed code · before: `L444` → after: `L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-550027724ffa650fcb817f19835ea0c48ad4e3e477339ce7fa31af944927f997R444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-550027724ffa650fcb817f19835ea0c48ad4e3e477339ce7fa31af944927f997) · [After (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js#L444) · [Before (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js#L444)

```diff
-       if (null === this.wF) {
+       if (null === this.Lg) {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js` (Changed code · before: `L446` → after: `L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-550027724ffa650fcb817f19835ea0c48ad4e3e477339ce7fa31af944927f997R446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-550027724ffa650fcb817f19835ea0c48ad4e3e477339ce7fa31af944927f997) · [After (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js#L446) · [Before (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js#L446)

```diff
-         return this.href = Lb, void(this.wF = new gb(Qb))
+         return this.href = JP, void(this.Lg = new aP(RP))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js` (Changed code · before: `L449` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-550027724ffa650fcb817f19835ea0c48ad4e3e477339ce7fa31af944927f997R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-550027724ffa650fcb817f19835ea0c48ad4e3e477339ce7fa31af944927f997) · [After (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js#L449) · [Before (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js#L449)

```diff
-       const Lb = this.wF;
+       const JP = this.Lg;
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (36 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L1-L2` → after: `L1-L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L1-L2) · [Before (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L1-L2)

```diff
- export const id = 89;
- export const ids = [89];
+ export const id = 90;
+ export const ids = [90];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L4)

```diff
-   39867: (bb, Lb, Qb) => {
+   40115: (PP, JP, RP) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L13-L29` → after: `L13-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L13-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L13-L29) · [Before (L13-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L13-L29)

```diff
-     var Yb = Qb(430),
-       Vb = Qb(23),
-       Hb = Qb(4839),
-       Sb = Qb(4884),
-       rb = Qb(1050),
-       fb = Qb(111),
-       mb = Qb(116),
-       Ab = Qb(4844),
-       Fb = Qb(40),
-       wb = Qb(789),
-       Xb = Qb(1005),
-       Gb = Qb(1014),
-       Tb = Qb(1037),
-       kb = Qb(4419),
-       ib = Qb(445),
-       ab = Qb(1024),
- ... (1 more removed lines; see GitHub link above)
+     var AP = RP(445),
+       fP = RP(16),
+       sP = RP(4977),
+       SP = RP(5014),
+       GP = RP(1054),
+       lP = RP(115),
+       wP = RP(127),
+       IP = RP(4983),
+       gP = RP(36),
+       jP = RP(814),
+       vP = RP(1020),
+       yP = RP(1029),
+       zP = RP(1045),
+       pP = RP(4492),
+       xP = RP(457),
+       LP = RP(1035),
+ ... (1 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L34` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L34) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L34)

```diff
-       return `"${(bb.length>Lb?`${bb.slice(0,Lb)}...`:bb).replace(/[^ -~]|["\\]/g,"?")}"`
+       return `"${(PP.length>JP?`${PP.slice(0,JP)}...`:PP).replace(/[^ -~]|["\\]/g,"?")}"`
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L44` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L44) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L44)

```diff
-       return [`loss holds ${zb(bb.lossHolds)}`, `stops packs ${zb(bb.lossStopsPack)}`, `any loss ${zb(bb.anyLoss)}`, `old intel ${zb(bb.oldIntelDriver)}`, `few wasm memories ${zb(bb.fewWasmMemories)}`, `default off for packs ${zb(bb.defaultOffForPacks)}`, `default off reason ${nu … [truncated]
+       return [`loss holds ${TP(PP.lossHolds)}`, `stops packs ${TP(PP.lossStopsPack)}`, `any loss ${TP(PP.anyLoss)}`, `old intel ${TP(PP.oldIntelDriver)}`, `few wasm memories ${TP(PP.fewWasmMemories)}`, `default off for packs ${TP(PP.defaultOffForPacks)}`, `default off reason ${nu … [truncated]
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L55` → after: `L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L55) · [Before (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L55)

```diff
-       return `renderer requested ${Lb}, runs ${Qb}, from ${Yb}${null===Vb?"":`, fell back: ${xb(Vb,80)}`}`
+       return `renderer requested ${JP}, runs ${RP}, from ${AP}${null===fP?"":`, fell back: ${DP(fP,80)}`}`
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L59` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L59) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L59)

```diff
-       return bb ? `stopping packs: iOS, ${null!==Lb&&void 0!==Lb?Lb:1} losses in a row within a day` : "stopping packs"
+       return PP ? `stopping packs: iOS, ${null!==JP&&void 0!==JP?JP:1} losses in a row within a day` : "stopping packs"
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L64-L68` → after: `L64-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L64-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L64-L68) · [Before (L64-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L64-L68)

```diff
-       return `pick (wasm): backend ${null!==(Lb=bb.backend)&&void 0!==Lb?Lb:"none"}, webgpu fallback ${null!==(Qb=bb.reason)&&void 0!==Qb?Qb:"none"}, from ${null!==(Yb=bb.source)&&void 0!==Yb?Yb:"none"}, storage pull breaks ${zb(bb.storagePullBreaks)}; packs run ${zb("webgpu"===b … [truncated]
-     }
- 
-     function Kb(bb, Lb, Qb) {
-       return `pack ${null===bb?"(name not read)":xb(bb,Nb)} ${Lb}${null===Qb?"":`, ${Qb} variants`}`
+       return `pick (wasm): backend ${null!==(JP=PP.backend)&&void 0!==JP?JP:"none"}, webgpu fallback ${null!==(RP=PP.reason)&&void 0!==RP?RP:"none"}, from ${null!==(AP=PP.source)&&void 0!==AP?AP:"none"}, storage pull breaks ${TP(PP.storagePullBreaks)}; packs run ${TP("webgpu"===P … [truncated]
+     }
+ 
+     function WP(PP, JP, RP) {
+       return `pack ${null===PP?"(name not read)":DP(PP,ZP)} ${JP}${null===RP?"":`, ${RP} variants`}`
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L91` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L91) · [Before (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L91)

```diff
-       (0, kb.j)("webgpuloss", bb)
+       (0, pP.e)("webgpuloss", PP)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L96-L97` → after: `L96-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L96-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L96-L97) · [Before (L96-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L96-L97)

```diff
-         lossHolds: (0, Gb.H)(),
-         lossStopsPack: (0, Gb.O)(),
+         lossHolds: (0, yP.z)(),
+         lossStopsPack: (0, yP.E)(),
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L99-L106` → after: `L99-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L99-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L99-L106) · [Before (L99-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L99-L106)

```diff
-         oldIntelDriver: !0 === Fb.j.getItem(wb.S),
-         fewWasmMemories: (0, Xb.f)(),
-         defaultOffForPacks: Vb.c.isWebGpuDefaultOff(),
-         defaultOffReason: Vb.c.webGpuDefaultOffReason(),
-         settingStored: Fb.j.getItem(Yb.qc),
-         setting: Vb.c.get("clientEscMenuOptions").useWebGpu,
-         urlRenderer: mb.currentUrl.getSearchParam(Ab.e),
-         storedRenderer: Fb.j.getItem(Ab.f)
+         oldIntelDriver: !0 === gP.h.getItem(jP.ab),
+         fewWasmMemories: (0, vP.e)(),
+         defaultOffForPacks: fP.e.isWebGpuDefaultOff(),
+         defaultOffReason: fP.e.webGpuDefaultOffReason(),
+         settingStored: gP.h.getItem(AP.sc),
+         setting: fP.e.get("clientEscMenuOptions").useWebGpu,
+         urlRenderer: wP.currentUrl.getSearchParam(IP.d),
+         storedRenderer: gP.h.getItem(IP.h)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L114` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L114) · [Before (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L114)

```diff
-         if ("object" !== typeof bb) return `unreadable (${typeof bb})`;
+         if ("object" !== typeof PP) return `unreadable (${typeof PP})`;
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L117` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L117) · [Before (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L117)

```diff
-           Sb = ["browser " + (Lb ? "this one" : "another"), null === Hb ? "no time" : `set ${((Qb-Hb)/ib.j).toFixed(1)} h ago`, `losses ${"number"===typeof Vb.losses?Vb.losses:"unset (1)"}${null!==Hb&&Qb-Hb<ib.f?", the last within a day":""}`, `first page ${"hidden"===Vb.firstPag … [truncated]
+           SP = ["browser " + (JP ? "this one" : "another"), null === sP ? "no time" : `set ${((RP-sP)/xP.k).toFixed(1)} h ago`, `losses ${"number"===typeof fP.losses?fP.losses:"unset (1)"}${null!==sP&&RP-sP<xP.g?", the last within a day":""}`, `first page ${"hidden"===fP.firstPag … [truncated]
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L119-L120` → after: `L119-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L119-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L119-L120) · [Before (L119-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L119-L120)

```diff
-           const bb = "string" === typeof Vb.reason ? xb(Vb.reason, ab.e) : "no reason";
-           Sb.push(`cause ${bb} ${!0===Vb.causeSent?"reported":"unreported"}`)
+           const PP = "string" === typeof fP.reason ? DP(fP.reason, LP.c) : "no reason";
+           SP.push(`cause ${PP} ${!0===fP.causeSent?"reported":"unreported"}`)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L125` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L125) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L125)

```diff
-           return "object" === typeof bb && null !== bb && bb.browser === (0, Gb.k)()
+           return "object" === typeof PP && null !== PP && PP.browser === (0, yP.i)()
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L142-L143` → after: `L142-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L142-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L142-L143) · [Before (L142-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L142-L143)

```diff
-       } = (0, Gb.t)(), Yb = JSON.stringify(bb) === JSON.stringify(Lb) ? "SF" : `now ${Bb(Lb)}`;
-       Eb(`load (${rb.I?"wasm":"js"}, os ${(0,fb.getOperatingSystem)()}): stored loss ${Bb(bb)}; ${Yb}; cause kept apart ${function(bb,Lb){if(null===bb||void 0===bb)return"none";const{reason:Qb,at:Yb}="object"===typeof bb?bb:{},Vb="number"===typeof Yb?`
+       } = (0, yP.t)(), AP = JSON.stringify(PP) === JSON.stringify(JP) ? "jg" : `now ${FP(JP)}`;
+       NP(`load (${GP.B?"wasm":"js"}, os ${(0,lP.getOperatingSystem)()}): stored loss ${FP(PP)}; ${AP}; cause kept apart ${function(PP,JP){if(null===PP||void 0===PP)return"none";const{reason:RP,at:AP}="object"===typeof PP?PP:{},fP="number"===typeof AP?`
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L145` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L145) · [Before (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L145)

```diff
-           ((Lb - Yb) / ib.j).toFixed(1)
+           ((JP - AP) / xP.k).toFixed(1)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L149` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L149) · [Before (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L149)

```diff
-           "string" === typeof Qb ? xb(Qb, ab.e) : "no reason"
+           "string" === typeof RP ? DP(RP, LP.c) : "no reason"
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L153` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L153) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L153)

```diff
-         `}((0,Tb.g)(),Date.now())}; unreported ${function(bb,Lb){if(null===bb||void 0===bb||"object"!==typeof bb)return"none";const Qb=bb;return Lb.map((bb=>`${bb} ${"number"===typeof Qb[bb]?Qb[bb]:0}`)).join(", ")}(Qb,Gb.h)}; webgpu_loss_page ${Gb.K}`), Eb(`load: ${Pb(Ob())}; pa … [truncated]
+         `}((0,zP.i)(),Date.now())}; unreported ${function(PP,JP){if(null===PP||void 0===PP||"object"!==typeof PP)return"none";const RP=PP;return JP.map((PP=>`${PP} ${"number"===typeof RP[PP]?RP[PP]:0}`)).join(", ")}(RP,yP.e)}; webgpu_loss_page ${yP.B}`), NP(`load: ${hP(cP())}; pa … [truncated]
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L158-L160` → after: `L158-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L158-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L158-L160) · [Before (L158-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L158-L160)

```diff
-         const Yb = bb.setting ? "the setting is on" : (0, lb.b)(bb.packActive, bb.defaultOffForPacks) ? "the pack forces it" : bb.packActive ? "the pack can't force it: default off for packs" : "no active pack, setting off";
-         return `engine (js): useWebGpu ${zb(bb.useWebGpu)} (${Yb}); ${gb(Lb)}; webgpu fallback ${null!==Qb&&void 0!==Qb?Qb:"unset"}`
-       }(bb, (0, Hb.f)(), (0, fb.getWebGpuFallbackReason)()))
+         const AP = PP.setting ? "the setting is on" : (0, HP.d)(PP.packActive, PP.defaultOffForPacks) ? "the pack forces it" : PP.packActive ? "the pack can't force it: default off for packs" : "no active pack, setting off";
+         return `engine (js): useWebGpu ${TP(PP.useWebGpu)} (${AP}); ${aP(JP)}; webgpu fallback ${null!==RP&&void 0!==RP?RP:"unset"}`
+       }(PP, (0, sP.l)(), (0, lP.getWebGpuFallbackReason)()))
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L177` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L177) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L177)

```diff
-           }] = await Promise.all([Promise.resolve().then((() => Qb(4848))), Qb.e(121).then((() => Qb(54649))), Qb.e(166).then((() => Qb(56716)))]), fb = await Vb.load();
+           }] = await Promise.all([Promise.resolve().then((() => RP(4989))), RP.e(122).then((() => RP(55246))), RP.e(167).then((() => RP(57159)))]), lP = await fP.load();
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L179` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L179) · [Before (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L179)

```diff
-           const mb = null !== (Lb = Hb()) && void 0 !== Lb ? Lb : Sb(bb),
+           const wP = null !== (JP = sP()) && void 0 !== JP ? JP : SP(PP),
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L183` → after: `L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L183) · [Before (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L183)

```diff
-             text: `${"active"===fb.status?Kb(fb.pack.name,"active",Ab.length):Kb(null,`blocked (${fb.messageKey})`,null!==(Yb=null===Ab||void 0===Ab?void 0:Ab.length)&&void 0!==Yb?Yb:null)}; game policy ${mb}, runs in it ${Fb?"yes":"no"}`,
+             text: `${"active"===lP.status?WP(lP.pack.name,"active",IP.length):WP(null,`blocked (${lP.messageKey})`,null!==(AP=null===IP||void 0===IP?void 0:IP.length)&&void 0!==AP?AP:null)}; game policy ${wP}, runs in it ${gP?"yes":"no"}`,
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L187` → after: `L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L187) · [Before (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L187)

```diff
-       if (null === Sb) return void(Mb.noPack() && Eb(`join ${Hb}: no shader pack on this page (further joins without one not logged)`));
+       if (null === SP) return void(OP.noPack() && NP(`join ${sP}: no shader pack on this page (further joins without one not logged)`));
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L190` → after: `L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L190) · [Before (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L190)

```diff
-       if ("cap" === rb) return void Eb(`join ${Hb}: further joins not logged`);
+       if ("cap" === GP) return void NP(`join ${sP}: further joins not logged`);
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L194-L196` → after: `L194-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L194-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L194-L196) · [Before (L194-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L194-L196)

```diff
-               return void 0 === bb.couldntRun ? "joined" : `joined without the pack: ${bb.couldntRun}`;
-             case "Hb":
-               return "Hb";
+               return void 0 === PP.couldntRun ? "joined" : `joined without the pack: ${PP.couldntRun}`;
+             case "NR":
+               return "NR";
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L198` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L198) · [Before (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L198)

```diff
-               return `failed: ${bb.messageKey}`
+               return `failed: ${PP.messageKey}`
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L201-L202` → after: `L201-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L201-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L201-L202) · [Before (L201-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L201-L202)

```diff
-         mb = ("ok" === Lb.status ? Lb.couldntRun : "failed" === Lb.status ? Lb.messageKey : void 0) === pb ? `; cause: ${Vb()}` : "";
-       "outcome" !== rb ? (Eb(`join ${Hb}: ${Sb.text}`), Sb.runs && (Eb(`join ${Hb}: needs WebGPU; ${Yb()}`), Eb(`join ${Hb}: ${Pb(Ob())}`)), Eb(`join ${Hb}: ${fb}${mb}`)) : Eb(`join ${Hb}: ${fb}${mb}`)
+         wP = ("ok" === JP.status ? JP.couldntRun : "failed" === JP.status ? JP.messageKey : void 0) === mP ? `; cause: ${fP()}` : "";
+       "outcome" !== GP ? (NP(`join ${sP}: ${SP.text}`), SP.runs && (NP(`join ${sP}: needs WebGPU; ${AP()}`), NP(`join ${sP}: ${hP(cP())}`)), NP(`join ${sP}: ${lP}${wP}`)) : NP(`join ${sP}: ${lP}${wP}`)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L208` → after: `L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L208) · [Before (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L208)

```diff
-       return ub(bb, Qb, (() => `Lite runtime ${null===Lb?"no":"yes, running "+(Vb?"yes":"no")}; ${gb((0,Hb.f)())}`), (() => function(bb, Lb, Qb, Yb) {
+       return KP(PP, RP, (() => `Lite runtime ${null===JP?"no":"yes, running "+(fP?"yes":"no")}; ${aP((0,sP.l)())}`), (() => function(PP, JP, RP, AP) {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L211` → after: `L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L211) · [Before (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L211)

```diff
-         if ((0, lb.b)(bb.packActive, bb.defaultOffForPacks)) return "the pack forced WebGPU, yet nothing asked for a renderer: unexpected";
+         if ((0, HP.d)(PP.packActive, PP.defaultOffForPacks)) return "the pack forced WebGPU, yet nothing asked for a renderer: unexpected";
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L213` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L213) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L213)

```diff
-         return `a loss ${Jb(Qb,Yb)}`
+         return `a loss ${YP(RP,AP)}`
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L223` → after: `L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L223) · [Before (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L223)

```diff
-         couldntRun: null !== Qb && void 0 !== Qb ? Qb : void 0
+         couldntRun: null !== RP && void 0 !== RP ? RP : void 0
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L226` → after: `L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L226) · [Before (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L226)

```diff
-         return null === bb ? "pick not seen" : "off_after_loss" === bb.reason ? `off after a loss, ${"pack"===bb.source?Jb(Qb,Yb):`from ${null!==(rb=bb.source)&&void 0!==rb?rb:"none"}`}` : "not_requested" === bb.reason ? `not requested, from ${null!==(Sb=bb.source)&&void 0!==Sb?S … [truncated]
+         return null === PP ? "pick not seen" : "off_after_loss" === PP.reason ? `off after a loss, ${"pack"===PP.source?YP(RP,AP):`from ${null!==(GP=PP.source)&&void 0!==GP?GP:"none"}`}` : "not_requested" === PP.reason ? `not requested, from ${null!==(SP=PP.source)&&void 0!==SP?S … [truncated]
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L236-L237` → after: `L236-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L236-L237) · [Before (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L236-L237)

```diff
-         return `loss (${bb}): ${Lb}${null===Qb?"":` ${xb(Qb,sb)}`}; ${Yb}`
-       }(bb, Lb, Qb, `stored ${Bb((0,Gb.t)().now)}; holds ${Vb.lossHolds?"yes":"no"}, stops packs ${Vb.lossStopsPack?"yes":"no"}`))
+         return `loss (${PP}): ${JP}${null===RP?"":` ${DP(RP,nP)}`}; ${AP}`
+       }(PP, JP, RP, `stored ${FP((0,yP.t)().now)}; holds ${fP.lossHolds?"yes":"no"}, stops packs ${fP.lossStopsPack?"yes":"no"}`))
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L240` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L240) · [Before (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L240)

```diff
-   36706: (bb, Lb, Qb) => {
+   37001: (PP, JP, RP) => {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L245` → after: `L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L245) · [Before (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L245)

```diff
-       b: () => Yb
+       d: () => AP
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (1058 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed)

#### 1. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1)

```diff
- /*! For license information please see c6caxy.worldgenWorker.8185a071.chunk.js.LICENSE.txt */
+ /*! For license information please see i61msn.worldgenWorker.2399bc4f.chunk.js.LICENSE.txt */
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L4)

```diff
-       2053: bb => {
+       2023: PP => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L82)

```diff
-             return Lb === 1 / 0 ? Lb : void 0 !== Lb ? Math.max(0, Math.ceil(Lb - Qb())) : 0
+             return JP === 1 / 0 ? JP : void 0 !== JP ? Math.max(0, Math.ceil(JP - RP())) : 0
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L151` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L151) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L151)

```diff
-       4949: bb => {
+       5087: PP => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L157` → after: `L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L157) · [Before (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L157)

```diff
-       4957: bb => {
+       5089: PP => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L167` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L167) · [Before (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L167)

```diff
-       43921: bb => {
+       44310: PP => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L171` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L171) · [Before (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L171)

```diff
-             for (var Sb = Vb[Hb] = new Array(Lb), rb = Hb < Yb / 2 ? Hb : Hb + 1, fb = 1; fb <= Lb; fb++) {
+             for (var SP = fP[sP] = new Array(JP), GP = sP < AP / 2 ? sP : sP + 1, lP = 1; lP <= JP; lP++) {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L178-L180` → after: `L178-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L178-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L178-L180) · [Before (L178-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L178-L180)

```diff
-       4942: (bb, Lb, Qb) => {
-         var Yb = Qb(4949),
-           Vb = Qb(4957),
+       5084: (PP, JP, RP) => {
+         var AP = RP(5087),
+           fP = RP(5089),
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L325-L328` → after: `L325-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L325-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L325-L328) · [Before (L325-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L325-L328)

```diff
-       43898: (bb, Lb, Qb) => {
-         var Yb = Qb(43901).integer,
-           Vb = Qb(43908),
-           Hb = Qb(43914);
+       44289: (PP, JP, RP) => {
+         var AP = RP(44297).integer,
+           fP = RP(44305),
+           sP = RP(44308);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L392-L395` → after: `L392-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L392-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L392-L395) · [Before (L392-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L392-L395)

```diff
-       43928: (bb, Lb, Qb) => {
-         var Yb = Qb(43901).array,
-           Vb = Qb(43908),
-           Hb = Qb(43914);
+       44319: (PP, JP, RP) => {
+         var AP = RP(44297).array,
+           fP = RP(44305),
+           sP = RP(44308);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L478-L479` → after: `L478-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L478-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L478-L479) · [Before (L478-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L478-L479)

```diff
-       43914: (bb, Lb, Qb) => {
-         var Yb = Qb(43921);
+       44308: (PP, JP, RP) => {
+         var AP = RP(44310);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L498-L500` → after: `L498-L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L498-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L498-L500) · [Before (L498-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L498-L500)

```diff
-       43889: (bb, Lb, Qb) => {
-         var Yb = Qb(43898),
-           Vb = Qb(43928);
+       44282: (PP, JP, RP) => {
+         var AP = RP(44289),
+           fP = RP(44319);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L521` → after: `L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L521) · [Before (L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L521)

```diff
-       43908: bb => {
+       44305: PP => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L535` → after: `L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L535) · [Before (L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L535)

```diff
-       43901: bb => {
+       44297: PP => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L561-L562` → after: `L561-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L561-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L561-L562) · [Before (L561-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L561-L562)

```diff
-       41321: (bb, Lb, Qb) => {
-         var Yb = Qb(41330);
+       41657: (PP, JP, RP) => {
+         var AP = RP(41661);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L594` → after: `L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L594) · [Before (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L594)

```diff
-       41330: (bb, Lb) => {
+       41661: (PP, JP) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L648` → after: `L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L648) · [Before (L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L648)

```diff
-       43827: (bb, Lb, Qb) => {
+       44222: (PP, JP, RP) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L650` → after: `L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L650) · [Before (L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L650)

```diff
-           b: () => AL
+           e: () => IJ
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L652-L654` → after: `L652-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L652-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L652-L654) · [Before (L652-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L652-L654)

```diff
-         var Yb = Qb(43849),
-           Vb = Qb(43838),
-           Hb = Qb(43940);
+         var AP = RP(44243),
+           fP = RP(44235),
+           sP = RP(44328);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L663` → after: `L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L663) · [Before (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L663)

```diff
-           return Sb(`${bb}Wasteland`)
+           return SP(`${PP}Wasteland`)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L698` → after: `L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L698) · [Before (L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L698)

```diff
-           return 36 * (1 === Yb ? bb : Lb) + 2 + Math.floor(32 * fb(bb, Lb, Qb ^ wb ^ Yb))
+           return 36 * (1 === AP ? PP : JP) + 2 + Math.floor(32 * lP(PP, JP, RP ^ jP ^ AP))
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L700-L701` → after: `L700-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L700-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L700-L701) · [Before (L700-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L700-L701)

```diff
-         var kb = Qb(43835),
-           ib = Qb(43841);
+         var pP = RP(44226),
+           xP = RP(44239);
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L777` → after: `L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L777) · [Before (L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L777)

```diff
-               return Yb > Qb && (Hb = .25 - Hb), bb < 0 && (Hb = .5 - Hb), Lb < 0 ? 1 - Hb : Hb
+               return AP > RP && (sP = .25 - sP), PP < 0 && (sP = .5 - sP), JP < 0 ? 1 - sP : sP
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L810` → after: `L810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L810) · [Before (L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L810)

```diff
-             return Qb && ob(Qb, bb, Lb) ? Qb : null
+             return RP && rP(RP, PP, JP) ? RP : null
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L817` → after: `L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L817) · [Before (L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L817)

```diff
-                 if (Hb && Vb >= Hb.floorY - ib.f && Yb <= Hb.topY + lb) {
+                 if (sP && fP >= sP.floorY - xP.e && AP <= sP.topY + HP) {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L842` → after: `L842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L842) · [Before (L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L842)

```diff
-         var tb = Qb(43875);
+         var qP = RP(44267);
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L846` → after: `L846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L846) · [Before (L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L846)

```diff
-             this.aF = Lb, this.chances = Vb, this.mound = Hb, this.order = ["deadBush", "rock", "rubble", "dryCactus", "bone", "grass", "tallGrass"], this.ids = void 0, this.salt = void 0, this.sinkholes = void 0, this.salt = Qb.salt ^ Sb(Yb), this.sinkholes = Qb.sinkholes;
+             this.hg = JP, this.chances = fP, this.mound = sP, this.order = ["deadBush", "rock", "rubble", "dryCactus", "bone", "grass", "tallGrass"], this.ids = void 0, this.salt = void 0, this.sinkholes = void 0, this.salt = RP.salt ^ SP(AP), this.sinkholes = RP.sinkholes;
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L867` → after: `L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L867) · [Before (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L867)

```diff
-               for (let Vb = 0; Vb < rb.height && fb + Vb < this.aF; Vb++) fb + Vb >= 0 && bb.set(Yb - Lb, fb + Vb, Hb - Qb, rb.block);
+               for (let fP = 0; fP < GP.height && lP + fP < this.hg; fP++) lP + fP >= 0 && PP.set(AP - JP, lP + fP, sP - RP, GP.block);
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L874` → after: `L874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L874) · [Before (L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L874)

```diff
-               if (Ab += null !== (Fb = this.chances[wb]) && void 0 !== Fb ? Fb : 0, mb < Ab) return void(Cb.has(wb) && this.sinkholes.taking(Yb, Hb) || this.place(bb, Yb - Lb, Sb + 1 - Vb, Hb - Qb, wb, fb(Yb, Hb, 1540483477 ^ this.salt)))
+               if (IP += null !== (gP = this.chances[jP]) && void 0 !== gP ? gP : 0, wP < IP) return void(eP.has(jP) && this.sinkholes.taking(AP, sP) || this.place(PP, AP - JP, SP + 1 - fP, sP - RP, jP, lP(AP, sP, 1540483477 ^ this.salt)))
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L879` → after: `L879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L879) · [Before (L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L879)

```diff
-                 Qb + Vb >= 0 && Qb + Vb < this.aF && bb.set(Lb, Qb + Vb, Yb, Hb)
+                 RP + fP >= 0 && RP + fP < this.hg && PP.set(JP, RP + fP, AP, sP)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L888` → after: `L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L888) · [Before (L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L888)

```diff
-         class ub extends tb.h {
+         class KP extends qP.j {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L896` → after: `L896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L896) · [Before (L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L896)

```diff
-             super.init(), this.floraGenerator = new qb(this.blockMetadata, this.aF, this.noise, this.seed, this.floraChances, ((bb, Lb) => this.mound(bb, Lb)))
+             super.init(), this.floraGenerator = new dP(this.blockMetadata, this.hg, this.noise, this.seed, this.floraChances, ((PP, JP) => this.mound(PP, JP)))
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L934` → after: `L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L934) · [Before (L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L934)

```diff
-               return 0 === Yb || 1 === Yb && fb(bb, Lb, Qb ^ wb ^ 3) < .5 ? 2 - Yb : 0
+               return 0 === AP || 1 === AP && lP(PP, JP, RP ^ jP ^ 3) < .5 ? 2 - AP : 0
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L963` → after: `L963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L963) · [Before (L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L963)

```diff
-             })), this.canyon = new Vb.f([{
+             })), this.canyon = new fP.h([{
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L966` → after: `L966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L966) · [Before (L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L966)

```diff
-             }], `${bb}WastelandCanyon`), this.canyonWarp = new Vb.f([{
+             }], `${PP}WastelandCanyon`), this.canyonWarp = new fP.h([{
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L969` → after: `L969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L969) · [Before (L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L969)

```diff
-             }], `${bb}WastelandCanyonWarp`), this.canyonMask = new Vb.f([{
+             }], `${PP}WastelandCanyonWarp`), this.canyonMask = new fP.h([{
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L972` → after: `L972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L972) · [Before (L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L972)

```diff
-             }], `${bb}WastelandCanyonMask`), this.patchNoise = new Vb.f([{
+             }], `${PP}WastelandCanyonMask`), this.patchNoise = new fP.h([{
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L978` → after: `L978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L978) · [Before (L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L978)

```diff
-             }], `${bb}WastelandPatch`), this.fineNoise = new Vb.f([{
+             }], `${PP}WastelandPatch`), this.fineNoise = new fP.h([{
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L984` → after: `L984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L984) · [Before (L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L984)

```diff
-             }], `${bb}WastelandFine`)
+             }], `${PP}WastelandFine`)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1007-L1010` → after: `L1007-L1010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1007-L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1007-L1010) · [Before (L1007-L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1007-L1010)

```diff
-         var Wb = Qb(3548),
-           Db = Qb(745),
-           Ub = Qb(42831),
-           Zb = Qb(43866);
+         var CP = RP(3604),
+           MP = RP(766),
+           UP = RP(43212),
+           tP = RP(44256);
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1020-L1021` → after: `L1020-L1021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1020-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1020-L1021) · [Before (L1020-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1020-L1021)

```diff
-             const bb = new Ub.e;
-             return bb.set(0, 0, 0, vb("5BMAAh0CiAEBHQGIAQEdA4gBBB0BiAECHQ8AAoEBAYgBAYEBBIgBAYEBBYgBA4EBDwAFgQEBiAEFfwOBAQOIAQ8AAYIBBYABBX8BgAEBggEBgAEBggEBgAEBggEPAAGCAQWAAQV/AYIBBIABAYIBDwABggEFgAEFfwGAAQEAA4ABAYIBDwABggEFgAEFfwWAAQGCAQ8AAYIBAYABAQAMgAECggEPAAGCAQWAAQKCAQiAAQGCA … [truncated]
+             const PP = new UP.d;
+             return PP.set(0, 0, 0, VP("5BMAAh0CiAEBHQGIAQEdA4gBBB0BiAECHQ8AAoEBAYgBAYEBBIgBAYEBBYgBA4EBDwAFgQEBiAEFfwOBAQOIAQ8AAYIBBYABBX8BgAEBggEBgAEBggEBgAEBggEPAAGCAQWAAQV/AYIBBIABAYIBDwABggEFgAEFfwGAAQEAA4ABAYIBDwABggEFgAEFfwWAAQGCAQ8AAYIBAYABAQAMgAECggEPAAGCAQWAAQKCAQiAAQGCA … [truncated]
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1061-L1062` → after: `L1061-L1062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1061-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1061-L1062) · [Before (L1061-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1061-L1062)

```diff
-               qualityDistribution: new Wb.e([{
-                 value: Db.g.UNCOMMON,
+               qualityDistribution: new CP.d([{
+                 value: MP.h.UNCOMMON,
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1065` → after: `L1065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1065) · [Before (L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1065)

```diff
-                 value: Db.g.RARE,
+                 value: MP.h.RARE,
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1068` → after: `L1068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1068) · [Before (L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1068)

```diff
-                 value: Db.g.EPIC,
+                 value: MP.h.EPIC,
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1076` → after: `L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1076) · [Before (L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1076)

```diff
-               mobTypeDistribution: new Wb.e([{
+               mobTypeDistribution: new CP.d([{
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1084` → after: `L1084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1084) · [Before (L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1084)

```diff
-           return (0, tb.nb)(bb, [{
+           return (0, qP.mb)(PP, [{
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1087` → after: `L1087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1087) · [Before (L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1087)

```diff
-           }, ...tb.g.map((bb => ({
+           }, ...qP.f.map((PP => ({
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1094` → after: `L1094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1094) · [Before (L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1094)

```diff
-             super(bb, Lb, Qb, `${Hb}DustFlats`, Sb, rb, YL(Yb.j.MEDIUM, 1.25, bL)), this.key = "dustFlats", this.floraChances = {
+             super(PP, JP, RP, `${sP}DustFlats`, SP, GP, AJ(AP.m.MEDIUM, 1.25, PJ)), this.key = "dustFlats", this.floraChances = {
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1098` → after: `L1098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1098) · [Before (L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1098)

```diff
-             }, this.deadTreeChance = 3, this.fallenLogChance = 1, this.outcropChance = Xb.dustFlats, this.height = void 0, this.treeMinDist = 20, this.topsoilBlockType = this.ids["Dry Grass Block"], this.height = new Vb.f([{
+             }, this.deadTreeChance = 3, this.fallenLogChance = 1, this.outcropChance = vP.dustFlats, this.height = void 0, this.treeMinDist = 20, this.topsoilBlockType = this.ids["Dry Grass Block"], this.height = new fP.h([{
```
