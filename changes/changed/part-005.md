# Changed — Bundle Modifications Report (Part 005 / 077)

- **Updated at**: `2026-12-16T01:21 JST`
- **Part**: `5 / 77` (**303** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 004](part-004.md) · [Part 006 →](part-006.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/146.js` (bgtm8b.a4ed267c → f5x29.8b65fa83 · continued)

- **File**: `bundles/bloxd.io/chunks/js/146.js` (108 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af)

#### 4. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L323-L345` → after: `L49-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L49-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L49-L52) · [Before (L323-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L323-L345)

```diff
-       function pO(OO, yO, EO) {
-         var kO, LO, zO, nO, BO, HO, tO, wO, DO = OO.d;
-         for (nO = 1, zO = DO[0]; zO >= 10; zO /= 10) nO++;
-         if ((kO = yO - nO) < 0) kO += 7, LO = yO, tO = DO[wO = 0];
-         else {
-           if ((wO = Math.ceil((kO + 1) / 7)) >= (zO = DO.length)) return OO;
-           for (tO = zO = DO[wO], nO = 1; zO >= 10; zO /= 10) nO++;
-           LO = (kO %= 7) - 7 + nO
-         }
-         if (void 0 !== EO && (BO = tO / (zO = VO(10, nO - LO - 1)) % 10 | 0, HO = yO < 0 || void 0 !== DO[wO + 1] || tO % zO, HO = EO < 4 ? (BO || HO) && (0 == EO || EO == (OO.s < 0 ? 3 : 2)) : BO > 5 || 5 == BO && (4 == EO || HO || 6 == EO && (kO > 0 ? LO > 0 ? tO / VO(10, nO -  … [truncated]
-         if (0 == kO ? (DO.length = wO, zO = 1, wO--) : (DO.length = wO + 1, zO = VO(10, 7 - kO), DO[wO] = LO > 0 ? (tO / VO(10, nO - LO) % VO(10, LO) | 0) * zO : 0), HO)
-           for (;;) {
-             if (0 == wO) {
-               (DO[0] += zO) == gO && (DO[0] = 1, ++OO.e);
-               break
-             }
- ... (7 more removed lines; see GitHub link above)
+     function hD(DD) {
+       let JD = yD.get(DD);
+       return JD || (JD = new uD.c, yD.set(DD, JD)), JD
+     }
```

#### 5. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L347-L367` → after: `L54-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L54-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L54-L63) · [Before (L347-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L347-L367)

```diff
-       function mO(OO, yO) {
-         var EO, kO, LO, zO, nO, BO, HO, QO, hO, VO, tO = OO.constructor,
-           wO = tO.precision;
-         if (!OO.s || !yO.s) return yO.s ? yO.s = -yO.s : yO = new tO(OO), dO ? pO(yO, wO) : yO;
-         if (HO = OO.d, VO = yO.d, kO = yO.e, QO = OO.e, HO = HO.slice(), nO = QO - kO) {
-           for ((hO = nO < 0) ? (EO = HO, nO = -nO, BO = VO.length) : (EO = VO, kO = QO, BO = HO.length), nO > (LO = Math.max(Math.ceil(wO / 7), BO) + 2) && (nO = LO, EO.length = 1), EO.reverse(), LO = nO; LO--;) EO.push(0);
-           EO.reverse()
-         } else {
-           for ((hO = (LO = HO.length) < (BO = VO.length)) && (BO = LO), LO = 0; LO < BO; LO++)
-             if (HO[LO] != VO[LO]) {
-               hO = HO[LO] < VO[LO];
-               break
-             } nO = 0
-         }
-         for (hO && (EO = HO, HO = VO, VO = EO, yO.s = -yO.s), BO = HO.length, LO = VO.length - BO; LO > 0; --LO) HO[BO++] = 0;
-         for (LO = VO.length; LO > nO;) {
- ... (5 more removed lines; see GitHub link above)
+     function rD(DD) {
+       let {
+         placement: JD = "bottom"
+       } = DD;
+       const FD = (0, pD.useRef)(null);
+       return (0, pD.useLayoutEffect)((() => hD(JD).claim(FD.current)), [JD]), (0, jD.jsx)("div", {
+         ref: FD,
+         id: `clientGameHud-${JD}`,
+         style: {
+           display: "contents"
```

#### 6. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L369-L379` → after: `L65-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L65-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L65-L66) · [Before (L369-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L369-L379)

```diff
-         for (; 0 === HO[--BO];) HO.pop();
-         for (; 0 === HO[0]; HO.shift()) --kO;
-         return HO[0] ? (yO.d = HO, yO.e = kO, dO ? pO(yO, wO) : yO) : new tO(0)
-       }
- 
-       function jO(OO, yO, EO) {
-         var kO, LO = fO(OO),
-           zO = KO(OO.d),
-           nO = zO.length;
-         return yO ? (EO && (kO = EO - nO) > 0 ? zO = zO.charAt(0) + "." + zO.slice(1) + ZO(kO) : nO > 1 && (zO = zO.charAt(0) + "." + zO.slice(1)), zO = zO + (LO < 0 ? "e" : "e+") + LO) : LO < 0 ? (zO = "0." + ZO(-LO - 1) + zO, EO && (kO = EO - nO) > 0 && (zO += ZO(kO))) : LO >=  … [truncated]
-       }
+       })
+     }
```

#### 7. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L381-L383` → after: `L68-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L68-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L68-L70) · [Before (L381-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L381-L383)

```diff
-       function sO(OO, yO) {
-         if (OO.length > yO) return OO.length = yO, !0
-       }
+     function GD(DD) {
+       return (0, uD.e)(hD(DD))
+     }
```

#### 8. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L385-L399` → after: `L72-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L72-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L72-L80) · [Before (L385-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L385-L399)

```diff
-       function oO(OO) {
-         if (!OO || "object" !== typeof OO) throw Error(BO + "Object expected");
-         var yO, EO, kO, LO = ["precision", 1, zO, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
-         for (yO = 0; yO < LO.length; yO += 3)
-           if (void 0 !== (kO = OO[EO = LO[yO]])) {
-             if (!(hO(kO) === kO && kO >= LO[yO + 1] && kO <= LO[yO + 2])) throw Error(HO + EO + ": " + kO);
-             this[EO] = kO
-           } if (void 0 !== (kO = OO[EO = "LN10"])) {
-           if (kO != Math.LN10) throw Error(HO + EO + ": " + kO);
-           this[EO] = new this(kO)
-         }
-         return this
-       }
-       nO = function OO(yO) {
-         var EO, kO, LO;
+     function BD(DD) {
+       let {
+         children: JD,
+         placement: FD = "bottom"
+       } = DD;
+       const kD = GD(FD);
+       return kD ? (0, zD.createPortal)(JD, kD) : null
+     }
+     const LD = new uD.c;
```

#### 9. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L401-L428` → after: `L82-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L82-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L82-L93) · [Before (L401-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L401-L428)

```diff
-         function zO(OO) {
-           var yO = this;
-           if (!(yO instanceof zO)) return new zO(OO);
-           if (yO.constructor = zO, OO instanceof zO) return yO.s = OO.s, yO.e = OO.e, void(yO.d = (OO = OO.d) ? OO.slice() : OO);
-           if ("number" === typeof OO) {
-             if (0 * OO !== 0) throw Error(HO + OO);
-             if (OO > 0) yO.s = 1;
-             else {
-               if (!(OO < 0)) return yO.s = 0, yO.e = 0, void(yO.d = [0]);
-               OO = -OO, yO.s = -1
-             }
-             return OO === ~~OO && OO < 1e7 ? (yO.e = 0, void(yO.d = [OO])) : JO(yO, OO.toString())
-           }
-           if ("string" !== typeof OO) throw Error(HO + OO);
-           if (45 === OO.charCodeAt(0) ? (OO = OO.slice(1), yO.s = -1) : yO.s = 1, !tO.test(OO)) throw Error(HO + OO);
-           JO(yO, OO)
- ... (12 more removed lines; see GitHub link above)
+     function SD() {
+       const DD = (0, uD.e)(LD);
+       return (0, jD.jsx)("div", {
+         className: "ClientGameTopCentre",
+         style: null === DD ? void 0 : {
+           "--top-hud-floor": `${DD}px`
+         },
+         children: (0, jD.jsx)(rD, {
+           placement: "topCentre"
+         })
+       })
+     }
```

#### 10. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L430-L435` → after: `L95-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L95-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L95-L106) · [Before (L430-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L430-L435)

```diff
-   7708: (OO, yO, EO) => {
-     var kO = EO(7713),
-       LO = EO(7761),
-       zO = EO(7767),
-       nO = EO(7774),
-       dO = EO(7780);
+   38730: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => tD
+     });
+     var kD = FD(1530),
+       sD = FD(1319),
+       UD = FD.n(sD),
+       xD = FD(1902),
+       dD = FD(1896),
+       uD = FD(2845),
+       pD = FD(2677),
+       zD = FD(1349);
```

#### 11. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L438-L443` → after: `L109-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L109-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L109-L116) · [Before (L438-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L438-L443)

```diff
-       var yO = -1,
-         EO = null == OO ? 0 : OO.length;
-       for (this.clear(); ++yO < EO;) {
-         var kO = OO[yO];
-         this.set(kO[0], kO[1])
-       }
+       return Array.isArray(DD) ? DD.map((DD => "object" === typeof DD && "style" in DD && DD.style ? {
+         ...DD,
+         style: {
+           ...DD.style,
+           colour: void 0,
+           color: void 0
+         }
+       } : DD)) : DD
```

#### 12. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L455-L460` → after: `L120-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L120-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L120-L152) · [Before (L455-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L455-L460)

```diff
-       var yO = -1,
-         EO = null == OO ? 0 : OO.length;
-       for (this.clear(); ++yO < EO;) {
-         var kO = OO[yO];
-         this.set(kO[0], kO[1])
-       }
+       var JD, FD;
+       let {
+         title: sD,
+         buttonText: tD,
+         onClick: eD,
+         analyticsClick: yD,
+         touchPressOn: hD,
+         compact: rD = !1
+       } = DD;
+       return (0, zD.jsxs)(kD.e, {
+         level: 2,
+         className: UD()("ShopHyperOffer", {
+           Compact: rD
+         }),
+         "data-pad-focusable": !0,
+         ...(0, xD.getAnalyticsClickAttributes)(yD),
+ ... (17 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L464-L473` → after: `L155-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L155-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L155-L162) · [Before (L464-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L464-L473)

```diff
-   7829: (OO, yO, EO) => {
-     var kO = EO(7729)(EO(7566), "Map");
-     OO.exports = kO
-   },
-   7702: (OO, yO, EO) => {
-     var kO = EO(7705),
-       LO = EO(7833),
-       zO = EO(7852),
-       nO = EO(7859),
-       dO = EO(7861);
+   7663: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => dD
+     });
+     var kD = FD(66),
+       sD = FD(1319),
+       UD = FD.n(sD),
+       xD = FD(1349);
```

#### 14. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L476-L481` → after: `L165-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L165-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L165-L185) · [Before (L476-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L476-L481)

```diff
-       var yO = -1,
-         EO = null == OO ? 0 : OO.length;
-       for (this.clear(); ++yO < EO;) {
-         var kO = OO[yO];
-         this.set(kO[0], kO[1])
-       }
+       let {
+         columns: JD,
+         rows: FD,
+         getRowKey: sD,
+         renderRow: dD,
+         className: uD
+       } = DD;
+       return (0, xD.jsxs)("table", {
+         className: UD()("Table", uD),
+         children: [(0, xD.jsx)("thead", {
+           children: (0, xD.jsx)("tr", {
+             children: JD.map((DD => (0, xD.jsx)("th", {
+               children: DD.header
+             }, DD.key)))
+           })
+         }), (0, xD.jsx)("tbody", {
+ ... (5 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L489-L496` → after: `L188-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L188-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L188-L194) · [Before (L489-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L489-L496)

```diff
-   8253: (OO, yO, EO) => {
-     var kO = EO(7729)(EO(7566), "Set");
-     OO.exports = kO
-   },
-   8079: (OO, yO, EO) => {
-     var kO = EO(7702),
-       LO = EO(8088),
-       zO = EO(8090);
+   42142: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => xD,
+       e: () => sD,
+       f: () => UD
+     });
+     var kD = FD(66);
```

#### 16. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L499-L501` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L197) · [Before (L499-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L499-L501)

```diff
-       var yO = -1,
-         EO = null == OO ? 0 : OO.length;
-       for (this.__data__ = new kO; ++yO < EO;) this.add(OO[yO])
+       return dD(DD, uD)
```

#### 17. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L514-L572` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L201) · [Before (L514-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L514-L572)

```diff
-       var yO = this.__data__ = new kO(OO);
-       this.size = yO.size
-     }
-     HO.prototype.clear = LO, HO.prototype.delete = zO, HO.prototype.get = nO, HO.prototype.has = dO, HO.prototype.set = BO, OO.exports = HO
-   },
-   7612: (OO, yO, EO) => {
-     var kO = EO(7566).Symbol;
-     OO.exports = kO
-   },
-   8104: (OO, yO, EO) => {
-     var kO = EO(7566).Uint8Array;
-     OO.exports = kO
-   },
-   8259: (OO, yO, EO) => {
-     var kO = EO(7729)(EO(7566), "WeakMap");
-     OO.exports = kO
- ... (43 more removed lines; see GitHub link above)
+       return dD(DD, pD)
```

#### 18. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L574-L592` → after: `L203-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L203-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L203-L205) · [Before (L574-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L574-L592)

```diff
-   },
-   8158: (OO, yO, EO) => {
-     var kO = EO(8165),
-       LO = EO(8001),
-       zO = EO(7654),
-       nO = EO(8173),
-       dO = EO(7974),
-       BO = EO(8185),
-       HO = Object.prototype.hasOwnProperty;
-     OO.exports = function(OO, yO) {
-       var EO = zO(OO),
-         QO = !EO && LO(OO),
-         hO = !EO && !QO && nO(OO),
-         VO = !EO && !QO && !hO && BO(OO),
-         tO = EO || QO || hO || VO,
-         gO = tO ? kO(OO.length, String) : [],
- ... (3 more removed lines; see GitHub link above)
+ 
+     function xD(DD) {
+       return `${Math.floor(DD/60)}:${String(DD%60).padStart(2,"0")}`
```

#### 19. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L594-L598` → after: `L207-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L207-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L207-L222) · [Before (L594-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L594-L598)

```diff
-   },
-   7880: OO => {
-     OO.exports = function(OO, yO) {
-       for (var EO = -1, kO = null == OO ? 0 : OO.length, LO = Array(kO); ++EO < kO;) LO[EO] = yO(OO[EO], EO, OO);
-       return LO
+ 
+     function dD(DD, JD) {
+       const [, FD] = (0, kD.useState)(null);
+       return (0, kD.useEffect)((() => {
+         if (0 === DD) return;
+         const kD = window.setInterval((() => {
+           const kD = JD(DD);
+           FD((JD => (null === JD || void 0 === JD ? void 0 : JD.endsAt) === DD && JD.value === kD ? JD : {
+             endsAt: DD,
+             value: kD
+           }))
+         }), 250);
+         return () => {
+           window.clearInterval(kD)
+         }
+       }), [DD, JD]), JD(DD)
```

#### 20. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L600-L604` → after: `L224-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L224-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L224-L226) · [Before (L600-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L600-L604)

```diff
-   },
-   7989: OO => {
-     OO.exports = function(OO, yO) {
-       for (var EO = -1, kO = yO.length, LO = OO.length; ++EO < kO;) OO[LO + EO] = yO[EO];
-       return OO
+ 
+     function uD(DD) {
+       return (DD - performance.now()) / 1e3
```

#### 21. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L606-L611` → after: `L228-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L228-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L228-L230) · [Before (L606-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L606-L611)

```diff
-   },
-   8092: OO => {
-     OO.exports = function(OO, yO) {
-       for (var EO = -1, kO = null == OO ? 0 : OO.length; ++EO < kO;)
-         if (yO(OO[EO], EO, OO)) return !0;
-       return !1
+ 
+     function pD(DD) {
+       return Math.max(0, Math.ceil(uD(DD)))
```

#### 22. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L614-L617` → after: `L233-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L233-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L233-L251) · [Before (L614-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L614-L617)

```diff
-   8551: OO => {
-     OO.exports = function(OO) {
-       return OO.split("")
-     }
+   11924: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => UD,
+       h: () => sD
+     });
+     let kD = null;
+     const sD = function(DD) {
+         const JD = {
+           cycle: DD,
+           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
+         };
+         return kD = JD, () => {
+           kD === JD && (kD = null)
+         }
+       },
+       UD = () => {
+ ... (3 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L619-L624` → after: `L253-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L253-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L253-L261) · [Before (L619-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L619-L624)

```diff
-   7803: (OO, yO, EO) => {
-     var kO = EO(7807);
-     OO.exports = function(OO, yO) {
-       for (var EO = OO.length; EO--;)
-         if (kO(OO[EO][0], yO)) return EO;
-       return -1
+   66339: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => sD
+     });
+     const kD = 1e3;
+ 
+     function sD(DD, JD) {
+       const FD = performance.now() + DD;
+       return 0 !== JD && Math.abs(FD - JD) < kD ? JD : FD
```

#### 24. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L627-L635` → after: `L264-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L264-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L264-L280) · [Before (L627-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L627-L635)

```diff
-   8745: (OO, yO, EO) => {
-     var kO = EO(8418);
-     OO.exports = function(OO, yO, EO) {
-       "__proto__" == yO && kO ? kO(OO, yO, {
-         configurable: !0,
-         enumerable: !0,
-         value: EO,
-         writable: !0
-       }) : OO[yO] = EO
+   41912: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => zD,
+       h: () => UD,
+       i: () => tD,
+       l: () => dD,
+       p: () => uD,
+       q: () => eD,
+       s: () => pD
+     });
+     var kD = FD(22),
+       sD = FD(1725);
+     const UD = "clientGameKillfeedChanged";
+     let xD = null;
+ 
+     function dD() {
+ ... (1 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L637-L649` → after: `L282-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L282-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L282-L284) · [Before (L637-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L637-L649)

```diff
-   },
-   8342: (OO, yO, EO) => {
-     var kO = EO(8350),
-       LO = EO(8369)(kO);
-     OO.exports = LO
-   },
-   8763: (OO, yO, EO) => {
-     var kO = EO(8342);
-     OO.exports = function(OO, yO) {
-       var EO = !0;
-       return kO(OO, (function(OO, kO, LO) {
-         return EO = !!yO(OO, kO, LO)
-       })), EO
+ 
+     function uD() {
+       kD.h.zj(UD)
```

#### 26. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L651-L659` → after: `L286-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L286-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L286-L289) · [Before (L651-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L651-L659)

```diff
-   },
-   8644: (OO, yO, EO) => {
-     var kO = EO(7600);
-     OO.exports = function(OO, yO, EO) {
-       for (var LO = -1, zO = OO.length; ++LO < zO;) {
-         var nO = OO[LO],
-           dO = yO(nO);
-         if (null != dO && (void 0 === BO ? dO === dO && !kO(dO) : EO(dO, BO))) var BO = dO,
-           HO = nO
+ 
+     function pD(DD) {
+       return xD = DD, uD(), () => {
+         xD === DD && (xD = null, uD())
```

#### 27. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L663-L668` → after: `L292-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L292-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L292-L296) · [Before (L663-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L663-L668)

```diff
-   },
-   8474: OO => {
-     OO.exports = function(OO, yO, EO, kO) {
-       for (var LO = OO.length, zO = EO + (kO ? 1 : -1); kO ? zO-- : ++zO < LO;)
-         if (yO(OO[zO], zO, OO)) return zO;
-       return -1
+     const zD = "clientGameHeldItemLabelChanged";
+     let jD = null;
+ 
+     function tD() {
+       return (0, sD.h)() ? null : jD
```

#### 28. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L670-L679` → after: `L298-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L298-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L298-L301) · [Before (L670-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L670-L679)

```diff
-   },
-   7987: (OO, yO, EO) => {
-     var kO = EO(7989),
-       LO = EO(7994);
-     OO.exports = function OO(yO, EO, zO, nO, dO) {
-       var BO = -1,
-         HO = yO.length;
-       for (zO || (zO = LO), dO || (dO = []); ++BO < HO;) {
-         var QO = yO[BO];
-         EO > 0 && zO(QO) ? EO > 1 ? OO(QO, EO - 1, zO, nO, dO) : kO(dO, QO) : nO || (dO[dO.length] = QO)
+ 
+     function eD(DD) {
+       return jD = DD, kD.h.zj(zD), () => {
+         jD === DD && (jD = null, kD.h.zj(zD))
```

#### 29. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L738-L775` → after: `L305-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L305-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L305-L314) · [Before (L738-L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L738-L775)

```diff
-   8007: (OO, yO, EO) => {
-     var kO = EO(7606),
-       LO = EO(7632);
-     OO.exports = function(OO) {
-       return LO(OO) && "[object Arguments]" == kO(OO)
-     }
-   },
-   8064: (OO, yO, EO) => {
-     var kO = EO(8072),
-       LO = EO(7632);
-     OO.exports = function OO(yO, EO, zO, nO, dO) {
-       return yO === EO || (null == yO || null == EO || !LO(yO) && !LO(EO) ? yO !== yO && EO !== EO : kO(yO, EO, zO, nO, OO, dO))
-     }
-   },
-   8072: (OO, yO, EO) => {
-     var kO = EO(8029),
- ... (22 more removed lines; see GitHub link above)
+   66337: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => UD,
+       f: () => xD
+     });
+     var kD = FD(22),
+       sD = FD(1815);
+     class UD {
+       constructor(DD, JD) {
+         this.sliceEvent = DD, this.slices = JD, this.seq = 0
```

#### 30. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L777-L785` → after: `L316-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L316-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L316-L317) · [Before (L777-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L777-L785)

```diff
-       if (GO && !FO) return DO || (DO = new kO), UO || QO(OO) ? LO(OO, yO, EO, wO, bO, DO) : zO(OO, yO, KO, EO, wO, bO, DO);
-       if (!(1 & EO)) {
-         var ZO = FO && gO.call(OO, "__wrapped__"),
-           vO = fO && gO.call(yO, "__wrapped__");
-         if (ZO || vO) {
-           var JO = ZO ? OO.value() : OO,
-             pO = vO ? yO.value() : yO;
-           return DO || (DO = new kO), bO(JO, pO, EO, wO, DO)
-         }
+       get(DD) {
+         return this.slices[DD]
```

#### 31. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L787-L800` → after: `L319-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L319-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L319-L320) · [Before (L787-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L787-L800)

```diff
-       return !!GO && (DO || (DO = new kO), nO(OO, yO, EO, wO, bO, DO))
-     }
-   },
-   8026: (OO, yO, EO) => {
-     var kO = EO(8029),
-       LO = EO(8064);
-     OO.exports = function(OO, yO, EO, zO) {
-       var nO = EO.length,
-         dO = nO,
-         BO = !zO;
-       if (null == OO) return !dO;
-       for (OO = Object(OO); nO--;) {
-         var HO = EO[nO];
-         if (BO && HO[2] ? HO[1] !== OO[HO[0]] : !(HO[0] in OO)) return !1
+       set(DD, JD) {
+         this.slices[DD] = JD, kD.h.zj(this.sliceEvent(DD), JD, !0)
```

#### 32. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L802-L811` → after: `L322-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L322-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L322-L326) · [Before (L802-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L802-L811)

```diff
-       for (; ++nO < dO;) {
-         var QO = (HO = EO[nO])[0],
-           hO = OO[QO],
-           VO = HO[1];
-         if (BO && HO[2]) {
-           if (void 0 === hO && !(QO in OO)) return !1
-         } else {
-           var tO = new kO;
-           if (zO) var gO = zO(hO, VO, QO, OO, yO, tO);
-           if (!(void 0 === gO ? LO(VO, hO, 3, zO, tO) : gO)) return !1
+       entry(DD) {
+         return {
+           seq: ++this.seq,
+           at: performance.now(),
+           wire: DD
```

#### 33. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L855-L864` → after: `L330-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L330-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L330-L332) · [Before (L855-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L855-L864)

```diff
-   },
-   8209: (OO, yO, EO) => {
-     var kO = EO(8216),
-       LO = EO(8223),
-       zO = Object.prototype.hasOwnProperty;
-     OO.exports = function(OO) {
-       if (!kO(OO)) return LO(OO);
-       var yO = [];
-       for (var EO in Object(OO)) zO.call(OO, EO) && "constructor" != EO && yO.push(EO);
-       return yO
+ 
+     function xD(DD, JD) {
+       return (0, sD.b)(DD.sliceEvent(JD), (() => DD.get(JD)))
```

#### 34. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L867-L869` → after: `L335-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L335-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L335-L363) · [Before (L867-L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L867-L869)

```diff
-   8661: OO => {
-     OO.exports = function(OO, yO) {
-       return OO < yO
+   66382: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => dD
+     });
+     var kD = FD(1319),
+       sD = FD.n(kD),
+       UD = FD(42121),
+       xD = FD(1349);
+ 
+     function dD(DD) {
+       let {
+         place: JD,
+         hidden: FD = !1,
+         children: kD
+       } = DD;
+       return "OverHotbar" !== JD ? (0, xD.jsx)("div", {
+ ... (13 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L872-L880` → after: `L366-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L366-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L366-L382) · [Before (L872-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L872-L880)

```diff
-   8335: (OO, yO, EO) => {
-     var kO = EO(8342),
-       LO = EO(7958);
-     OO.exports = function(OO, yO) {
-       var EO = -1,
-         zO = LO(OO) ? Array(OO.length) : [];
-       return kO(OO, (function(OO, kO, LO) {
-         zO[++EO] = yO(OO, kO, LO)
-       })), zO
+   66346: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => xD
+     });
+     var kD = FD(2772),
+       sD = FD(66335),
+       UD = FD(1349);
+ 
+     function xD(DD) {
+       let {
+         status: JD,
+         cards: FD
+       } = DD;
+       const xD = (0, kD.l)("localPlayerAlive");
+       return (0, sD.k)() ? null : (0, UD.jsxs)(UD.Fragment, {
+         children: [JD, xD && FD]
+ ... (1 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L883-L19237` → after: `L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L385) · [Before (L883-L19237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L883-L19237)

```diff
-   8022: (OO, yO, EO) => {
-     var kO = EO(8026),
-       LO = EO(8266),
-       zO = EO(8281);
-     OO.exports = function(OO) {
-       var yO = LO(OO);
-       return 1 == yO.length && yO[0][2] ? zO(yO[0][0], yO[0][1]) : function(EO) {
-         return EO === OO || kO(EO, OO, yO)
-       }
-     }
-   },
-   8289: (OO, yO, EO) => {
-     var kO = EO(8064),
-       LO = EO(7669),
-       zO = EO(8298),
-       nO = EO(7678),
- ... (18339 more removed lines; see GitHub link above)
+   66351: (DD, JD, FD) => {
```

#### 37. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L19240` → after: `L388-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L388-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L388-L390) · [Before (L19240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L19240)

```diff
-       d: () => hO
+       e: () => fD,
+       h: () => GD,
+       j: () => SD
```

#### 38. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L19242` → after: `L392-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L392-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L392-L405) · [Before (L19242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L19242)

```diff
-     var kO = EO(8451);
+     var kD = FD(66),
+       sD = FD(1319),
+       UD = FD.n(sD),
+       xD = FD(1788),
+       dD = FD(1530),
+       uD = FD(39071),
+       pD = FD(1377),
+       zD = FD(42142),
+       jD = FD(1127),
+       tD = FD(18),
+       eD = FD(1447),
+       yD = FD(66356),
+       hD = FD(1349);
+     const rD = 10;
```

#### 39. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L19245-L19249` → after: `L408-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L408-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L408-L444) · [Before (L19245-L19249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L19245-L19249)

```diff
-       return LO = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(OO) {
-         return typeof OO
-       } : function(OO) {
-         return OO && "function" == typeof Symbol && OO.constructor === Symbol && OO !== Symbol.prototype ? "symbol" : typeof OO
-       }, LO(OO)
+       let {
+         waiting: JD,
+         waitingFor: FD,
+         startsAt: sD,
+         lead: UD,
+         children: xD
+       } = DD;
+       const [zD, eD] = (0, kD.useState)(null), [rD, GD] = (0, kD.useState)(null), {
+         isTouchScreen: LD
+       } = (0, tD.p)(["isTouchScreen"]), SD = (0, jD.n)(pD.i) && LD, {
+         top: fD,
+         belowToasts: nD
+       } = (0, uD.G)(zD, rD, !1, SD);
+       (0, yD.c)(SD ? null : zD, fD);
+       const qD = null === nD ? fD : Math.max(null !== fD && void 0 !== fD ? fD : 0, nD);
+       return (0, hD.jsx)("div", {
+ ... (21 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L19252-L19260` → after: `L447-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L447-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L447-L480) · [Before (L19252-L19260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L19252-L19260)

```diff
-     function zO(OO, yO) {
-       var EO = Object.keys(OO);
-       if (Object.getOwnPropertySymbols) {
-         var kO = Object.getOwnPropertySymbols(OO);
-         yO && (kO = kO.filter((function(yO) {
-           return Object.getOwnPropertyDescriptor(OO, yO).enumerable
-         }))), EO.push.apply(EO, kO)
-       }
-       return EO
+     function BD(DD) {
+       let {
+         waiting: JD,
+         waitingFor: FD,
+         startsAt: kD,
+         lead: sD
+       } = DD;
+       const {
+         t: xD
+       } = (0, eD.I)(), uD = (0, zD.f)(JD ? 0 : kD);
+       return (0, hD.jsxs)(dD.e, {
+         level: 3,
+         surface: "hud",
+         className: "LobbyCountdown",
+         children: [void 0 !== sD && (0, hD.jsx)("span", {
+           className: "LobbyCountdownLead",
+ ... (18 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L19264-L19272` → after: `L484-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L484-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L484-L510) · [Before (L19264-L19272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L19264-L19272)

```diff
-       for (var yO = 1; yO < arguments.length; yO++) {
-         var EO = null != arguments[yO] ? arguments[yO] : {};
-         yO % 2 ? zO(Object(EO), !0).forEach((function(yO) {
-           dO(OO, yO, EO[yO])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(OO, Object.getOwnPropertyDescriptors(EO)) : zO(Object(EO)).forEach((function(yO) {
-           Object.defineProperty(OO, yO, Object.getOwnPropertyDescriptor(EO, yO))
-         }))
-       }
-       return OO
+       let {
+         count: JD,
+         cap: FD,
+         mine: kD,
+         style: sD,
+         label: xD,
+         className: dD,
+         title: uD
+       } = DD;
+       const {
+         t: pD
+       } = (0, eD.I)();
+       return (0, hD.jsxs)("span", {
+         className: UD()("LobbyPad", dD, {
+           Mine: kD,
+           Full: JD >= FD
+ ... (11 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L19275-L19293` → after: `L513-L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L513-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L513-L544) · [Before (L19275-L19293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L19275-L19293)

```diff
-     function dO(OO, yO, EO) {
-       return (yO = function(OO) {
-         var yO = function(OO, yO) {
-           if ("object" != LO(OO) || !OO) return OO;
-           var EO = OO[Symbol.toPrimitive];
-           if (void 0 !== EO) {
-             var kO = EO.call(OO, yO || "default");
-             if ("object" != LO(kO)) return kO;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return ("string" === yO ? String : Number)(OO)
-         }(OO, "string");
-         return "symbol" == LO(yO) ? yO : yO + ""
-       }(yO)) in OO ? Object.defineProperty(OO, yO, {
-         value: EO,
-         enumerable: !0,
- ... (3 more removed lines; see GitHub link above)
+     function SD(DD) {
+       let {
+         onPad: JD
+       } = DD;
+       const {
+         t: FD
+       } = (0, eD.I)(), {
+         isTouchScreen: kD
+       } = (0, tD.p)(["isTouchScreen"]);
+       return (0, hD.jsx)("span", {
+         className: "LobbyTeamHint",
+         children: FD(kD ? "clientGameLobby:teamHintTouch" : JD ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
+       })
+     }
+ 
+     function fD(DD) {
+ ... (16 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L19351` → after: `L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L547) · [Before (L19351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L19351)

```diff
-   7641: (OO, yO, EO) => {
+   66323: (DD, JD, FD) => {
```

#### 44. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L19354-L19365` → after: `L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L550) · [Before (L19354-L19365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L19354-L19365)

```diff
-       c: () => GO,
-       d: () => cO,
-       h: () => ZO,
-       i: () => KO,
-       j: () => FO,
-       m: () => fO,
-       n: () => bO,
-       r: () => DO,
-       s: () => wO,
-       v: () => gO,
-       x: () => tO,
-       z: () => RO
+       f: () => uD
```

#### 45. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L19367-L19424` → after: `L552-L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L552-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L552-L579) · [Before (L19367-L19424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L19367-L19424)

```diff
-     var kO = EO(7650),
-       LO = EO.n(kO),
-       zO = EO(7658),
-       nO = EO.n(zO),
-       dO = EO(7669),
-       BO = EO.n(dO),
-       HO = EO(7667),
-       QO = EO.n(HO),
-       hO = EO(7895),
-       VO = EO.n(hO),
-       tO = function(OO) {
-         return 0 === OO ? 0 : OO > 0 ? 1 : -1
-       },
-       gO = function(OO) {
-         return LO()(OO) && OO.indexOf("%") === OO.length - 1
-       },
- ... (42 more removed lines; see GitHub link above)
+     var kD = FD(66328),
+       sD = FD(46533),
+       UD = FD(22);
+     const xD = "clientGame:mapVote";
+     class dD {
+       constructor(DD, JD) {
+         this.zj = DD, this.api = JD, this.view = {
+           hidden: !1,
+           pending: null
+         }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = DD => {
+           this.unsent = !0, this.set({
+             hidden: !0,
+             pending: DD
+           }), this.flush()
+         }, this.addMap = (DD, JD) => {
+           this.api.sendMessageToServer(kD.f, {
+ ... (12 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L19426` → after: `L581-L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L581-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L581-L621) · [Before (L19426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L19426)

```diff
-       };
+       }
+       getView() {
+         return this.view
+       }
+       onCards(DD) {
+         const JD = DD.map((DD => DD[0])).join("\n");
+         if (JD !== this.cardsKey) return this.cardsKey = JD, this.unsent = !1, void this.set({
+           hidden: !1,
+           pending: null
+         });
+         const FD = this.view.pending;
+         if (null === FD) return;
+         const kD = DD.find((DD => DD[0] === FD));
+         (!kD || kD[6] && !this.unsent) && (this.unsent = !1, this.set({
+           ...this.view,
+           pending: null
+ ... (25 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L19428-L19431` → after: `L623-L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L623-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L623-L626) · [Before (L19428-L19431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L19428-L19431)

```diff
-     function GO(OO, yO, EO) {
-       return OO && OO.length ? OO.find((function(OO) {
-         return OO && ("function" === typeof yO ? yO(OO) : BO()(OO, yO)) === EO
-       })) : null
+     function uD(DD) {
+       return new dD((DD => {
+         UD.h.zj(xD, DD, !0)
+       }), DD)
```

#### 48. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L19448` → after: `L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L629) · [Before (L19448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L19448)

```diff
-   8451: (OO, yO, EO) => {
+   66367: (DD, JD, FD) => {
```

#### 49. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L19452-L19462` → after: `L633-L758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L633-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L633-L758) · [Before (L19452-L19462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L19452-L19462)

```diff
-     var kO = {
-       isSsr: !("undefined" !== typeof window && window.document && window.document.createElement && window.setTimeout),
-       get: function(OO) {
-         return kO[OO]
-       },
-       set: function(OO, yO) {
-         if ("string" === typeof OO) kO[OO] = yO;
-         else {
-           var EO = Object.keys(OO);
-           EO && EO.length && EO.forEach((function(yO) {
-             kO[yO] = OO[yO]
+     var kD = FD(66),
+       sD = FD(1319),
+       UD = FD.n(sD),
+       xD = FD(66328),
+       dD = FD(42121),
+       uD = FD(1788),
+       pD = FD(38730),
+       zD = FD(2801),
+       jD = FD(2791),
+       tD = FD(7660),
+       eD = FD(1530),
+       yD = FD(4108),
+       hD = FD(2679),
+       rD = FD(6733),
+       GD = FD(5163),
+       BD = FD(1855),
+ ... (110 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L19467-L19475` → after: `L763-L784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L763-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L763-L784) · [Before (L19467-L19475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L19467-L19475)

```diff
-   },
-   8723: (OO, yO, EO) => {
-     EO.d(yO, {
-       e: () => kO
-     });
-     var kO = function(OO, yO) {
-       var EO = OO.alwaysShow,
-         kO = OO.ifOverflow;
-       return EO && (kO = "extendDomain"), kO === yO
+ 
+     function lD(DD) {
+       let {
+         name: JD,
+         src: FD
+       } = DD;
+       const {
+         t: kD
+       } = (0, ID.I)();
+       return (0, RD.jsxs)("div", {
+         className: "MapAddConfirmCard",
+         children: [(0, RD.jsx)("img", {
+           alt: "",
+           src: FD
+         }), (0, RD.jsx)("div", {
+           className: "MapAddConfirmName",
+ ... (6 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L19477-L19483` → after: `L786-L816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L786-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L786-L816) · [Before (L19477-L19483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L19477-L19483)

```diff
-   },
-   7898: (OO, yO, EO) => {
-     EO.d(yO, {
-       c: () => kO
-     });
-     var kO = function(OO, yO) {
-       for (var EO = arguments.length, kO = new Array(EO > 2 ? EO - 2 : 0), LO = 2; LO < EO; LO++) kO[LO - 2] = arguments[LO]
+ 
+     function OD(DD) {
+       let {
+         price: JD
+       } = DD;
+       return (0, RD.jsxs)("span", {
+         className: "MapAddPrice",
+         children: [(0, RD.jsx)(ED.f, {}), JD]
+       })
+     }
+ 
+     function QD(DD) {
+       let {
+         adding: JD,
+         price: FD,
+         onOpen: kD
+ ... (15 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L19495-L19499` → after: `L820-L857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L820-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L820-L857) · [Before (L19495-L19499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L19495-L19499)

```diff
-       return kO = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(OO) {
-         return typeof OO
-       } : function(OO) {
-         return OO && "function" == typeof Symbol && OO.constructor === Symbol && OO !== Symbol.prototype ? "symbol" : typeof OO
-       }, kO(OO)
+       let {
+         maps: JD,
+         imageDir: FD,
+         onPick: kD,
+         onBack: sD
+       } = DD;
+       const {
+         t: UD
+       } = (0, ID.I)();
+       return (0, RD.jsxs)("div", {
+         className: "MapAddPicker",
+         children: [(0, RD.jsxs)("div", {
+           className: "MapVoteHeader MapAddPickerHeader",
+           children: [(0, RD.jsx)("span", {
+             className: "MapVoteTitle",
+             children: UD("mapPick:pickTitle")
+ ... (22 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L19502-L19510` → after: `L860-L887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L860-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L860-L887) · [Before (L19502-L19510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L19502-L19510)

```diff
-     function LO(OO, yO) {
-       var EO = Object.keys(OO);
-       if (Object.getOwnPropertySymbols) {
-         var kO = Object.getOwnPropertySymbols(OO);
-         yO && (kO = kO.filter((function(yO) {
-           return Object.getOwnPropertyDescriptor(OO, yO).enumerable
-         }))), EO.push.apply(EO, kO)
-       }
-       return EO
+     function wD(DD) {
+       let {
+         name: JD,
+         src: FD,
+         onPick: sD
+       } = DD;
+       const [UD, xD] = (0, kD.useState)(!1);
+       return (0, RD.jsxs)(eD.e, {
+         as: "button",
+         level: 2,
+         surface: "tint",
+         type: "button",
+         className: "MapAddPickerMap",
+         ...(0, cD.g)(sD, "pointerup"),
+         children: [(0, RD.jsx)("span", {
+           className: "MapAddPickerMapImage",
+ ... (12 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L19514-L19522` → after: `L891-L908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L891-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L891-L908) · [Before (L19514-L19522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L19514-L19522)

```diff
-       for (var yO = 1; yO < arguments.length; yO++) {
-         var EO = null != arguments[yO] ? arguments[yO] : {};
-         yO % 2 ? LO(Object(EO), !0).forEach((function(yO) {
-           nO(OO, yO, EO[yO])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(OO, Object.getOwnPropertyDescriptors(EO)) : LO(Object(EO)).forEach((function(yO) {
-           Object.defineProperty(OO, yO, Object.getOwnPropertyDescriptor(EO, yO))
-         }))
-       }
-       return OO
+       var JD;
+       let {
+         addedBy: FD
+       } = DD;
+       const {
+         t: kD
+       } = (0, ID.I)(), sD = null === (JD = (0, qD.l)("players").byId[FD]) || void 0 === JD ? void 0 : JD.name, UD = sD ? kD("mapPick:addedBy", {
+         player: (0, ND.f)(sD, YD.gameBridge.latest("hiddenPlayerNames"))
+       }) : kD("mapPick:addedTag");
+       return (0, RD.jsxs)("span", {
+         className: "MapVoteCardAdded",
+         children: [(0, RD.jsx)(uD.e, {
+           name: "plus"
+         }), (0, RD.jsx)("span", {
+           className: "MapVoteCardAddedText",
+           children: UD
+ ... (2 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L19525-L19543` → after: `L925-L927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L925-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L925-L927) · [Before (L19525-L19543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L19525-L19543)

```diff
-     function nO(OO, yO, EO) {
-       return (yO = function(OO) {
-         var yO = function(OO, yO) {
-           if ("object" != kO(OO) || !OO) return OO;
-           var EO = OO[Symbol.toPrimitive];
-           if (void 0 !== EO) {
-             var LO = EO.call(OO, yO || "default");
-             if ("object" != kO(LO)) return LO;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return ("string" === yO ? String : Number)(OO)
-         }(OO, "string");
-         return "symbol" == kO(yO) ? yO : yO + ""
-       }(yO)) in OO ? Object.defineProperty(OO, yO, {
-         value: EO,
-         enumerable: !0,
- ... (3 more removed lines; see GitHub link above)
+     function eJ() {
+       const DD = (0, LD.w)();
+       return 1 === DD.length && DD[0] === jJ && ((0, LD.z)(jJ), !0)
```

#### 56. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L19664-L19679` → after: `L930-L1136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L930-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L930-L1136) · [Before (L19664-L19679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L19664-L19679)

```diff
-     function KO(OO, yO) {
-       if (null == OO) return {};
-       var EO, kO, LO = function(OO, yO) {
-         if (null == OO) return {};
-         var EO = {};
-         for (var kO in OO)
-           if (Object.prototype.hasOwnProperty.call(OO, kO)) {
-             if (yO.indexOf(kO) >= 0) continue;
-             EO[kO] = OO[kO]
-           } return EO
-       }(OO, yO);
-       if (Object.getOwnPropertySymbols) {
-         var zO = Object.getOwnPropertySymbols(OO);
-         for (kO = 0; kO < zO.length; kO++) EO = zO[kO], yO.indexOf(EO) >= 0 || Object.prototype.propertyIsEnumerable.call(OO, EO) && (LO[EO] = OO[EO])
-       }
-       return LO
+     function yJ(DD) {
+       var JD, FD, sD, tD, yD;
+       let {
+         maps: LD,
+         myVoteWeight: qD,
+         votes: VD,
+         imageDir: bD,
+         mutationLabel: TD,
+         className: iD,
+         mapAdd: KD
+       } = DD;
+       const {
+         t: ED
+       } = (0, ID.I)(), YD = qD > 1, ND = (0, zD.g)(), aD = !YD && ND, [HD, lD] = (0, kD.useState)(null), OD = (0, BD.i)(CD.b, VD.getView()), {
+         isTouchScreen: wD,
+         loadingOverlayVisible: WD
+ ... (191 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L19683-L19725` → after: `L1140-L1223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1140-L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L1140-L1223) · [Before (L19683-L19725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L19683-L19725)

```diff
-       return cO = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(OO) {
-         return typeof OO
-       } : function(OO) {
-         return OO && "function" == typeof Symbol && OO.constructor === Symbol && OO !== Symbol.prototype ? "symbol" : typeof OO
-       }, cO(OO)
-     }
-     var FO = {
-         click: "onClick",
-         mousedown: "onMouseDown",
-         mouseup: "onMouseUp",
-         mouseover: "onMouseOver",
-         mousemove: "onMouseMove",
-         mouseout: "onMouseOut",
-         mouseenter: "onMouseEnter",
-         mouseleave: "onMouseLeave",
-         touchcancel: "onTouchCancel",
- ... (27 more removed lines; see GitHub link above)
+       let {
+         map: JD,
+         chance: FD,
+         mine: sD,
+         onVote: xD,
+         showHeads: dD,
+         imageDir: pD,
+         mutationLabel: zD,
+         addShown: jD
+       } = DD;
+       const {
+         t: yD
+       } = (0, ID.I)(), [hD, rD, GD, , BD, , , LD, SD, fD] = JD, [nD, qD] = (0, kD.useState)(!1);
+       return (0, RD.jsxs)(eD.e, {
+         as: "button",
+         level: 2,
+ ... (68 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L19728-L19751` → after: `L1226-L1233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1226-L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L1226-L1233) · [Before (L19728-L19751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L19728-L19751)

```diff
-     function pO(OO, yO) {
-       var EO = JO(OO, yO);
-       return EO && EO[0]
-     }
-     var mO = function(OO) {
-         if (!OO || !OO.props) return !1;
-         var yO = OO.props,
-           EO = yO.width,
-           kO = yO.height;
-         return !(!(0, wO.s)(EO) || EO <= 0 || !(0, wO.s)(kO) || kO <= 0)
-       },
-       jO = ["a", "altGlyph", "altGlyphDef", "altGlyphItem", "animate", "animateColor", "animateMotion", "animateTransform", "circle", "clipPath", "color-profile", "cursor", "defs", "desc", "ellipse", "feBlend", "feColormatrix", "feComponentTransfer", "feComposite", "feConvolveMat … [truncated]
-       sO = function(OO) {
-         return OO && OO.type && BO()(OO.type) && jO.indexOf(OO.type) >= 0
-       },
-       oO = function(OO) {
- ... (8 more removed lines; see GitHub link above)
+     function rJ(DD) {
+       let {
+         voters: JD
+       } = DD;
+       const FD = (0, qD.l)("players");
+       return (0, RD.jsx)("span", {
+         className: "MapVoteCardHeads",
+         children: JD.slice(0, tJ).map((DD => {
```

#### 59. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L19753-L19818` → after: `L1235-L1240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1235-L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L1235-L1240) · [Before (L19753-L19818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L19753-L19818)

```diff
-           (function(OO, yO, EO, kO) {
-             var LO, zO = null !== (LO = null === DO.e || void 0 === DO.e ? void 0 : DO.e[kO]) && void 0 !== LO ? LO : [];
-             return yO.startsWith("data-") || !QO()(OO) && (kO && zO.includes(yO) || DO.f.includes(yO)) || EO && DO.d.includes(yO)
-           })(null === (zO = kO) || void 0 === zO ? void 0 : zO[OO], OO, yO, EO) && (LO[OO] = kO[OO])
-         })), LO
-       },
-       lO = function OO(yO, EO) {
-         if (yO === EO) return !0;
-         var kO = tO.Children.count(yO);
-         if (kO !== tO.Children.count(EO)) return !1;
-         if (0 === kO) return !0;
-         if (1 === kO) return TO(Array.isArray(yO) ? yO[0] : yO, Array.isArray(EO) ? EO[0] : EO);
-         for (var LO = 0; LO < kO; LO++) {
-           var zO = yO[LO],
-             nO = EO[LO];
-           if (Array.isArray(zO) || Array.isArray(nO)) {
- ... (50 more removed lines; see GitHub link above)
+           const kD = null === (JD = FD.byId[DD]) || void 0 === JD ? void 0 : JD.cosmetics;
+           return kD && (0, RD.jsx)(yD.b, {
+             cosmetics: kD
+           }, DD)
+         }))
+       })
```

#### 60. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L19824` → after: `L1243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L1243) · [Before (L19824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L19824)

```diff
-   8698: (OO, yO, EO) => {
+   66332: (DD, JD, FD) => {
```

#### 61. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L19826` → after: `L1245-L1247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1245-L1247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L1245-L1247) · [Before (L19826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L19826)

```diff
-       e: () => QO
+       j: () => eD,
+       e: () => hD,
+       f: () => yD
```

#### 62. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L19828-L19830` → after: `L1249-L1258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1249-L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L1249-L1258) · [Before (L19828-L19830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L19828-L19830)

```diff
-     var kO = EO(8499),
-       LO = EO(8615),
-       zO = EO(7904);
+     var kD = FD(1319),
+       sD = FD.n(kD),
+       UD = FD(1788),
+       xD = FD(1530),
+       dD = FD(1862),
+       uD = FD(6738),
+       pD = FD(7663),
+       zD = FD(4181),
+       jD = FD(66335),
+       tD = FD(1349);
```

#### 63. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L19833-L19848` → after: `L1261-L1305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1261-L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L1261-L1305) · [Before (L19833-L19848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L19833-L19848)

```diff
-       return nO = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(OO) {
-         return typeof OO
-       } : function(OO) {
-         return OO && "function" == typeof Symbol && OO.constructor === Symbol && OO !== Symbol.prototype ? "symbol" : typeof OO
-       }, nO(OO)
-     }
- 
-     function dO(OO, yO) {
-       var EO = Object.keys(OO);
-       if (Object.getOwnPropertySymbols) {
-         var kO = Object.getOwnPropertySymbols(OO);
-         yO && (kO = kO.filter((function(yO) {
-           return Object.getOwnPropertyDescriptor(OO, yO).enumerable
-         }))), EO.push.apply(EO, kO)
-       }
-       return EO
+       let {
+         titleId: JD,
+         title: FD,
+         meta: kD,
+         leading: pD,
+         className: jD,
+         children: eD,
+         footer: yD
+       } = DD;
+       return (0, tD.jsx)(uD.d, {
+         close: zD.m,
+         togglePointerLock: !1,
+         className: "MatchBoardOverlay",
+         children: (0, tD.jsxs)(xD.e, {
+           as: "section",
+           level: 3,
+ ... (29 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L19852-L19860` → after: `L1309-L1337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1309-L1337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L1309-L1337) · [Before (L19852-L19860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L19852-L19860)

```diff
-       for (var yO = 1; yO < arguments.length; yO++) {
-         var EO = null != arguments[yO] ? arguments[yO] : {};
-         yO % 2 ? dO(Object(EO), !0).forEach((function(yO) {
-           HO(OO, yO, EO[yO])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(OO, Object.getOwnPropertyDescriptors(EO)) : dO(Object(EO)).forEach((function(yO) {
-           Object.defineProperty(OO, yO, Object.getOwnPropertyDescriptor(EO, yO))
-         }))
-       }
-       return OO
+       let {
+         columns: JD,
+         teamStyle: FD,
+         rows: kD,
+         getRowKey: UD,
+         renderRow: dD,
+         className: uD,
+         card: zD = !1
+       } = DD;
+       const jD = (0, tD.jsx)(pD.b, {
+         className: sD()("MatchBoardTable", {
+           Team: void 0 !== FD
+         }),
+         columns: JD,
+         rows: kD,
+         getRowKey: UD,
+ ... (13 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L19863-L19921` → after: `L1340-L1372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1340-L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L1340-L1372) · [Before (L19863-L19921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L19863-L19921)

```diff
-     function HO(OO, yO, EO) {
-       return (yO = function(OO) {
-         var yO = function(OO, yO) {
-           if ("object" != nO(OO) || !OO) return OO;
-           var EO = OO[Symbol.toPrimitive];
-           if (void 0 !== EO) {
-             var kO = EO.call(OO, yO || "default");
-             if ("object" != nO(kO)) return kO;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return ("string" === yO ? String : Number)(OO)
-         }(OO, "string");
-         return "symbol" == nO(yO) ? yO : yO + ""
-       }(yO)) in OO ? Object.defineProperty(OO, yO, {
-         value: EO,
-         enumerable: !0,
- ... (43 more removed lines; see GitHub link above)
+     function hD(DD) {
+       let {
+         playerId: JD,
+         name: FD,
+         mine: kD,
+         dead: UD,
+         values: xD,
+         lead: dD,
+         note: uD,
+         style: pD
+       } = DD;
+       return (0, tD.jsxs)("tr", {
+         className: sD()({
+           Mine: kD,
+           Dead: UD
+         }),
+ ... (17 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L19925` → after: `L1376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L1376) · [Before (L19925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L19925)

```diff
-   8455: (OO, yO, EO) => {
+   66411: (DD, JD, FD) => {
```

#### 67. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L19929` → after: `L1380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L1380) · [Before (L19929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L19929)

```diff
-     var kO = EO(8458),
+     var kD = FD(1319),
```

#### 68. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L19931-L19932` → after: `L1382-L1385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1382-L1385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L1382-L1385) · [Before (L19931-L19932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L19931-L19932)

```diff
-       zO = EO(7740),
-       nO = EO.n(zO);
+       UD = FD(1788),
+       xD = FD(1349);
+     const dD = 19,
+       uD = 2 * Math.PI * dD;
```

#### 69. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L19934-L19935` → after: `L1387-L1418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1387-L1418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L1387-L1418) · [Before (L19934-L19935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L19934-L19935)

```diff
-     function dO(OO, yO, EO) {
-       return !0 === yO ? LO()(OO, EO) : nO()(yO) ? LO()(OO, yO) : OO
+     function pD(DD) {
+       let {
+         secondsLeft: JD,
+         totalSeconds: FD,
+         done: kD,
+         className: pD
+       } = DD;
+       const zD = FD > 0 ? Math.min(1, JD / FD) : 0;
+       return (0, xD.jsxs)("div", {
+         className: sD()("MatchCountdownRing", pD),
+         children: [(0, xD.jsxs)("svg", {
+           viewBox: "0 0 44 44",
+           children: [(0, xD.jsx)("circle", {
+             className: "MatchCountdownRingTrack",
+             cx: "22",
+             cy: "22",
+ ... (16 more added lines; see GitHub link above)
```

#### 70. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L19938` → after: `L1421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L1421) · [Before (L19938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L19938)

```diff
-   7920: (OO, yO, EO) => {
+   66403: (DD, JD, FD) => {
```

#### 71. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L19940-L19944` → after: `L1423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L1423) · [Before (L19940-L19944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L19940-L19944)

```diff
-       d: () => QO,
-       e: () => HO,
-       f: () => dO,
-       g: () => hO,
-       h: () => VO
+       b: () => uD
```

#### 72. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L19946-L19948` → after: `L1425-L1429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1425-L1429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L1425-L1429) · [Before (L19946-L19948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L19946-L19948)

```diff
-     var kO = EO(58),
-       LO = EO(7553),
-       zO = EO.n(LO);
+     var kD = FD(1788),
+       sD = FD(1530),
+       UD = FD(66411),
+       xD = FD(66335),
+       dD = FD(1349);
```

#### 73. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L19951-L19972` → after: `L1432-L1446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1432-L1446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L1432-L1446) · [Before (L19951-L19972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L19951-L19972)

```diff
-       return nO = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(OO) {
-         return typeof OO
-       } : function(OO) {
-         return OO && "function" == typeof Symbol && OO.constructor === Symbol && OO !== Symbol.prototype ? "symbol" : typeof OO
-       }, nO(OO)
-     }
-     var dO = ["aria-activedescendant", "aria-atomic", "aria-autocomplete", "aria-busy", "aria-checked", "aria-colcount", "aria-colindex", "aria-colspan", "aria-controls", "aria-current", "aria-describedby", "aria-details", "aria-disabled", "aria-errormessage", "aria-expanded", "a … [truncated]
-       BO = ["points", "pathLength"],
-       HO = {
-         svg: ["viewBox", "children"],
-         polygon: BO,
-         polyline: BO
-       },
-       QO = ["dangerouslySetInnerHTML", "onCopy", "onCopyCapture", "onCut", "onCutCapture", "onPaste", "onPasteCapture", "onCompositionEnd", "onCompositionEndCapture", "onCompositionStart", "onCompositionStartCapture", "onCompositionUpdate", "onCompositionUpdateCapture", "onFocus" … [truncated]
-       hO = function(OO, yO) {
-         if (!OO || "function" === typeof OO || "boolean" === typeof OO) return null;
- ... (6 more removed lines; see GitHub link above)
+       let {
+         killerId: JD,
+         eyebrow: FD,
+         title: uD,
+         detail: pD,
+         state: zD
+       } = DD;
+       return (0, dD.jsxs)(sD.e, {
+         level: 3,
+         surface: "panel",
+         className: "MatchDeathKiller",
+         children: [null !== JD && (0, dD.jsx)("div", {
+           className: "MatchDeathHead",
+           children: (0, dD.jsx)(xD.c, {
+             playerId: JD
```

#### 74. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L19974-L20059` → after: `L1448-L1470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1448-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L1448-L1470) · [Before (L19974-L20059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L19974-L20059)

```diff
-         })), LO
-       },
-       VO = function(OO, yO, EO) {
-         if (!zO()(OO) || "object" !== nO(OO)) return null;
-         var kO = null;
-         return Object.keys(OO).forEach((function(LO) {
-           var zO = OO[LO];
-           QO.includes(LO) && "function" === typeof zO && (kO || (kO = {}), kO[LO] = function(OO, yO, EO) {
-             return function(kO) {
-               return OO(yO, EO, kO), null
-             }
-           }(zO, yO, EO))
-         })), kO
-       }
-   },
-   7916: (OO, yO) => {
- ... (70 more removed lines; see GitHub link above)
+         }), null === JD && (0, dD.jsx)("div", {
+           className: "MatchDeathHead MatchDeathSkull",
+           children: (0, dD.jsx)(kD.e, {
+             name: "skull"
+           })
+         }), (0, dD.jsxs)("div", {
+           className: "MatchDeathWho",
+           children: [FD && (0, dD.jsx)("div", {
+             className: "MatchDeathEyebrow SmallTextBold",
+             children: FD
+           }), (0, dD.jsx)("div", {
+             className: "MatchDeathName FullyFancyText",
+             children: uD
+           }), pD && (0, dD.jsx)("div", {
+             className: "MatchDeathDetail SmallTextBold",
+             children: pD
+ ... (7 more added lines; see GitHub link above)
```

#### 75. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L20062` → after: `L1473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L1473) · [Before (L20062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L20062)

```diff
-   8624: (OO, yO, EO) => {
+   66335: (DD, JD, FD) => {
```

#### 76. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L20064-L20065` → after: `L1475-L1480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1475-L1480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L1475-L1480) · [Before (L20064-L20065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L20064-L20065)

```diff
-       e: () => zO,
-       i: () => dO
+       c: () => tD,
+       d: () => rD,
+       h: () => hD,
+       i: () => eD,
+       k: () => yD,
+       n: () => jD
```

#### 77. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L20067-L20068` → after: `L1482-L1489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1482-L1489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L1482-L1489) · [Before (L20067-L20068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L20067-L20068)

```diff
-     var kO = EO(8629),
-       LO = EO(8631);
+     var kD = FD(66),
+       sD = FD(1319),
+       UD = FD.n(sD),
+       xD = FD(2772),
+       dD = FD(4108),
+       uD = FD(1530),
+       pD = FD(1508),
+       zD = FD(1349);
```

#### 78. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L20071-L20118` → after: `L1492-L1493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1492-L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L1492-L1493) · [Before (L20071-L20118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L20071-L20118)

```diff
-       var OO, yO, EO = (0, LO.b)().unknown(void 0),
-         nO = EO.domain,
-         dO = EO.range,
-         BO = 0,
-         HO = 1,
-         QO = !1,
-         hO = 0,
-         VO = 0,
-         tO = .5;
- 
-       function gO() {
-         var EO = nO().length,
-           kO = HO < BO,
-           LO = kO ? HO : BO,
-           zO = kO ? BO : HO;
-         OO = (zO - LO) / Math.max(1, EO - hO + 2 * VO), QO && (OO = Math.floor(OO)), LO += (zO - LO - OO * (EO - hO)) * tO, yO = OO * (1 - hO), QO && (LO = Math.round(LO), yO = Math.round(yO));
- ... (32 more removed lines; see GitHub link above)
+       const DD = (0, xD.l)("hiddenPlayerNames");
+       return (0, kD.useCallback)((JD => "" === JD ? "" : (0, pD.f)(JD, DD)), [DD])
```

#### 79. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L20122-L20125` → after: `L1497-L1504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1497-L1504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L1497-L1504) · [Before (L20122-L20125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L20122-L20125)

```diff
-       var yO = OO.copy;
-       return OO.padding = OO.paddingOuter, delete OO.paddingInner, delete OO.paddingOuter, OO.copy = function() {
-         return nO(yO())
-       }, OO
+       var JD;
+       let {
+         playerId: FD
+       } = DD;
+       const kD = null === (JD = (0, xD.l)("players").byId[FD]) || void 0 === JD ? void 0 : JD.cosmetics;
+       return (0, zD.jsx)(dD.b, {
+         cosmetics: null !== kD && void 0 !== kD ? kD : {}
+       })
```

#### 80. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L20129` → after: `L1508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L1508) · [Before (L20129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L20129)

```diff
-       return nO(zO.apply(null, arguments).paddingInner(1))
+       return (0, xD.h)("players", (DD => DD.localId))
```

#### 81. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L20131-L20143` → after: `L1510-L1512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1510-L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L1510-L1512) · [Before (L20131-L20143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L20131-L20143)

```diff
-   },
-   8629: (OO, yO, EO) => {
-     function kO(OO, yO) {
-       switch (arguments.length) {
-         case 0:
-           break;
-         case 1:
-           this.range(OO);
-           break;
-         default:
-           this.range(yO).domain(OO)
-       }
-       return this
+ 
+     function yD() {
+       return (0, xD.h)("connectedGame", (DD => DD.replay))
```

#### 82. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L20146-L20156` → after: `L1515-L1546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1515-L1546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L1515-L1546) · [Before (L20146-L20156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L20146-L20156)

```diff
-     function LO(OO, yO) {
-       switch (arguments.length) {
-         case 0:
-           break;
-         case 1:
-           "function" === typeof OO ? this.interpolator(OO) : this.range(OO);
-           break;
-         default:
-           this.domain(OO), "function" === typeof yO ? this.interpolator(yO) : this.range(yO)
-       }
-       return this
+     function hD(DD) {
+       let {
+         icon: JD,
+         value: FD,
+         label: kD,
+         gold: sD = !1,
+         surface: xD
+       } = DD;
+       return (0, zD.jsxs)(uD.e, {
+         level: 2,
+         surface: xD,
+         className: "MatchStat",
+         children: [(0, zD.jsxs)("b", {
+           className: UD()("FullyFancyText", {
+             Gold: sD
+           }),
+ ... (16 more added lines; see GitHub link above)
```

#### 83. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L20163` → after: `L1549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L1549) · [Before (L20163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L20163)

```diff
-   8631: (OO, yO, EO) => {
+   66395: (DD, JD, FD) => {
```

#### 84. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L20168-L20194` → after: `L1553-L1554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1553-L1554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L1553-L1554) · [Before (L20168-L20194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L20168-L20194)

```diff
-     class kO extends Map {
-       constructor(OO) {
-         let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dO;
-         if (super(), Object.defineProperties(this, {
-             _intern: {
-               value: new Map
-             },
-             _key: {
-               value: yO
-             }
-           }), null != OO)
-           for (const [EO, kO] of OO) this.set(EO, kO)
-       }
-       get(OO) {
-         return super.get(LO(this, OO))
-       }
- ... (11 more removed lines; see GitHub link above)
+     var kD = FD(66),
+       sD = FD(4181);
```

#### 85. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L20196-L20202` → after: `L1556-L1563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1556-L1563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L1556-L1563) · [Before (L20196-L20202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L20196-L20202)

```diff
-     function LO(OO, yO) {
-       let {
-         _intern: EO,
-         _key: kO
-       } = OO;
-       const LO = kO(yO);
-       return EO.has(LO) ? EO.get(LO) : yO
+     function UD(DD) {
+       (0, kD.useEffect)((() => {
+         if (!DD) return;
+         const JD = (0, sD.E)(sD.B);
+         return () => {
+           JD(), (0, sD.k)()
+         }
+       }), [DD])
```

#### 86. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L20206-L20211` → after: `L1575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L1575) · [Before (L20206-L20211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L20206-L20211)

```diff
-       let {
-         _intern: EO,
-         _key: kO
-       } = OO;
-       const LO = kO(yO);
-       return EO.has(LO) ? EO.get(LO) : (EO.set(LO, yO), yO)
+       return DD >= JD - sD
```

#### 87. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L20215-L20220` → after: `L1579-L1587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1579-L1587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L1579-L1587) · [Before (L20215-L20220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L20215-L20220)

```diff
-       let {
-         _intern: EO,
-         _key: kO
-       } = OO;
-       const LO = kO(yO);
-       return EO.has(LO) && (yO = EO.get(LO), EO.delete(LO)), yO
+       var FD;
+       const sD = (0, kD.useRef)(performance.now()),
+         xD = (0, kD.useRef)(JD);
+       !JD && xD.current && (sD.current = performance.now()), xD.current = JD;
+       const dD = (0, kD.useRef)(null);
+       return DD && UD(DD.at, sD.current) && (dD.current = {
+         diedAt: sD.current,
+         wire: DD.wire
+       }), (null === (FD = dD.current) || void 0 === FD ? void 0 : FD.diedAt) === sD.current ? dD.current.wire : null
```

#### 88. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L20223-L20224` → after: `L1601-L1602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1601-L1602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L1601-L1602) · [Before (L20223-L20224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L20223-L20224)

```diff
-     function dO(OO) {
-       return null !== OO && "object" === typeof OO ? OO.valueOf() : OO
+     function UD(DD, JD) {
+       (0, kD.e)(null === JD ? null : DD, JD, sD)
```

#### 89. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L20226-L20233` → after: `L1604-L1612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1604-L1612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L1604-L1612) · [Before (L20226-L20233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L20226-L20233)

```diff
-     var BO = EO(8629);
-     const HO = Symbol("implicit");
- 
-     function QO() {
-       var OO = new kO,
-         yO = [],
-         EO = [],
-         LO = HO;
+   },
+   66364: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => dD
+     });
+     var kD = FD(66),
+       sD = FD(39071),
+       UD = FD(22),
+       xD = FD(2481);
```

#### 90. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L20235-L20239` → after: `L1614-L1651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1614-L1651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L1614-L1651) · [Before (L20235-L20239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L20235-L20239)

```diff
-       function zO(kO) {
-         let zO = OO.get(kO);
-         if (void 0 === zO) {
-           if (LO !== HO) return LO;
-           OO.set(kO, zO = yO.push(kO) - 1)
+     function dD(DD, JD, FD, dD) {
+       const uD = (0, kD.useRef)(dD);
+       uD.current = dD, (0, kD.useLayoutEffect)((() => {
+         if (!DD) return;
+         const {
+           offsetVar: JD,
+           gapRem: kD,
+           find: dD,
+           watch: pD
+         } = FD, zD = DD => {
+           const FD = null === DD ? "" : `${DD}px`;
+           document.body.style.getPropertyValue(JD) !== FD && (document.body.style.setProperty(JD, FD), UD.h.zj(sD.e))
+         }, jD = new ResizeObserver((() => {
+           eD()
+         }));
+         jD.observe(DD);
+ ... (22 more added lines; see GitHub link above)
```

#### 91. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L20241-L20254` → after: `L1653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L1653) · [Before (L20241-L20254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L20241-L20254)

```diff
-         return EO[zO % EO.length]
-       }
-       return zO.domain = function(EO) {
-         if (!arguments.length) return yO.slice();
-         yO = [], OO = new kO;
-         for (const kO of EO) OO.has(kO) || OO.set(kO, yO.push(kO) - 1);
-         return zO
-       }, zO.range = function(OO) {
-         return arguments.length ? (EO = Array.from(OO), zO) : EO.slice()
-       }, zO.unknown = function(OO) {
-         return arguments.length ? (LO = OO, zO) : LO
-       }, zO.copy = function() {
-         return QO(yO, EO).unknown(LO)
-       }, BO.g.apply(zO, arguments), zO
+       }), [DD, JD, FD])
```

#### 92. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L20257` → after: `L1656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L1656) · [Before (L20257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L20257)

```diff
-   8707: (OO, yO, EO) => {
+   66389: (DD, JD, FD) => {
```

#### 93. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L20261` → after: `L1660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L1660) · [Before (L20261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L20261)

```diff
-     Array.prototype.slice;
+     var kD = FD(66);
```

#### 94. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L20264` → after: `L1663-L1671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1663-L1671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L1663-L1671) · [Before (L20264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L20264)

```diff
-       return "object" === typeof OO && "length" in OO ? OO : Array.from(OO)
+       const [JD, FD] = (0, kD.useReducer)((DD => DD + 1), 0);
+       (0, kD.useEffect)((() => {
+         const JD = DD - performance.now();
+         if (0 === DD || JD <= 0) return;
+         const kD = window.setTimeout(FD, Math.ceil(JD));
+         return () => {
+           window.clearTimeout(kD)
+         }
+       }), [DD, JD])
```

#### 95. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L20267-L20272` → after: `L1674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L1674) · [Before (L20267-L20272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L20267-L20272)

```diff
-   8562: (OO, yO, EO) => {
-     function kO(OO) {
-       return function() {
-         return OO
-       }
-     }
+   66356: (DD, JD, FD) => {
```

#### 96. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L20275` → after: `L1677-L1694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1677-L1694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L1677-L1694) · [Before (L20275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L20275)

```diff
-     })
+     });
+     var kD = FD(39071),
+       sD = FD(66364);
+     const UD = {
+       offsetVar: "--clientGameToastsOffset",
+       gapRem: .6,
+       find: DD => {
+         const JD = document.querySelector(kD.h);
+         return JD && (0, kD.z)(JD, DD) ? JD : null
+       },
+       watch: kD.h
+     };
+ 
+     function xD(DD, JD, FD) {
+       (0, sD.e)(DD, JD, UD, FD && (DD => {
+         FD(null !== DD && (0, kD.C)(DD.part, DD.rect))
+ ... (2 more added lines; see GitHub link above)
```

#### 97. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L20277` → after: `L1696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L1696) · [Before (L20277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L20277)

```diff
-   8570: (OO, yO, EO) => {
+   41707: (DD, JD, FD) => {
```

#### 98. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L20281-L20289` → after: `L1701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L1701) · [Before (L20281-L20289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L20281-L20289)

```diff
-     const kO = Math.PI,
-       LO = 2 * kO,
-       zO = 1e-6,
-       nO = LO - zO;
- 
-     function dO(OO) {
-       this._ += OO[0];
-       for (let yO = 1, EO = OO.length; yO < EO; ++yO) this._ += arguments[yO] + OO[yO]
-     }
+     var kD = FD(66);
```

#### 99. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L20291-L20310` → after: `L1703-L1704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1703-L1704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L1703-L1704) · [Before (L20291-L20310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L20291-L20310)

```diff
-       constructor(OO) {
-         this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == OO ? dO : function(OO) {
-           let yO = Math.floor(OO);
-           if (!(yO >= 0)) throw new Error(`invalid digits: ${OO}`);
-           if (yO > 15) return dO;
-           const EO = 10 ** yO;
-           return function(OO) {
-             this._ += OO[0];
-             for (let yO = 1, kO = OO.length; yO < kO; ++yO) this._ += Math.round(arguments[yO] * EO) / EO + OO[yO]
-           }
-         }(OO)
-       }
-       moveTo(OO, yO) {
-         this._append`M${this._x0=this._x1=+OO},${this._y0=this._y1=+yO}`
-       }
-       closePath() {
- ... (4 more removed lines; see GitHub link above)
+       constructor() {
+         this.value = null, this.listeners = new Set
```

#### 100. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L20312-L20341` → after: `L1706-L1710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1706-L1710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L1706-L1710) · [Before (L20312-L20341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L20312-L20341)

```diff
-       quadraticCurveTo(OO, yO, EO, kO) {
-         this._append`Q${+OO},${+yO},${this._x1=+EO},${this._y1=+kO}`
-       }
-       bezierCurveTo(OO, yO, EO, kO, LO, zO) {
-         this._append`C${+OO},${+yO},${+EO},${+kO},${this._x1=+LO},${this._y1=+zO}`
-       }
-       arcTo(OO, yO, EO, LO, nO) {
-         if (OO = +OO, yO = +yO, EO = +EO, LO = +LO, (nO = +nO) < 0) throw new Error(`negative radius: ${nO}`);
-         let dO = this._x1,
-           BO = this._y1,
-           HO = EO - OO,
-           QO = LO - yO,
-           hO = dO - OO,
-           VO = BO - yO,
-           tO = hO * hO + VO * VO;
-         if (null === this._x1) this._append`M${this._x1=OO},${this._y1=yO}`;
- ... (14 more removed lines; see GitHub link above)
+       set(DD) {
+         if (DD !== this.value) {
+           this.value = DD;
+           for (const DD of this.listeners) DD()
+         }
```

#### 101. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L20343-L20351` → after: `L1712-L1715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1712-L1715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L1712-L1715) · [Before (L20343-L20351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L20343-L20351)

```diff
-       arc(OO, yO, EO, dO, BO, HO) {
-         if (OO = +OO, yO = +yO, HO = !!HO, (EO = +EO) < 0) throw new Error(`negative radius: ${EO}`);
-         let QO = EO * Math.cos(dO),
-           hO = EO * Math.sin(dO),
-           VO = OO + QO,
-           tO = yO + hO,
-           gO = 1 ^ HO,
-           wO = HO ? dO - BO : BO - dO;
-         null === this._x1 ? this._append`M${VO},${tO}` : (Math.abs(this._x1 - VO) > zO || Math.abs(this._y1 - tO) > zO) && this._append`L${VO},${tO}`, EO && (wO < 0 && (wO = wO % LO + LO), wO > nO ? this._append`A${EO},${EO},0,1,${gO},${OO-QO},${yO-hO}A${EO},${EO},0,1,${gO},${thi … [truncated]
+       claim(DD) {
+         return this.set(DD), () => {
+           this.value === DD && this.set(null)
+         }
```

#### 102. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L20353-L20354` → after: `L1717-L1718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1717-L1718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L1717-L1718) · [Before (L20353-L20354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L20353-L20354)

```diff
-       rect(OO, yO, EO, kO) {
-         this._append`M${this._x0=this._x1=+OO},${this._y0=this._y1=+yO}h${EO=+EO}v${+kO}h${-EO}Z`
+       get() {
+         return this.value
```

#### 103. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L20356-L20357` → after: `L1720-L1723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1720-L1723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L1720-L1723) · [Before (L20356-L20357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L20356-L20357)

```diff
-       toString() {
-         return this._
+       subscribe(DD) {
+         return this.listeners.add(DD), () => {
+           this.listeners.delete(DD)
+         }
```

#### 104. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L20362-L20372` → after: `L1728-L1731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1728-L1731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L1728-L1731) · [Before (L20362-L20372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L20362-L20372)

```diff
-       let yO = 3;
-       return OO.digits = function(EO) {
-         if (!arguments.length) return yO;
-         if (null == EO) yO = null;
-         else {
-           const OO = Math.floor(EO);
-           if (!(OO >= 0)) throw new RangeError(`invalid digits: ${EO}`);
-           yO = OO
-         }
-         return OO
-       }, () => new BO(yO)
+       const [JD, FD] = (0, kD.useState)((() => DD.get()));
+       return (0, kD.useEffect)((() => (FD(DD.get()), DD.subscribe((() => {
+         FD(DD.get())
+       })))), [DD]), JD
```

#### 105. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L20376` → after: `L1734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L1734) · [Before (L20376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L20376)

```diff
-   8427: (OO, yO, EO) => {
+   66328: (DD, JD, FD) => {
```

#### 106. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L20378` → after: `L1736-L1740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1736-L1740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L1736-L1740) · [Before (L20378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L20378)

```diff
-       d: () => zO
+       c: () => dD,
+       f: () => UD,
+       i: () => xD,
+       l: () => kD,
+       n: () => sD
```

#### 107. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L20380-L20381` → after: `L1742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L1742) · [Before (L20380-L20381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L20380-L20381)

```diff
-     var kO = !0,
-       LO = "Invariant failed";
+     const kD = "lobbyMapVote";
```

#### 108. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L20384-L20389` → after: `L1745-L1746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1745-L1746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L1745-L1746) · [Before (L20384-L20389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L20384-L20389)

```diff
-       if (!OO) {
-         if (kO) throw new Error(LO);
-         var EO = "function" === typeof yO ? yO() : yO,
-           zO = EO ? "".concat(LO, ": ").concat(EO) : LO;
-         throw new Error(zO)
-       }
+       const FD = DD.reduce(((DD, JD) => DD + JD[5]), 0);
+       return 0 === FD ? 0 === DD.length ? 0 : Math.round(100 / DD.length) : Math.round(DD[JD][5] / FD * 100)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/147.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/147.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05)

#### 1. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/147.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/147.js#L2)

```diff
- export const ids = [147, 711];
+ export const ids = [90, 147];
```

#### 2. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L4-L5` → after: `L4-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L4-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/147.js#L4-L27) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/147.js#L4-L5)

```diff
-   7446: (OO, yO, EO) => {
-     var kO = EO(7449);
+   42408: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => BD,
+       d: () => qD,
+       e: () => nD,
+       f: () => GD,
+       j: () => fD
+     });
+     var kD = FD(66),
+       sD = FD(84),
+       UD = FD(3945),
+       xD = FD(41990),
+       dD = FD(12054),
+       uD = FD(2711),
+       pD = FD(4764),
+       zD = FD(1633),
+ ... (8 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L7` → after: `L29-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L29-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/147.js#L29-L31) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/147.js#L7)

```diff
-     function LO() {}
+     function LD() {
+       return null === uD.gameBridge.untilState("players") ? uD.gameBridge.latest("players") : null
+     }
```

#### 4. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L9-L14` → after: `L33-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L33-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/147.js#L33-L478) · [Before (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/147.js#L9-L14)

```diff
-     function zO() {}
-     zO.resetWarningCache = LO, OO.exports = function() {
-       function OO(OO, yO, EO, LO, zO, nO) {
-         if (nO !== kO) {
-           var dO = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
-           throw dO.name = "Invariant Violation", dO
+     function SD(DD) {
+       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : LD();
+       if ("all" === DD || uD.gameBridge.latest("connectedGame").replay) return GD.map((DD => {
+         let [JD] = DD;
+         return JD
+       }));
+       if (null === JD) return [];
+       const FD = new Set;
+       for (const UD of JD.ids) {
+         var kD, sD;
+         FD.add(null === (kD = JD.byId[UD]) || void 0 === kD || null === (sD = kD.cosmetics) || void 0 === sD ? void 0 : sD.profileEffect)
+       }
+       return GD.flatMap((DD => {
+         let [JD] = DD;
+         return FD.has(JD) ? [JD] : []
+       }))
+ ... (430 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L18-L19` → after: `L626-L865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L626-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/147.js#L626-L865) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/147.js#L18-L19)

```diff
-       function yO() {
-         return OO
+     function cD() {
+       return (0, zD.jsx)("svg", {
+         className: "TouchHand",
+         viewBox: "0 0 64 64",
+         "aria-hidden": !0,
+         children: (0, zD.jsx)("path", {
+           d: "M24 6c3 0 5 2 5 5v17l2-1c0-3 2-5 5-5s5 2 5 5l2-1c1-2 3-3 5-3 3 0 5 2 5 5l1 0c3 0 5 2 5 5v9c0 11-8 20-19 20h-4c-7 0-12-3-16-9L8 39c-2-3-1-6 2-7 2-1 5 0 6 2l3 4V11c0-3 2-5 5-5z",
+           strokeWidth: "3",
+           strokeLinejoin: "round"
+         })
+       })
+     }
+     const CD = (0, sD.memo)((function() {
+       const {
+         t: DD
+       } = (0, qD.I)(), JD = (0, LD.l)(), [FD, kD] = (0, sD.useState)((() => !nD.h.getItem(ID))), UD = (0, sD.useRef)(0);
+ ... (224 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L21-L74` → after: `L867-L1555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L867-L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/147.js#L867-L1555) · [Before (L21-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/147.js#L21-L74)

```diff
-       OO.isRequired = OO;
-       var EO = {
-         array: OO,
-         bigint: OO,
-         bool: OO,
-         func: OO,
-         number: OO,
-         object: OO,
-         string: OO,
-         symbol: OO,
-         any: OO,
-         arrayOf: yO,
-         element: OO,
-         elementType: OO,
-         instanceOf: yO,
-         node: OO,
- ... (38 more removed lines; see GitHub link above)
+       componentDidMount() {
+         this.sub = eD.h.subscribe("TopRightHelper", (DD => {
+           this.showQueue.push(DD), this.setState({
+             showQueue: this.showQueue
+           })
+         }))
+       }
+       componentWillUnmount() {
+         eD.h.unsubscribe(this.sub), clearTimeout(this.slideOutTimeout), clearTimeout(this.hidingMessageTimeout)
+       }
+       componentDidUpdate(DD, JD) {
+         this.justShowed && (this.justShowed = !1, this.setState({
+           currState: "slideIn"
+         }), this.slideOutTimeout = setTimeout((() => {
+           this.setState({
+             currState: "slideOut"
+ ... (673 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L76` → after: `L1557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R1557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L1557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/147.js#L1557) · [Before (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/147.js#L76)

```diff
-               yO(BO.V)
+               sD || (null !== pD ? eD.h.zj(bJ.k, pD) : UD && jJ.d.openPage(lD.n.SHOP))
```

#### 8. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L78` → after: `L1559-L1800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R1559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L1559-L1800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/147.js#L1559-L1800) · [Before (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/147.js#L78)

```diff
-             children: OO("shaderPackListing:backToPacks")
+             showTouchTutorialPubSubId: "showShopTouchTutorial",
+             showRedDotPubSubId: "showShopIconRedDot",
+             goldDot: null !== (FD = null === uD || void 0 === uD ? void 0 : uD.goldDot) && void 0 !== FD ? FD : null,
+             touchIconPosition: "topleft"
+           })
+         })
+       }));
+ 
+     function lJ(DD) {
+       let {
+         player: JD
+       } = DD;
+       return JD.some((DD => null !== DD && PD.ed.includes(DD.name)))
+     }
+ 
+     function OJ(DD) {
+ ... (226 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L80-L87` → after: `L1802-L1852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R1802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L1802-L1852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/147.js#L1802-L1852) · [Before (L80-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/147.js#L80-L87)

```diff
-         }), (0, HO.jsx)("h1", {
-           className: "ShaderPackPublishTitle",
-           children: OO("shaderPackListing:publishTitle")
-         }), (0, HO.jsx)(nO.ShaderPackPublishForm, {
-           existing: null,
-           onPublished: OO => {
-             yO((0, BO._)(OO.packId), {
-               replace: !0
+         };
+         sD();
+         const UD = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(sD);
+         null === UD || void 0 === UD || UD.observe(null !== (DD = kD.closest(".Chat")) && void 0 !== DD ? DD : kD);
+         const xD = (0, rJ.r)(sD);
+         return () => {
+           null === UD || void 0 === UD || UD.disconnect(), xD()
+         }
+       }), [JD]);
+       const yD = kD > performance.now();
+       return (0, zD.jsxs)("div", {
+         ref: pD,
+         className: "QuickChat",
+         children: [(0, zD.jsx)("button", {
+           type: "button",
+           className: xD()("QuickChatIconWrapper SmallTextLight", {
+ ... (35 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L89` → after: `L1854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R1854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L1854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/147.js#L1854) · [Before (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/147.js#L89)

```diff
-           }
+           }, CF.g[JD])))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/148.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/148.js` (27 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162)

#### 1. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L4` → after: `L4-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L4-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/148.js#L4-L22) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/148.js#L4)

```diff
-   9236: (OO, yO, EO) => {
+   41935: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => GD
+     });
+     var kD = FD(1530),
+       sD = FD(66),
+       UD = FD(84),
+       xD = FD(1447),
+       dD = FD(1319),
+       uD = FD.n(dD),
+       pD = FD(2481),
+       zD = FD(1788),
+       jD = FD(1536),
+       tD = FD(1902),
+       eD = FD(2192),
+       yD = FD(1896),
+ ... (3 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L6-L10` → after: `L24-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L24-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/148.js#L24-L111) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/148.js#L6-L10)

```diff
-       return kO = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(OO) {
-         return typeof OO
-       } : function(OO) {
-         return OO && "function" == typeof Symbol && OO.constructor === Symbol && OO !== Symbol.prototype ? "symbol" : typeof OO
-       }, kO(OO)
+       let {
+         className: JD,
+         triggerElementRef: FD,
+         options: dD
+       } = DD;
+       const {
+         t: GD
+       } = (0, xD.I)(), [BD, LD] = (0, sD.useState)(!1), [SD, fD] = (0, sD.useState)({
+         x: 0,
+         y: 0
+       }), nD = (0, sD.useRef)(null);
+       (0, sD.useEffect)((() => {
+         let DD = null;
+         const JD = JD => {
+             DD = {
+               x: JD.clientX,
+ ... (72 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L12-L35` → after: `L113-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L113-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/148.js#L113-L126) · [Before (L12-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/148.js#L12-L35)

```diff
-     Object.defineProperty(yO, "__esModule", {
-       value: !0
-     }), yO.default = void 0;
-     var LO = hO(EO(1230)),
-       zO = function(OO, yO) {
-         if (!yO && OO && OO.__esModule) return OO;
-         if (null === OO || "object" !== kO(OO) && "function" !== typeof OO) return {
-           default: OO
-         };
-         var EO = QO(yO);
-         if (EO && EO.has(OO)) return EO.get(OO);
-         var LO = {},
-           zO = Object.defineProperty && Object.getOwnPropertyDescriptor;
-         for (var nO in OO)
-           if ("default" !== nO && Object.prototype.hasOwnProperty.call(OO, nO)) {
-             var dO = zO ? Object.getOwnPropertyDescriptor(OO, nO) : null;
- ... (8 more removed lines; see GitHub link above)
+   },
+   41944: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => jD
+     });
+     var kD = FD(2742),
+       sD = FD(4173),
+       UD = FD(41951),
+       xD = FD(41959);
+     const dD = {
+       kick: "lobbyManageEntry:kicked",
+       ban: "lobbyManageEntry:banned",
+       unban: "lobbyManageEntry:unbanned"
+     };
```

#### 4. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L37-L43` → after: `L128-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L128-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/148.js#L128-L146) · [Before (L37-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/148.js#L37-L43)

```diff
-     function QO(OO) {
-       if ("function" !== typeof WeakMap) return null;
-       var yO = new WeakMap,
-         EO = new WeakMap;
-       return (QO = function(OO) {
-         return OO ? EO : yO
-       })(OO)
+     function uD(DD, JD) {
+       return async () => function(DD, JD, FD) {
+         return null === JD ? {
+           message: {
+             key: "lobbyManageEntry:noAnswer"
+           },
+           next: null
+         } : JD.ok ? {
+           message: {
+             key: dD[DD.type]
+           },
+           next: FD
+         } : {
+           message: {
+             fromServer: JD.message
+           },
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L47-L48` → after: `L150-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L150-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/148.js#L150-L179) · [Before (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/148.js#L47-L48)

```diff
-       return OO && OO.__esModule ? OO : {
-         default: OO
+       return {
+         kind: "act",
+         icon: "gavel",
+         text: "lobbyManageEntry:ban",
+         destructive: !0,
+         confirm: "lobbyManageEntry:banConfirm",
+         analyticsClick: {
+           id: "lobby_manage.ban",
+           value: "profile_card"
+         },
+         run: uD({
+           type: "ban",
+           name: DD
+         }, (() => function(DD) {
+           return {
+             kind: "act",
+ ... (14 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L53-L77` → after: `L184-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L184-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/148.js#L184-L279) · [Before (L53-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/148.js#L53-L77)

```diff
-       var EO = "undefined" !== typeof Symbol && OO[Symbol.iterator] || OO["@@iterator"];
-       if (!EO) {
-         if (Array.isArray(OO) || (EO = function(OO, yO) {
-             if (!OO) return;
-             if ("string" === typeof OO) return tO(OO, yO);
-             var EO = Object.prototype.toString.call(OO).slice(8, -1);
-             "Object" === EO && OO.constructor && (EO = OO.constructor.name);
-             if ("Map" === EO || "Set" === EO) return Array.from(OO);
-             if ("Arguments" === EO || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(EO)) return tO(OO, yO)
-           }(OO)) || yO && OO && "number" === typeof OO.length) {
-           EO && (OO = EO);
-           var kO = 0,
-             LO = function() {};
-           return {
-             s: LO,
-             n: function() {
- ... (9 more removed lines; see GitHub link above)
+       if (null === DD) return [];
+       const FD = [],
+         kD = function(DD, JD) {
+           var FD, kD;
+           return null !== (FD = null !== (kD = DD.here.find((DD => DD.name === JD))) && void 0 !== kD ? kD : DD.away.find((DD => DD.name === JD))) && void 0 !== FD ? FD : null
+         }(DD, JD);
+       var UD, dD;
+       null !== kD && void 0 !== kD && kD.can.kick && FD.push((UD = JD, dD = kD.can.ban, {
+         kind: "act",
+         icon: "person-falling-burst",
+         text: "lobbyManageEntry:kick",
+         destructive: !1,
+         confirm: null,
+         analyticsClick: {
+           id: "lobby_manage.kick",
+           value: "profile_card"
+ ... (80 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L79-L80` → after: `L281-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L281-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/148.js#L281-L304) · [Before (L79-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/148.js#L79-L80)

```diff
-             f: LO
-           }
+             UD = (null !== (kD = this.pending.get(JD)) && void 0 !== kD ? kD : 1) - 1;
+           UD > 0 ? this.pending.set(JD, UD) : this.pending.delete(JD);
+           const xD = !sD.ok || sD.message.length > 0 ? sD.message : null === FD ? null : [FD];
+           return null !== xD && this.statuses.set(JD, {
+             ok: sD.ok,
+             text: xD,
+             until: Date.now() + 4e3
+           }), this.onChange(), sD
+         }))
+       }
+       show(DD, JD) {
+         this.statuses.set(DD, {
+           ...JD,
+           until: Date.now() + 4e3
+         }), this.onChange()
+       }
+ ... (8 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L82` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/148.js#L306) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/148.js#L82)

```diff
-         throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+         return DD
```

#### 9. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L84-L102` → after: `L308-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L308-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/148.js#L308-L312) · [Before (L84-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/148.js#L84-L102)

```diff
-       var zO, nO = !0,
-         dO = !1;
-       return {
-         s: function() {
-           EO = EO.call(OO)
-         },
-         n: function() {
-           var OO = EO.next();
-           return nO = OO.done, OO
-         },
-         e: function(OO) {
-           dO = !0, zO = OO
-         },
-         f: function() {
-           try {
-             nO || null == EO.return || EO.return()
- ... (3 more removed lines; see GitHub link above)
+       statusOf(DD, JD) {
+         const FD = this.statuses.get(DD);
+         return !FD || FD.until <= JD ? null : {
+           ok: FD.ok,
+           text: FD.text
```

#### 10. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L107-L110` → after: `L332-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L332-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/148.js#L332-L336) · [Before (L107-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/148.js#L107-L110)

```diff
-     function tO(OO, yO) {
-       (null == yO || yO > OO.length) && (yO = OO.length);
-       for (var EO = 0, kO = new Array(yO); EO < yO; EO++) kO[EO] = OO[EO];
-       return kO
+     function sD(DD, JD, FD) {
+       const kD = DD.filter((DD => DD.name !== JD)),
+         sD = kD.filter((DD => "none" === DD.role)).sort(((DD, JD) => JD.at - DD.at)),
+         UD = kD.filter((DD => "none" !== DD.role)).sort(((DD, JD) => FD.indexOf(DD.role) - FD.indexOf(JD.role) || JD.at - DD.at));
+       return [...DD.some((DD => DD.name === JD)) && null !== JD ? [JD] : [], ...[...sD, ...UD].map((DD => DD.name))]
```

#### 11. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L114-L116` → after: `L340-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L340-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/148.js#L340-L345) · [Before (L114-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/148.js#L114-L116)

```diff
-       for (var EO = 0; EO < yO.length; EO++) {
-         var kO = yO[EO];
-         kO.enumerable = kO.enumerable || !1, kO.configurable = !0, "value" in kO && (kO.writable = !0), Object.defineProperty(OO, kO.key, kO)
+       const FD = DD.banned.map((DD => DD.name)),
+         kD = new Set(FD);
+       return {
+         here: sD(DD.here, JD, DD.roles.map((DD => DD.role))),
+         away: DD.away.filter((DD => !kD.has(DD.name))).map((DD => DD.name)),
+         banned: FD
```

#### 12. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L120-L123` → after: `L349-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L349-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/148.js#L349-L361) · [Before (L120-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/148.js#L120-L123)

```diff
-     function wO(OO, yO) {
-       return wO = Object.setPrototypeOf || function(OO, yO) {
-         return OO.__proto__ = yO, OO
-       }, wO(OO, yO)
+     function xD(DD, JD, FD) {
+       const kD = new Set([...DD.here, ...DD.away, ...DD.banned]),
+         sD = UD(JD, FD),
+         xD = JD => {
+           const FD = sD[JD].filter((DD => !kD.has(DD)));
+           for (const DD of FD) kD.add(DD);
+           return [...DD[JD], ...FD]
+         };
+       return {
+         here: xD("here"),
+         away: xD("away"),
+         banned: xD("banned")
+       }
```

#### 13. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L126-L147` → after: `L364-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L364-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/148.js#L364-L380) · [Before (L126-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/148.js#L126-L147)

```diff
-     function bO(OO) {
-       var yO = function() {
-         if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
-         if (Reflect.construct.sham) return !1;
-         if ("function" === typeof Proxy) return !0;
-         try {
-           return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
-         } catch (OO) {
-           return !1
-         }
-       }();
-       return function() {
-         var EO, LO = UO(OO);
-         if (yO) {
-           var zO = UO(this).constructor;
-           EO = Reflect.construct(LO, arguments, zO)
- ... (6 more removed lines; see GitHub link above)
+     function dD(DD, JD) {
+       const FD = DD.here.find((DD => DD.name === JD));
+       if (FD) return {
+         section: "here",
+         player: FD
+       };
+       const kD = DD.banned.find((DD => DD.name === JD));
+       if (kD) return {
+         section: "banned",
+         bannedAt: kD.at
+       };
+       const sD = DD.away.find((DD => DD.name === JD));
+       return sD ? {
+         section: "away",
+         player: sD
+       } : {
+ ... (1 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L152-L153` → after: `L393-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L393-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/148.js#L393-L394) · [Before (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/148.js#L152-L153)

```diff
-       if (void 0 === OO) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
-       return OO
+       const JD = DD.can.roles.filter((JD => "none" !== JD || "none" !== DD.role));
+       return JD.some((JD => JD !== DD.role)) ? JD : []
```

#### 15. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L156-L159` → after: `L397-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L397-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/148.js#L397-L413) · [Before (L156-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/148.js#L156-L159)

```diff
-     function UO(OO) {
-       return UO = Object.setPrototypeOf ? Object.getPrototypeOf : function(OO) {
-         return OO.__proto__ || Object.getPrototypeOf(OO)
-       }, UO(OO)
+     function zD(DD, JD) {
+       if ("banned" === DD.section) return {
+         ...uD,
+         unban: !0
+       };
+       if ("gone" === DD.section) return uD;
+       const {
+         player: FD
+       } = DD, kD = "here" === DD.section, sD = pD(FD), UD = kD && JD && null !== FD.gamemode && FD.can.gamemode;
+       return {
+         gamemode: UD,
+         roles: sD,
+         fixedRole: 0 !== sD.length || "none" === FD.role && !UD ? null : FD.role,
+         kick: kD && FD.can.kick,
+         ban: FD.can.ban,
+         unban: !1
+ ... (1 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L162-L168` → after: `L416-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L416-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/148.js#L416-L417) · [Before (L162-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/148.js#L162-L168)

```diff
-     function RO(OO, yO, EO) {
-       return yO in OO ? Object.defineProperty(OO, yO, {
-         value: EO,
-         enumerable: !0,
-         configurable: !0,
-         writable: !0
-       }) : OO[yO] = EO, OO
+     function jD(DD, JD) {
+       return DD.here.filter((DD => DD.name !== JD && "none" === DD.role && DD.can.kick)).length
```

#### 17. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L459-L465` → after: `L420-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L420-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/148.js#L420-L450) · [Before (L459-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/148.js#L459-L465)

```diff
-   9249: (OO, yO) => {
-     Object.defineProperty(yO, "__esModule", {
-       value: !0
-     }), yO.capitalize = function(OO) {
-       return OO.charAt(0).toUpperCase() + OO.substr(1)
-     }, yO.clamp = function(OO, yO, EO) {
-       return Math.min(Math.max(OO, yO), EO)
+   7663: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => dD
+     });
+     var kD = FD(66),
+       sD = FD(1319),
+       UD = FD.n(sD),
+       xD = FD(1349);
+ 
+     function dD(DD) {
+       let {
+         columns: JD,
+         rows: FD,
+         getRowKey: sD,
+         renderRow: dD,
+         className: uD
+ ... (15 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L468-L480` → after: `L453-L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L453-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/148.js#L453-L458) · [Before (L468-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/148.js#L468-L480)

```diff
-   7446: (OO, yO, EO) => {
-     var kO = EO(7449);
- 
-     function LO() {}
- 
-     function zO() {}
-     zO.resetWarningCache = LO, OO.exports = function() {
-       function OO(OO, yO, EO, LO, zO, nO) {
-         if (nO !== kO) {
-           var dO = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
-           throw dO.name = "Invariant Violation", dO
-         }
-       }
+   42447: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => UD
+     });
+     var kD = FD(66),
+       sD = FD(4150);
```

#### 19. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L482-L509` → after: `L460-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L460-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/148.js#L460-L473) · [Before (L482-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/148.js#L482-L509)

```diff
-       function yO() {
-         return OO
-       }
-       OO.isRequired = OO;
-       var EO = {
-         array: OO,
-         bigint: OO,
-         bool: OO,
-         func: OO,
-         number: OO,
-         object: OO,
-         string: OO,
-         symbol: OO,
-         any: OO,
-         arrayOf: yO,
-         element: OO,
- ... (12 more removed lines; see GitHub link above)
+     function UD() {
+       const DD = (0, sD.n)("lobbyLeaderboardInfo");
+       return (0, kD.useMemo)((() => function(DD) {
+         if (null === DD) return null;
+         const JD = Object.entries(DD),
+           FD = JD.filter((DD => {
+             let [, JD] = DD;
+             return void 0 !== JD
+           }));
+         if (FD.length === JD.length) return DD;
+         const kD = Object.fromEntries(FD),
+           sD = Object.keys(DD).filter((DD => !Object.hasOwn(kD, DD)));
+         return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${sD.join(", ")}`), kD
+       }(DD)), [DD])
```

#### 20. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L512-L518` → after: `L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/148.js#L476) · [Before (L512-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/148.js#L512-L518)

```diff
-   7444: (OO, yO, EO) => {
-     OO.exports = EO(7446)()
-   },
-   7449: OO => {
-     OO.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
-   },
-   9242: (OO, yO, EO) => {
+   45798: (DD, JD, FD) => {
```

#### 21. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L520` → after: `L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/148.js#L478) · [Before (L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/148.js#L520)

```diff
-       default: () => GO
+       LegacyLobbyLeaderboard: () => cD
```

#### 22. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L522-L582` → after: `L480-L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L480-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/148.js#L480-L526) · [Before (L522-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/148.js#L522-L582)

```diff
-     var kO = function() {
-         if ("undefined" !== typeof Map) return Map;
- 
-         function OO(OO, yO) {
-           var EO = -1;
-           return OO.some((function(OO, kO) {
-             return OO[0] === yO && (EO = kO, !0)
-           })), EO
-         }
-         return function() {
-           function yO() {
-             this.__entries__ = []
-           }
-           return Object.defineProperty(yO.prototype, "size", {
-             get: function() {
-               return this.__entries__.length
- ... (45 more removed lines; see GitHub link above)
+     var kD = FD(66),
+       sD = FD(42447),
+       UD = FD(2677),
+       xD = FD(702),
+       dD = FD(22),
+       uD = FD(1319),
+       pD = FD.n(uD),
+       zD = FD(41935),
+       jD = FD(4731),
+       tD = FD(5348),
+       eD = FD(4754),
+       yD = FD(4738),
+       hD = FD(6373),
+       rD = FD(41944),
+       GD = FD(18),
+       BD = FD(2779),
+ ... (31 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L584-L586` → after: `L528-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L528-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/148.js#L528-L546) · [Before (L584-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/148.js#L584-L586)

```diff
- 
-             function dO() {
-               nO(zO)
+             const eD = Object.keys(DD);
+             eD.sort(((JD, FD) => DD[JD].sortPriority - DD[FD].sortPriority)), kD.sort(((JD, FD) => {
+               if (!pD[JD] || !pD[FD]) return 0;
+               for (const kD of eD) {
+                 const sD = pD[JD][kD],
+                   UD = pD[FD][kD];
+                 let xD = 0;
+                 if ("string" == typeof sD && "string" == typeof UD ? xD = sD.localeCompare(UD) : "number" == typeof sD && "number" == typeof UD ? xD = sD - UD : "number" == typeof sD && "string" == typeof UD ? xD = 1 : "string" == typeof sD && "number" == typeof UD && (xD = -1),  … [truncated]
+               }
+               return 0
+             }));
+             for (const DD of kD) {
+               var yD, hD, rD;
+               const {
+                 name: kD,
+                 ranks: sD,
+ ... (3 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L589-L595` → after: `L549-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L549-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/148.js#L549-L570) · [Before (L589-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/148.js#L589-L595)

```diff
-             function BO() {
-               var OO = Date.now();
-               if (EO) {
-                 if (OO - LO < 2) return;
-                 kO = !0
-               } else EO = !0, kO = !1, setTimeout(dO, yO);
-               LO = OO
+             function GD(DD, FD) {
+               if (pD[DD] && void 0 !== pD[DD][FD]) {
+                 if ("name" === FD) {
+                   const {
+                     name: kD,
+                     cosmetics: sD
+                   } = JD.byId[DD];
+                   return (0, ID.jsxs)("div", {
+                     className: "PlayerPfpAndName",
+                     children: [sD && (0, ID.jsx)(LD.b, {
+                       cosmetics: sD
+                     }), " ", (0, ID.jsx)(UD.d, {
+                       text: pD[DD][FD],
+                       friendBadgeFor: (0, BD.g)(kD, dD) ? kD : void 0
+                     })]
+                   })
+ ... (6 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L597-L660` → after: `L572-L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L572-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/148.js#L572-L608) · [Before (L597-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/148.js#L597-L660)

```diff
-             return BO
-           }(this.refresh.bind(this), 20)
-         }
-         return OO.prototype.addObserver = function(OO) {
-           ~this.observers_.indexOf(OO) || this.observers_.push(OO), this.connected_ || this.connect_()
-         }, OO.prototype.removeObserver = function(OO) {
-           var yO = this.observers_,
-             EO = yO.indexOf(OO);
-           ~EO && yO.splice(EO, 1), !yO.length && this.connected_ && this.disconnect_()
-         }, OO.prototype.refresh = function() {
-           this.updateObservers_() && this.refresh()
-         }, OO.prototype.updateObservers_ = function() {
-           var OO = this.observers_.filter((function(OO) {
-             return OO.gatherActive(), OO.hasActive()
-           }));
-           return OO.forEach((function(OO) {
- ... (48 more removed lines; see GitHub link above)
+             const nD = Object.keys(DD).filter((JD => !0 !== DD[JD].hidden)).map((JD => {
+               var FD;
+               return {
+                 key: JD,
+                 header: (0, ID.jsx)("div", {
+                   className: "LobbyLeaderboardHeaderText",
+                   children: (0, ID.jsx)(UD.d, {
+                     text: null !== (FD = DD[JD].displayName) && void 0 !== FD ? FD : ""
+                   })
+                 })
+               }
+             }));
+             return (0, ID.jsx)("div", {
+               ref: uD,
+               className: "LegacyLobbyLeaderboard",
+               children: (0, ID.jsx)(fD.b, {
+ ... (21 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L663-L671` → after: `L611-L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L611-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/148.js#L611-L633) · [Before (L663-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/148.js#L663-L671)

```diff
-       var yO = OO.clientWidth,
-         EO = OO.clientHeight;
-       if (!yO && !EO) return VO;
-       var kO = hO(OO).getComputedStyle(OO),
-         LO = function(OO) {
-           for (var yO = {}, EO = 0, kO = ["top", "right", "bottom", "left"]; EO < kO.length; EO++) {
-             var LO = kO[EO],
-               zO = OO["padding-" + LO];
-             yO[LO] = tO(zO)
+       let {
+         playerId: JD,
+         playerName: FD,
+         isOtherPlayer: sD,
+         opensProfileCard: UD,
+         lobbyLeaderboardInfo: xD,
+         getPlayerValue: uD,
+         playerColors: BD
+       } = DD;
+       const LD = (0, kD.useRef)(null);
+       (0, kD.useEffect)((() => () => {
+         jD.c.closeIfOwner(LD)
+       }), []);
+       const SD = {
+           icon: "flag",
+           text: "Report",
+ ... (7 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L673-L707` → after: `L635-L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L635-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/148.js#L635-L683) · [Before (L673-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/148.js#L673-L707)

```diff
-           return yO
-         }(kO),
-         zO = LO.left + LO.right,
-         nO = LO.top + LO.bottom,
-         dO = tO(kO.width),
-         BO = tO(kO.height);
-       if ("border-box" === kO.boxSizing && (Math.round(dO + zO) !== yO && (dO -= gO(kO, "left", "right") + zO), Math.round(BO + nO) !== EO && (BO -= gO(kO, "top", "bottom") + nO)), ! function(OO) {
-           return OO === hO(OO).document.documentElement
-         }(OO)) {
-         var HO = Math.round(dO + zO) - yO,
-           QO = Math.round(BO + nO) - EO;
-         1 !== Math.abs(HO) && (dO -= HO), 1 !== Math.abs(QO) && (BO -= QO)
-       }
-       return UO(LO.left, LO.top, dO, BO)
-     }
-     var bO = "undefined" !== typeof SVGGraphicsElement ? function(OO) {
- ... (19 more removed lines; see GitHub link above)
+         },
+         fD = () => ({
+           ...(0, tD.f)(JD, FD),
+           showLocation: !1,
+           status: null,
+           extraActions: [SD],
+           moderationActions: null === FD ? [] : (0, rD.b)(FD),
+           friendRequestSource: "leaderboard"
+         });
+       return (0, ID.jsxs)("tr", {
+         ref: LD,
+         "data-pad-focusable": UD || void 0,
+         [jD.f]: UD || void 0,
+         onClick: UD ? () => {
+           var DD;
+           jD.c.toggle(LD, {
+ ... (33 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/149.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/149.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353)

#### 1. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L5-L18` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/149.js#L4-L8) · [Before (L5-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/149.js#L5-L18)

```diff
-   40551: (OO, yO) => {
-     var EO = "anchor",
-       kO = [9875],
-       LO = "f13d",
-       zO = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
-     yO.e = {
-       prefix: "fas",
-       iconName: EO,
-       icon: [576, 512, kO, LO, zO]
-     }, yO.h = yO.e
-   },
-   9562: (OO, yO) => {
-     Object.defineProperty(yO, "__esModule", {
-       value: !0
+   7679: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => tD,
+       g: () => jD,
+       j: () => eD
```

#### 2. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L20-L116` → after: `L10-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L10-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/149.js#L10-L104) · [Before (L20-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/149.js#L20-L116)

```diff
-     var EO = "bolt",
-       kO = [9889, "zap"],
-       LO = "f0e7",
-       zO = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
-     yO.definition = {
-       prefix: "fas",
-       iconName: EO,
-       icon: [448, 512, kO, LO, zO]
-     }, yO.faBolt = yO.definition, yO.prefix = "fas", yO.iconName = EO, yO.width = 448, yO.height = 512, yO.ligatures = kO, yO.unicode = LO, yO.svgPathData = zO, yO.aliases = kO
-   },
-   9632: (OO, yO) => {
-     var EO = "circle",
-       kO = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
-       LO = "f111",
-       zO = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
-     yO.e = {
- ... (81 more removed lines; see GitHub link above)
+     var kD = FD(1530),
+       sD = (FD(7683), FD(1447)),
+       UD = FD(1319),
+       xD = FD.n(UD),
+       dD = FD(1761),
+       uD = (FD(66), FD(6565)),
+       pD = FD(1788),
+       zD = FD(1349);
+ 
+     function jD(DD) {
+       let {
+         children: JD,
+         label: FD,
+         className: UD,
+         circleInfoText: uD,
+         disabled: jD,
+ ... (79 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L118-L120` → after: `L106-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L106-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/149.js#L106-L108) · [Before (L118-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/149.js#L118-L120)

```diff
-   9403: (OO, yO) => {
-     Object.defineProperty(yO, "__esModule", {
-       value: !0
+   7691: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => zD
```

#### 4. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L122-L173` → after: `L110-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L110-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/149.js#L110-L209) · [Before (L122-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/149.js#L122-L173)

```diff
-     var EO = "plus",
-       kO = [10133, 61543, "add"],
-       LO = "M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z";
-     yO.definition = {
-       prefix: "fas",
-       iconName: EO,
-       icon: [448, 512, kO, "2b", LO]
-     }, yO.faPlus = yO.definition, yO.prefix = "fas", yO.iconName = EO, yO.width = 448, yO.height = 512, yO.ligatures = kO, yO.unicode = "2b", yO.svgPathData = LO, yO.aliases = kO
-   },
-   10582: (OO, yO) => {
-     var EO = "snowflake",
-       kO = [10052, 10054],
-       LO = "f2dc",
-       zO = "M288.2 0c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 62.1-15-15c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l49 49 0 70.6-61.2-35.3-17.9-66.9c-3.4-12.8-16.6-20.4-29.4-17S95.3 98 98.7 110.8l5.5 20.5-53.7-31C35.2 91.5 15.6 96.7 6.8 112s-3.6 34.9 11.7 43.7l53.7 31-20.5 5.5c-12.8  … [truncated]
-     yO.e = {
-       prefix: "fas",
- ... (36 more removed lines; see GitHub link above)
+     var kD = FD(1319),
+       sD = FD.n(kD),
+       UD = FD(6837),
+       xD = FD(1447),
+       dD = FD(1530),
+       uD = FD(1349);
+     const pD = [...UD.i, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
+ 
+     function zD(DD) {
+       const {
+         disabled: JD,
+         hideWrapper: FD
+       } = DD, {
+         t: kD
+       } = (0, xD.I)(), sD = (DD.advancedMode ? pD.map((JD => [JD, DD.callbacks[JD]])) : UD.i.map((JD => [JD, DD.callbacks[JD]]))).map((DD => {
+         let [FD, kD] = DD;
+ ... (84 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L175-L183` → after: `L211-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L211-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/149.js#L211-L254) · [Before (L175-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/149.js#L175-L183)

```diff
-   40592: (OO, yO) => {
-     var EO = [9728],
-       kO = "f185",
-       LO = "M288-32c8.4 0 16.3 4.4 20.6 11.7L364.1 72.3 468.9 46c8.2-2 16.9 .4 22.8 6.3S500 67 498 75.1l-26.3 104.7 92.7 55.5c7.2 4.3 11.7 12.2 11.7 20.6s-4.4 16.3-11.7 20.6L471.7 332.1 498 436.8c2 8.2-.4 16.9-6.3 22.8S477 468 468.9 466l-104.7-26.3-55.5 92.7c-4.3 7.2-12.2 11.7-20 … [truncated]
-     yO.c = {
-       prefix: "fas",
-       iconName: "sun",
-       icon: [576, 512, EO, kO, LO]
-     }, yO.f = yO.c
+   7708: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => pD
+     });
+     var kD = FD(1319),
+       sD = FD.n(kD),
+       UD = FD(1447),
+       xD = FD(1788),
+       dD = FD(1349);
+ 
+     function uD(DD) {
+       let {
+         textKey: JD,
+         allowed: FD
+       } = DD;
+       const {
+ ... (28 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L185-L194` → after: `L256-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L256-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/149.js#L256-L379) · [Before (L185-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/149.js#L185-L194)

```diff
-   40597: (OO, yO) => {
-     var EO = "triangle",
-       kO = [9650],
-       LO = "f2ec",
-       zO = "M291.2 21C284.2 8.1 270.7 0 256 0s-28.2 8.1-35.2 21L4.8 421c-6.7 12.4-6.4 27.4 .8 39.5S25.9 480 40 480l432 0c14.1 0 27.1-7.4 34.4-19.5s7.5-27.1 .8-39.5L291.2 21z";
-     yO.e = {
-       prefix: "fas",
-       iconName: EO,
-       icon: [512, 512, kO, LO, zO]
-     }, yO.i = yO.e
+   7699: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => SD,
+       c: () => fD
+     });
+     var kD = FD(66),
+       sD = FD(1319),
+       UD = FD.n(sD),
+       xD = FD(84),
+       dD = FD(3864),
+       uD = FD(1447),
+       pD = FD(7679),
+       zD = FD(1788),
+       jD = FD(1755),
+       tD = FD(1862),
+       eD = FD(6797),
+ ... (108 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L196` → after: `L381-L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L381-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/149.js#L381-L487) · [Before (L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/149.js#L196)

```diff
-   41178: (OO, yO) => {
+   7673: (DD, JD, FD) => {
+     FD.d(JD, {
+       j: () => nJ,
+       e: () => fJ,
+       h: () => SJ,
+       l: () => qJ
+     });
+     var kD = FD(66),
+       sD = FD(1748),
+       UD = FD(1862),
+       xD = FD(2204),
+       dD = FD(1447),
+       uD = FD(1875),
+       pD = FD(1761),
+       zD = FD(1788),
+       jD = FD(409),
+ ... (91 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L198-L200` → after: `L489-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L489-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/149.js#L489-L715) · [Before (L198-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/149.js#L198-L200)

```diff
-       if (OO && "object" === typeof OO) {
-         var yO = OO.which || OO.keyCode || OO.charCode;
-         yO && (OO = yO)
+       var JD, FD;
+       let {
+         schematicData: kD,
+         updateSchematicData: sD,
+         publishFormEnabled: UD,
+         formEnabled: xD
+       } = DD;
+       const {
+         t: uD
+       } = (0, dD.I)(), pD = !UD, zD = {
+         tpRequests: {
+           isEnabled: () => !kD.disableTpRequests,
+           pI: DD => sD("disableTpRequests", !DD)
+         },
+         spawnProtection: {
+           isEnabled: () => !kD.disableSpawnProtection,
+ ... (211 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L202-L215` → after: `L717-L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L717-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/149.js#L717-L745) · [Before (L202-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/149.js#L202-L215)

```diff
-       if ("number" === typeof OO) return nO[OO];
-       var EO, zO = String(OO);
-       return (EO = kO[zO.toLowerCase()]) ? EO : (EO = LO[zO.toLowerCase()]) || (1 === zO.length ? zO.charCodeAt(0) : void 0)
-     }
-     EO.isEventKey = function(OO, yO) {
-       if (OO && "object" === typeof OO) {
-         var EO = OO.which || OO.keyCode || OO.charCode;
-         if (null === EO || void 0 === EO) return !1;
-         if ("string" === typeof yO) {
-           var zO;
-           if (zO = kO[yO.toLowerCase()]) return zO === EO;
-           if (zO = LO[yO.toLowerCase()]) return zO === EO
-         } else if ("number" === typeof yO) return yO === EO;
-         return !1
+     }
+     async function WD(DD) {
+       const JD = await
+       function(DD) {
+         return new Promise(((JD, FD) => {
+           const kD = new FileReader;
+           kD.onload = () => JD(kD.result), kD.onerror = () => {
+             var DD;
+             return FD(null !== (DD = kD.error) && void 0 !== DD ? DD : new Error("Couldn't read the file"))
+           }, kD.readAsDataURL(DD)
+         }))
+       }(DD), FD = await
+       function(DD) {
+         return new Promise(((JD, FD) => {
+           const kD = new Image;
+           kD.onload = () => JD(kD), kD.onerror = () => FD(new OD("Failed to load image")), kD.src = DD
+ ... (13 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L217-L283` → after: `L747-L1139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L747-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/149.js#L747-L1139) · [Before (L217-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/149.js#L217-L283)

```diff
-     };
-     var kO = (yO = OO.exports = EO).code = yO.codes = {
-         backspace: 8,
-         tab: 9,
-         enter: 13,
-         shift: 16,
-         ctrl: 17,
-         alt: 18,
-         "pause/break": 19,
-         "caps lock": 20,
-         esc: 27,
-         space: 32,
-         "page up": 33,
-         "page down": 34,
-         end: 35,
-         home: 36,
- ... (51 more removed lines; see GitHub link above)
+     }
+ 
+     function AD(DD) {
+       var JD;
+       let {
+         schematicId: FD,
+         hasReadUploadPolicy: sD,
+         onPolicyValidationError: uD,
+         onThumbnailReady: pD
+       } = DD;
+       const {
+         t: tD
+       } = (0, dD.I)(), [yD, hD] = (0, kD.useState)(null), [rD, GD] = (0, kD.useState)(""), [BD, LD] = (0, kD.useState)(""), [SD, nD] = (0, kD.useState)(!0), [qD, ID] = (0, kD.useState)(!1), cD = (0, kD.useRef)(!1), [CD, ZD] = (0, kD.useState)(null), [VD, bD] = (0, kD.useState)(!1 … [truncated]
+         getRootProps: MD,
+         getInputProps: ND,
+         isDragActive: oD
+ ... (377 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L296` → after: `L1142-L1165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1142-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/149.js#L1142-L1165) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/149.js#L296)

```diff
-     function LO() {}
+     function xJ(DD) {
+       let {
+         rejectedThumbnails: JD,
+         isAcknowledging: FD,
+         onAcknowledge: kD
+       } = DD;
+       const {
+         t: sD
+       } = (0, dD.I)();
+       return (0, fD.jsxs)("div", {
+         className: "ManageWarningBanner ThumbnailRejectionNotice",
+         children: [(0, fD.jsx)("div", {
+           className: "ThumbnailRejectionNoticeTitle",
+           children: sD("thumbnail:rejectedByModerators")
+         }), JD.map((DD => (0, fD.jsx)(dJ, {
+           rejected: DD
+ ... (8 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L298-L303` → after: `L1167-L1172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1167-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/149.js#L1167-L1172) · [Before (L298-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/149.js#L298-L303)

```diff
-     function zO() {}
-     zO.resetWarningCache = LO, OO.exports = function() {
-       function OO(OO, yO, EO, LO, zO, nO) {
-         if (nO !== kO) {
-           var dO = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
-           throw dO.name = "Invariant Violation", dO
+     function dJ(DD) {
+       var JD;
+       let {
+         rejected: {
+           thumbnail: FD,
+           rejection: kD
```

#### 13. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L308` → after: `L1699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/149.js#L1699) · [Before (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/149.js#L308)

```diff
-         return OO
+         null === sD || void 0 === sD || sD()
```

#### 14. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L310-L332` → after: `L1701-L1786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1701-L1786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/149.js#L1701-L1786) · [Before (L310-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/149.js#L310-L332)

```diff
-       OO.isRequired = OO;
-       var EO = {
-         array: OO,
-         bigint: OO,
-         bool: OO,
-         func: OO,
-         number: OO,
-         object: OO,
-         string: OO,
-         symbol: OO,
-         any: OO,
-         arrayOf: yO,
-         element: OO,
-         elementType: OO,
-         instanceOf: yO,
-         node: OO,
- ... (7 more removed lines; see GitHub link above)
+       const jD = (0, GJ.b)(JD, {
+         onNavigateAway: zD,
+         inSourceWorld: xD,
+         presetGameCategory: uD
+       });
+       return (0, kD.useEffect)((() => {
+         null === FD || void 0 === FD || FD(jD.schematicData)
+       }), [jD.schematicData, FD]), (0, fD.jsxs)("div", {
+         className: "SchematicPage SchematicPagePopupVariant",
+         children: [(0, fD.jsxs)("div", {
+           className: "SchematicPageBody",
+           children: [(0, fD.jsx)(UD.e, {
+             onClick: zD,
+             children: pD("worldBuilder:back")
+           }), (0, fD.jsx)(nD, {
+             icon: "rocket-launch",
+ ... (70 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L334` → after: `L1788-L1853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1788-L1853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/149.js#L1788-L1853) · [Before (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/149.js#L334)

```diff
-       return EO.PropTypes = EO, EO
+       return (0, hD.jsxs)("div", {
+         className: xD()("PublishButtonContainer", FD),
+         children: [JD.canEditSourceWorld && (0, hD.jsxs)(pD.h, {
+           onClick: JD.editSourceWorld,
+           disabled: !BD,
+           children: [(0, hD.jsx)(uD.e, {
+             name: "edit"
+           }), " ", rD("worldBuilder:editSourceWorld")]
+         }), !GD.gamePublished && (0, hD.jsx)(zD.f, {
+           tooltipInner: (0, hD.jsx)("div", {
+             className: "PublishButtonTooltip",
+             children: null !== UD && void 0 !== UD ? UD : rD("worldBuilder:publishAsGameDescription")
+           }),
+           children: (0, hD.jsxs)(pD.q, {
+             onClick: () => {
+               if (!0 !== GD.isStarterAutoExport) return JD.saveSchematic(!0);
+ ... (50 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L337-L338` → after: `L1856-L1880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1856-L1880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/149.js#L1856-L1880) · [Before (L337-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/149.js#L337-L338)

```diff
-   7444: (OO, yO, EO) => {
-     OO.exports = EO(7446)()
+   7748: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => xD,
+       d: () => UD
+     });
+     var kD = FD(1455),
+       sD = FD(1927);
+     async function UD(DD, JD) {
+       try {
+         return await sD.b.getGame(DD, JD, !0)
+       } catch (FD) {
+         if ((0, sD.e)(FD)) throw FD;
+         return console.error("Failed to get game, asking again", FD), await sD.b.getGame(DD, JD, !0)
+       }
+     }
+     async function xD(DD) {
+ ... (9 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L340-L341` → after: `L1882-L1963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1882-L1963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/149.js#L1882-L1963) · [Before (L340-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/149.js#L340-L341)

```diff
-   7449: OO => {
-     OO.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
+   7714: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => dD,
+       f: () => uD,
+       i: () => pD
+     });
+     var kD = FD(66),
+       sD = FD(1927),
+       UD = FD(1447),
+       xD = FD(1385);
+ 
+     function dD() {
+       let DD = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+       const {
+         userContext: JD
+       } = (0, xD.b)(), [FD, UD] = (0, kD.useState)((() => ({
+ ... (66 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L343` → after: `L1965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/149.js#L1965) · [Before (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/149.js#L343)

```diff
-   41436: (OO, yO, EO) => {
+   7795: (DD, JD, FD) => {
```

#### 19. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L345` → after: `L1967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/149.js#L1967) · [Before (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/149.js#L345)

```diff
-       d: () => nO
+       b: () => LD
```

#### 20. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L347-L358` → after: `L1969-L2052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1969-L2052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/149.js#L1969-L2052) · [Before (L347-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/149.js#L347-L358)

```diff
-     var kO = EO(58);
-     const LO = kO.useLayoutEffect;
-     const zO = function(OO) {
-       var yO = (0, kO.useRef)(OO);
-       return LO((function() {
-         yO.current = OO
-       })), yO
-     };
-     var nO = function(OO) {
-       var yO = zO(OO);
-       (0, kO.useEffect)((function() {
-         var OO = function(OO) {
+     var kD = FD(66),
+       sD = FD(123),
+       UD = FD(734),
+       xD = FD(708),
+       dD = FD(3864),
+       uD = FD(1972),
+       pD = FD(18),
+       zD = FD(2711),
+       jD = FD(1927),
+       tD = FD(3095),
+       eD = FD(1748),
+       yD = FD(2114),
+       hD = FD(1385),
+       rD = FD(1942),
+       GD = FD(7714);
+ 
+ ... (68 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L360-L366` → after: `L2054-L2112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R2054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L2054-L2112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/149.js#L2054-L2112) · [Before (L360-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/149.js#L360-L366)

```diff
-           if (null != yO.current && (EO = yO.current(OO)), OO.defaultPrevented && (OO.returnValue = ""), "string" === typeof EO) return OO.returnValue = EO, EO
-         };
-         return window.addEventListener("beforeunload", OO),
-           function() {
-             window.removeEventListener("beforeunload", OO)
-           }
-       }), [])
+           (console.error("Failed to save schematic:", DD), VD("Error"), DD instanceof xD.c && DD.errorMessageForUser) && eD.NotificationProvider.showAlertPopup({
+             title: "worldBuilder:changesNotSaved",
+             subtitle: DD.errorMessageForUser,
+             textOpts: {
+               subtitle: null !== (FD = DD.errorMessageTranslationParams) && void 0 !== FD ? FD : void 0
+             },
+             confirmText: "general:ok"
+           });
+           setTimeout((() => {
+             VD("Enter")
+           }), 1e3)
+         }))
+       }
+       return {
+         schematicData: cD,
+         updateSchematicData: RD,
+ ... (43 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L369-L483` → after: `L2115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R2115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L2115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/149.js#L2115) · [Before (L369-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/149.js#L369-L483)

```diff
-   41346: OO => {
-     var yO, EO = "undefined" !== typeof window ? window.navigator.userAgent : "",
-       kO = /OS X/.test(EO),
-       LO = /Opera/.test(EO),
-       zO = !/like Gecko/.test(EO) && !LO,
-       nO = OO.exports = {
-         0: kO ? "<menu>" : "<UNK>",
-         1: "<mouse 1>",
-         2: "<mouse 2>",
-         3: "<break>",
-         4: "<mouse 3>",
-         5: "<mouse 4>",
-         6: "<mouse 5>",
-         8: "<backspace>",
-         9: "<tab>",
-         12: "<clear>",
- ... (99 more removed lines; see GitHub link above)
+   7683: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/150.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/150.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166)

#### 1. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/150.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/150.js#L2)

```diff
- export const ids = [150, 151];
+ export const ids = [150];
```

#### 2. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/150.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/150.js#L4)

```diff
-   7461: (OO, yO, EO) => {
+   7679: (DD, JD, FD) => {
```

#### 3. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L7` → after: `L7-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/150.js#L7-L8) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/150.js#L7)

```diff
-       e: () => zO
+       g: () => jD,
+       j: () => eD
```

#### 4. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L9-L16` → after: `L10-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L10-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/150.js#L10-L257) · [Before (L9-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/150.js#L9-L16)

```diff
-     var kO = EO(1363),
-       LO = EO(1812);
-     async function zO(OO, yO) {
-       try {
-         return await LO.d.getGame(OO, yO, !0)
-       } catch (EO) {
-         if ((0, LO.g)(EO)) throw EO;
-         return console.error("Failed to get game, asking again", EO), await LO.d.getGame(OO, yO, !0)
+     var kD = FD(1530),
+       sD = (FD(7683), FD(1447)),
+       UD = FD(1319),
+       xD = FD.n(UD),
+       dD = FD(1761),
+       uD = (FD(66), FD(6565)),
+       pD = FD(1788),
+       zD = FD(1349);
+ 
+     function jD(DD) {
+       let {
+         children: JD,
+         label: FD,
+         className: UD,
+         circleInfoText: uD,
+         disabled: jD,
+ ... (232 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L19-L22` → after: `L260-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L260-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/150.js#L260-L315) · [Before (L19-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/150.js#L19-L22)

```diff
-     async function nO(OO) {
-       const yO = await fetch(`${kO.clientSideServerUrls.s3Url}/${OO}`, {
-         headers: {
-           Accept: "application/json"
+ 
+     function MD(DD) {
+       let {
+         card: JD
+       } = DD;
+       const {
+         t: FD
+       } = (0, sD.I)(), kD = JD.gems.toLocaleString();
+       return (0, qD.jsxs)("li", {
+         className: "GiftCardCode",
+         children: [(0, qD.jsx)("span", {
+           className: "SmallTextBold",
+           children: FD("giftCard:codeGems", {
+             gems: kD
+           })
+         }), "active" === JD.status ? (0, qD.jsx)(BD.c, {
+ ... (40 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L25-L27` → after: `L607-L791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L607-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/150.js#L607-L791) · [Before (L25-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/150.js#L25-L27)

```diff
-       if (404 === yO.status || 403 === yO.status) return null;
-       if (!yO.ok) throw new Error(`Failed to download the texture pack (${yO.status})`);
-       return await yO.json()
+       const CD = () => {
+           var DD, JD;
+           null === (DD = cD.current) || void 0 === DD || null === (JD = DD.querySelector(".GiftCardConsent")) || void 0 === JD || JD.scrollIntoView({
+             block: "nearest",
+             behavior: "smooth"
+           }), fD((DD => DD + 1)), ID(!0)
+         },
+         ZD = DD => {
+           BD(DD), ID(!1)
+         };
+       return (0, qD.jsxs)("div", {
+         className: "PremiumCurrencyBundles GiftCardPicker",
+         ref: cD,
+         children: [!JD && (0, qD.jsx)("p", {
+           className: "GiftCardComingSoon SmallTextBold",
+           children: DD("giftCard:comingSoon")
+ ... (169 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L30` → after: `L794-L920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L794-L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/150.js#L794-L920) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/150.js#L30)

```diff
-   11973: (OO, yO, EO) => {
+   38441: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => xD,
+       c: () => sD,
+       d: () => dD
+     });
+     var kD = FD(38432);
+ 
+     function sD(DD) {
+       return new Date(DD).toLocaleString(void 0, {
+         dateStyle: "medium",
+         timeStyle: "short"
+       })
+     }
+ 
+     function UD(DD) {
+ ... (111 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L34-L36` → after: `L925-L926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L925-L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/150.js#L925-L926) · [Before (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/150.js#L34-L36)

```diff
-       h: () => HO,
-       k: () => hO,
-       m: () => tO
+       j: () => dD,
+       n: () => xD
```

#### 9. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L38-L128` → after: `L928-L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L928-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/150.js#L928-L936) · [Before (L38-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/150.js#L38-L128)

```diff
-     var kO = EO(685),
-       LO = EO(1391),
-       zO = EO(2192);
-     const nO = 5e3;
- 
-     function dO(OO) {
-       return OO.code !== kO.n.REQUEST_TO_MATCHMAKING || !0 === OO.debugResult.xy ? null : void 0 !== OO.debugResult.error ? (0, zO.d)(OO.debugResult.error) ? "unreachable" : null : OO.message === kO.o || OO.message === kO.j ? "noServer" : null
-     }
- 
-     function BO(OO, yO) {
-       return LO.e.errorWithCode(OO, kO.n.REQUEST_TO_MATCHMAKING, {
-         severity: "low",
-         ...void 0 !== yO && Number.isFinite(yO) ? {
-           retryAfterMs: yO
-         } : {}
-       })
- ... (75 more removed lines; see GitHub link above)
+     const kD = "/index/gift-cards/redeem",
+       sD = "/index/gift-cards/purchased",
+       UD = "giftCardRedeem:tooFast";
+ 
+     function xD(DD) {
+       return "notRequired" !== (null === DD || void 0 === DD ? void 0 : DD.cancellationWaiver)
+     }
+     const dD = {
+       cancellationWaiver: "1"
```

#### 10. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L131-L133` → after: `L939-L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L939-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/150.js#L939-L943) · [Before (L131-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/150.js#L131-L133)

```diff
-   43223: (OO, yO, EO) => {
-     EO.r(yO), EO.d(yO, {
-       gamePackSource: () => LO
+   38446: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => sD,
+       i: () => dD,
+       k: () => xD
```

#### 11. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L135-L141` → after: `L945-L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L945-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/150.js#L945-L960) · [Before (L135-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/150.js#L135-L141)

```diff
-     var kO = EO(7461);
- 
-     function LO(OO) {
-       return {
-         packKey: async yO => (await (0, kO.e)(OO, yO)).customTexturePackKey,
-         fetchPack: kO.c
-       }
+     const kD = "0123456789ABCDEFGHJKMNPQRSTVWXYZ",
+       sD = 16,
+       UD = 4;
+ 
+     function xD(DD) {
+       const JD = DD.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
+       if (JD.length !== sD) return null;
+       for (const FD of JD)
+         if (!kD.includes(FD)) return null;
+       return JD
+     }
+ 
+     function dD(DD) {
+       const JD = [];
+       for (let FD = 0; FD < DD.length; FD += UD) JD.push(DD.slice(FD, FD + UD));
+       return JD.join("-")
```

#### 12. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L144-L249` → after: `L963-L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L963-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/150.js#L963-L964) · [Before (L144-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/150.js#L144-L249)

```diff
-   55422: (OO, yO, EO) => {
-     EO.r(yO), EO.d(yO, {
-       fetchGuestContext: () => gO,
-       guestJoinTarget: () => cO,
-       guestJoinWithPack: () => bO,
-       guestPackForGame: () => wO,
-       invalidateGuestTrafficCode: () => KO
-     });
-     var kO = EO(1391),
-       LO = EO(1363),
-       zO = EO(1812),
-       nO = EO(92),
-       dO = EO(41121),
-       BO = EO(11973),
-       HO = EO(1286),
-       QO = EO(40734),
- ... (90 more removed lines; see GitHub link above)
+   7683: () => {},
+   42475: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/151.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/151.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b)

#### 1. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/151.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/151.js#L4)

```diff
-   7461: (OO, yO, EO) => {
+   38004: (DD, JD, FD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L9-L22` → after: `L8-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L8-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/151.js#L8-L96) · [Before (L9-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/151.js#L9-L22)

```diff
-     var kO = EO(1363),
-       LO = EO(1812);
-     async function zO(OO, yO) {
-       try {
-         return await LO.d.getGame(OO, yO, !0)
-       } catch (EO) {
-         if ((0, LO.g)(EO)) throw EO;
-         return console.error("Failed to get game, asking again", EO), await LO.d.getGame(OO, yO, !0)
-       }
-     }
-     async function nO(OO) {
-       const yO = await fetch(`${kO.clientSideServerUrls.s3Url}/${OO}`, {
-         headers: {
-           Accept: "application/json"
+     var kD = FD(1319),
+       sD = FD.n(kD),
+       UD = FD(66),
+       xD = FD(6797),
+       dD = FD(1349);
+ 
+     function uD(DD) {
+       let {
+         locked: JD,
+         children: FD
+       } = DD;
+       const kD = (0, UD.useRef)(null),
+         uD = (0, xD.f)(kD, "y");
+       return (0, dD.jsx)("div", {
+         ref: kD,
+         className: sD()("CreateCustomLobbyBody", {
+ ... (73 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L25-L27` → after: `L99-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L99-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/151.js#L99-L164) · [Before (L25-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/151.js#L25-L27)

```diff
-       if (404 === yO.status || 403 === yO.status) return null;
-       if (!yO.ok) throw new Error(`Failed to download the texture pack (${yO.status})`);
-       return await yO.json()
+       return (0, hD.jsxs)("div", {
+         className: "CreateCustomLobby",
+         children: [(0, hD.jsx)(jD.c, {
+           children: LD("homePage:myWorld")
+         }), (0, hD.jsx)(uD.e, {
+           locked: nD,
+           children: (0, hD.jsxs)("div", {
+             className: "CreateCustomLobbyFields",
+             children: [(0, hD.jsx)(eD.b, {
+               value: SD.defaultGamemode,
+               onChange: DD => {
+                 (0, kD.z)(DD) && DD !== SD.defaultGamemode && ((0, yD.s)({
+                   defaultGamemode: DD
+                 }), fD({
+                   ...SD,
+                   defaultGamemode: DD
+ ... (50 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L30-L32` → after: `L167-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L167-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/151.js#L167-L169) · [Before (L30-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/151.js#L30-L32)

```diff
-   43223: (OO, yO, EO) => {
-     EO.r(yO), EO.d(yO, {
-       gamePackSource: () => LO
+   7691: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => zD
```

#### 5. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L34-L39` → after: `L171-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L171-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/151.js#L171-L269) · [Before (L34-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/151.js#L34-L39)

```diff
-     var kO = EO(7461);
- 
-     function LO(OO) {
-       return {
-         packKey: async yO => (await (0, kO.e)(OO, yO)).customTexturePackKey,
-         fetchPack: kO.c
+     var kD = FD(1319),
+       sD = FD.n(kD),
+       UD = FD(6837),
+       xD = FD(1447),
+       dD = FD(1530),
+       uD = FD(1349);
+     const pD = [...UD.i, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
+ 
+     function zD(DD) {
+       const {
+         disabled: JD,
+         hideWrapper: FD
+       } = DD, {
+         t: kD
+       } = (0, xD.I)(), sD = (DD.advancedMode ? pD.map((JD => [JD, DD.callbacks[JD]])) : UD.i.map((JD => [JD, DD.callbacks[JD]]))).map((DD => {
+         let [FD, kD] = DD;
+ ... (83 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L41-L42` → after: `L271-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L271-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/151.js#L271-L364) · [Before (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/151.js#L41-L42)

```diff
-     }
-   }
+   },
+   37998: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => zD,
+       f: () => jD
+     });
+     var kD = FD(1530),
+       sD = (FD(66), FD(1319)),
+       UD = FD.n(sD),
+       xD = FD(6837),
+       dD = FD(414),
+       uD = FD(1447),
+       pD = FD(1349);
+ 
+     function zD(DD) {
+       let {
+ ... (78 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/152.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/152.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f)

#### 1. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/152.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/152.js#L4)

```diff
-   7491: (OO, yO, EO) => {
+   38004: (DD, JD, FD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/152.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/152.js#L6-L7)

```diff
-       b: () => QO,
-       c: () => HO
+       e: () => uD
```

#### 3. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L9-L18` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/152.js#L8-L12) · [Before (L9-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/152.js#L9-L18)

```diff
-     var kO = EO(58),
-       LO = EO(1768),
-       zO = EO(1358),
-       nO = EO(92),
-       dO = EO(5651),
-       BO = EO(1265);
- 
-     function HO() {
-       return !(0, nO.isMobile)()
-     }
+     var kD = FD(1319),
+       sD = FD.n(kD),
+       UD = FD(66),
+       xD = FD(6797),
+       dD = FD(1349);
```

#### 4. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L22-L24` → after: `L16-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L16-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/152.js#L16-L85) · [Before (L22-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/152.js#L22-L24)

```diff
-         disabled: yO,
-         openFolderPicker: EO,
-         onFiles: nO
+         locked: JD,
+         children: FD
+       } = DD;
+       const kD = (0, UD.useRef)(null),
+         uD = (0, xD.f)(kD, "y");
+       return (0, dD.jsx)("div", {
+         ref: kD,
+         className: sD()("CreateCustomLobbyBody", {
+           CreateCustomLobbyBodyMoreAbove: uD.before,
+           CreateCustomLobbyBodyMoreBelow: uD.after
+         }),
+         "data-pad-ignore": JD || void 0,
+         children: FD
+       })
+     }
+   },
+ ... (54 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L28` → after: `L89-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L89-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/152.js#L89-L125) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/152.js#L28)

```diff
-       } = (0, zO.B)(), hO = (0, kO.useRef)(null);
+       } = (0, xD.I)(), [fD, nD] = (0, sD.useState)(kD.v), [qD, ID] = (0, sD.useState)(!1), [cD, CD] = (0, sD.useState)(!1), [ZD, VD] = (0, sD.useState)(""), bD = (0, sD.useRef)(performance.now()), TD = (0, eD.b)();
+       (0, sD.useEffect)((() => {
+         (0, hD.y)()
+       }), []);
+       const iD = () => (performance.now() - bD.current) / 1e3,
+         mD = DD => ({
+           isEnabled: () => fD.plugins[DD],
+           pI: JD => {
+             (0, hD.s)({
+               plugin: DD,
+               enabled: JD
+             }), nD({
+               ...fD,
+               plugins: {
+                 ...fD.plugins,
+                 [DD]: JD
+ ... (21 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L30-L95` → after: `L127-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L127-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/152.js#L127-L155) · [Before (L30-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/152.js#L30-L95)

```diff
-         className: "PackPickButtons",
-         "data-pad-mouse-only": !0,
-         children: [(0, BO.jsx)("input", {
-           ref: hO,
-           type: "file",
-           accept: ".zip,application/zip",
-           hidden: !0,
-           onChange: function(OO) {
-             const yO = Array.from(OO.target.files);
-             OO.target.value = "", nO(yO)
-           }
-         }), HO() && (0, BO.jsx)(LO.d, {
-           disabled: yO,
-           onClick: EO,
-           children: QO("general:chooseFolder")
-         }), (0, BO.jsx)(LO.d, {
- ... (50 more removed lines; see GitHub link above)
+         className: "CreateCustomLobby FirstWorldSetup",
+         children: [(0, rD.jsx)(tD.c, {
+           children: SD("homePage:myWorld")
+         }), (0, rD.jsxs)("div", {
+           className: "FirstWorldSetupLead",
+           children: [(0, rD.jsx)("div", {
+             className: "FirstWorldSetupSummary",
+             children: ED
+           }), (0, rD.jsx)(jD.q, {
+             className: "FirstWorldSetupPlay",
+             padDefaultFocus: !0,
+             loading: cD,
+             onClick: () => {
+               KD("play")
+             },
+             children: SD("general:play")
+ ... (13 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L97-L100` → after: `L157-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L157-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/152.js#L157-L195) · [Before (L97-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/152.js#L97-L100)

```diff
-           }, yO)
-         })), EO > 0 && (0, zO.jsx)("li", {
-           children: kO("shaderPack:moreErrors", {
-             count: String(EO)
+           })]
+         }), qD && (0, rD.jsx)(uD.e, {
+           locked: cD,
+           children: (0, rD.jsxs)("div", {
+             className: "CreateCustomLobbyFields",
+             children: [(0, rD.jsx)(yD.b, {
+               value: fD.defaultGamemode,
+               onChange: DD => {
+                 (0, kD.z)(DD) && DD !== fD.defaultGamemode && ((0, hD.s)({
+                   defaultGamemode: DD
+                 }), nD({
+                   ...fD,
+                   defaultGamemode: DD
+                 }))
+               },
+               showAll: !1,
+ ... (23 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L126` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/152.js#L201) · [Before (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/152.js#L126)

```diff
-   9151: (OO, yO, EO) => {
+   7691: (DD, JD, FD) => {
```

#### 9. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L131-L132` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/152.js#L205) · [Before (L131-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/152.js#L131-L132)

```diff
-     var kO = EO(58),
-       LO = EO(1230),
+     var kD = FD(1319),
```

#### 10. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L134-L142` → after: `L207-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L207-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/152.js#L207-L241) · [Before (L134-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/152.js#L134-L142)

```diff
-       nO = EO(7438),
-       dO = EO(1772),
-       BO = EO(1674),
-       HO = EO(1358),
-       QO = EO(9156),
-       hO = EO(5700),
-       VO = EO(7483),
-       tO = EO(7491),
-       gO = EO(1265);
+       UD = FD(6837),
+       xD = FD(1447),
+       dD = FD(1530),
+       uD = FD(1349);
+     const pD = [...UD.i, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
+ 
+     function zD(DD) {
+       const {
+         disabled: JD,
+         hideWrapper: FD
+       } = DD, {
+         t: kD
+       } = (0, xD.I)(), sD = (DD.advancedMode ? pD.map((JD => [JD, DD.callbacks[JD]])) : UD.i.map((JD => [JD, DD.callbacks[JD]]))).map((DD => {
+         let [FD, kD] = DD;
+         return (0, uD.jsx)(jD, {
+           plugin: FD,
+ ... (19 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L146-L148` → after: `L245-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L245-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/152.js#L245-L250) · [Before (L146-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/152.js#L146-L148)

```diff
-         busy: yO,
-         disabled: EO,
-         onFiles: kO
+         plugin: JD,
+         callbacks: {
+           isEnabled: FD,
+           pI: kD
+         },
+         disabled: UD
```

#### 12. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L152-L168` → after: `L254-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L254-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/152.js#L254-L270) · [Before (L152-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/152.js#L152-L168)

```diff
-       } = (0, HO.B)(), {
-         getRootProps: QO,
-         getInputProps: hO,
-         isDragActive: VO,
-         open: wO
-       } = (0, nO.b)({
-         onDrop: kO,
-         noClick: !0,
-         noKeyboard: !0,
-         useFsAccessApi: !1,
-         disabled: EO
-       });
-       return (0, gO.jsxs)("div", {
-         ...QO({
-           className: zO()("ShaderPackDropZone", {
-             ActiveDrag: VO,
- ... (1 more removed lines; see GitHub link above)
+       } = (0, xD.I)(), zD = FD();
+       return (0, uD.jsxs)(dD.e, {
+         level: 2,
+         className: sD()("PluginCard", {
+           PluginCardEnabled: zD,
+           PluginCardDisabledForm: UD
+         }),
+         "data-pad-focusable": !0,
+         "aria-disabled": UD || void 0,
+         onClick: () => {
+           UD || kD(!zD)
+         },
+         children: [(0, uD.jsx)("div", {
+           className: "PluginCardIcon",
+           children: (0, uD.jsx)("img", {
+             src: `/textures/games/classic/customGames/${JD}.png`,
+ ... (1 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L170-L175` → after: `L272-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L272-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/152.js#L272-L273) · [Before (L170-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/152.js#L170-L175)

```diff
-         }),
-         children: [(0, gO.jsx)("input", {
-           ...hO({
-             webkitdirectory: "true"
-           })
-         }), yO && (0, gO.jsx)(dO.d, {}), !yO && (0, gO.jsxs)(gO.Fragment, {
+         }), (0, uD.jsxs)("div", {
+           className: "PluginCardBody",
```

#### 14. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L177-L180` → after: `L275-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L275-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/152.js#L275-L276) · [Before (L177-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/152.js#L177-L180)

```diff
-             className: "ShaderPackDropZoneIcon",
-             children: (0, gO.jsx)(BO.c, {
-               name: "up-from-bracket"
-             })
+             className: "PluginCardTitle",
+             children: pD(tD[JD])
```

#### 15. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L182-L187` → after: `L278-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L278-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/152.js#L278-L279) · [Before (L182-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/152.js#L182-L187)

```diff
-             className: "ShaderPackDropZoneInstructions",
-             children: LO((0, tO.c)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
-           }), (0, gO.jsx)(tO.b, {
-             disabled: EO,
-             openFolderPicker: wO,
-             onFiles: kO
+             className: "PluginCardDescription",
+             children: pD(eD[JD])
```

#### 16. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L192-L212` → after: `L287-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L287-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/152.js#L287-L303) · [Before (L192-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/152.js#L192-L212)

```diff
- 
-     function bO(OO) {
-       const {
-         t: yO
-       } = (0, HO.B)(), [EO, LO] = (0, kO.useState)(!1), [zO, nO] = (0, kO.useState)(null), dO = (0, kO.useRef)(!1);
-       return {
-         loading: EO,
-         error: zO,
-         setError: nO,
-         onFiles: async function(EO) {
-           if (!dO.current) {
-             dO.current = !0, LO(!0), nO(null);
-             try {
-               await OO(await (0, QO.c)(EO))
-             } catch (kO) {
-               kO instanceof hO.d ? nO((0, VO.i)(yO, kO.translationKey, kO.params)) : (console.error("Failed to load the shader pack", kO), nO(yO("shaderPack:unexpectedError")))
- ... (5 more removed lines; see GitHub link above)
+     const tD = {
+         fallDamage: "classic:enableFallDamage",
+         tpRequests: "classic:enableTpRequests",
+         spawnProtection: "classic:enableSpawnProtection",
+         spawnReset: "classic:enableSpawnReset",
+         smpMarketplace: "classic:enableSmpMarketplace",
+         survivalGuns: "classic:enableSurvivalGuns",
+         dayNight: "classic:enableDayNight"
+       },
+       eD = {
+         fallDamage: "classic:enableFallDamageDescription",
+         tpRequests: "classic:enableTpRequestsDescription",
+         spawnProtection: "classic:enableSpawnProtectionDescription",
+         spawnReset: "classic:enableSpawnResetDescription",
+         smpMarketplace: "classic:enableSmpMarketplaceDescription",
+         survivalGuns: "classic:enableSurvivalGunsDescription",
+ ... (1 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L216` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/152.js#L306) · [Before (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/152.js#L216)

```diff
-   7483: (OO, yO, EO) => {
+   37998: (DD, JD, FD) => {
```

#### 18. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L218-L220` → after: `L308-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L308-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/152.js#L308-L309) · [Before (L218-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/152.js#L218-L220)

```diff
-       e: () => dO,
-       f: () => nO,
-       i: () => zO
+       b: () => zD,
+       f: () => jD
```

#### 19. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L222-L295` → after: `L311-L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L311-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/152.js#L311-L319) · [Before (L222-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/152.js#L222-L295)

```diff
-     var kO = EO(5394);
-     const LO = [OO => OO.strict ? "strict" : "nonStrict", OO => OO.program];
- 
-     function zO(OO, yO) {
-       let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       const kO = {};
-       for (const LO in EO) kO[LO] = `\0${LO}\0`;
-       return OO(yO, kO).replace(/\0(\w+)\0/g, ((OO, yO) => EO[yO]))
-     }
- 
-     function nO(OO) {
-       return null === OO.file ? null : OO.line > 0 ? `${OO.file}:${OO.line}` : OO.file
-     }
- 
-     function dO(OO) {
-       const yO = new Map(OO.map((OO => [BO(OO).join("."), OO])));
- ... (58 more removed lines; see GitHub link above)
+     var kD = FD(1530),
+       sD = (FD(66), FD(1319)),
+       UD = FD.n(sD),
+       xD = FD(6837),
+       dD = FD(414),
+       uD = FD(1447),
+       pD = FD(1349);
+ 
+     function zD(DD) {
```

#### 20. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L297-L298` → after: `L321-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L321-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/152.js#L321-L324) · [Before (L297-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/152.js#L297-L298)

```diff
-         existing: wO,
-         onPublished: KO
+         value: JD,
+         onChange: FD,
+         showAll: sD,
+         disabled: zD = !1
```

#### 21. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L302-L327` → after: `L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/152.js#L328) · [Before (L302-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/152.js#L302-L327)

```diff
-       } = (0, gO.B)(), {
-         userContext: GO,
-         isUserContextUpdating: ZO
-       } = (0, QO.d)(), [vO, JO] = (0, kO.useState)(null), [pO, mO] = (0, kO.useState)(0), [jO, sO] = (0, kO.useState)(null !== (yO = null === wO || void 0 === wO ? void 0 : wO.name) && void 0 !== yO ? yO : ""), oO = (0, kO.useRef)(jO), iO = (0, kO.useRef)(""), lO = OO => {
-         oO.current = OO, sO(OO)
-       }, [TO, uO] = (0, kO.useState)(null !== (EO = null === wO || void 0 === wO ? void 0 : wO.description) && void 0 !== EO ? EO : ""), qO = (0, kO.useRef)(TO), xO = (0, kO.useRef)(""), NO = OO => {
-         qO.current = OO, uO(OO)
-       }, [IO, YO] = (0, kO.useState)(!1), {
-         loading: XO,
-         error: aO,
-         setError: CO,
-         onFiles: PO
-       } = (0, VO.e)((async OO => {
-         const yO = await (0, bO.loadPageShaderPackCompiler)();
-         if (!yO) return void CO(fO("shaderPack:compilerUnavailable"));
-         const EO = await (0, DO.j)(yO, OO.files);
- ... (10 more removed lines; see GitHub link above)
+       } = (0, uD.I)();
```

#### 22. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L329-L429` → after: `L330-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L330-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/152.js#L330-L352) · [Before (L329-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/152.js#L329-L429)

```diff
-         className: "ShaderPackPublishForm",
-         children: [(0, RO.jsx)("p", {
-           className: "ShaderPackPublishIntro",
-           children: wO ? fO("shaderPackListing:uploadIntro", {
-             minutes: String(LO.N / 6e4)
-           }) : fO("shaderPackListing:publishIntro")
-         }), (0, RO.jsx)(FO, {}), rO && (0, RO.jsx)("div", {
-           className: "ShaderPackPublishNote Warning",
-           children: fO("shaderPackListing:publishNeedsLogin")
-         }), (0, RO.jsx)(VO.d, {
-           busy: XO,
-           disabled: XO || IO,
-           onFiles: OO => {
-             JO(null), PO(OO)
-           }
-         }), vO && (0, RO.jsxs)("div", {
- ... (85 more removed lines; see GitHub link above)
+         className: UD()("BloxdForm GamemodeForm", {
+           BasicOptions: !sD
+         }),
+         children: [(0, pD.jsx)("div", {
+           className: "SectionTitle",
+           children: jD("classic:defaultGamemode")
+         }), (0, pD.jsx)(kD.e, {
+           level: 2,
+           className: "SectionBody",
+           children: xD.D.map((DD => sD || (0, xD.z)(DD) ? (0, pD.jsx)("button", {
+             type: "button",
+             className: UD()("WorldGamemode", {
+               Selected: JD === DD
+             }),
+             disabled: zD,
+             onClick: () => {
+ ... (7 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L437` → after: `L359-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L359-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/152.js#L359-L364) · [Before (L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/152.js#L437)

```diff
-         picked: EO
+         mapTypes: JD,
+         value: FD,
+         onChange: sD,
+         showAll: zD,
+         disabled: jD = !1,
+         children: tD
```

#### 24. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L441-L503` → after: `L368-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L368-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/152.js#L368-L392) · [Before (L441-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/152.js#L441-L503)

```diff
-       } = (0, gO.B)(), {
-         validation: LO
-       } = EO;
-       if (null === LO) return (0, RO.jsx)("div", {
-         className: "ShaderPackPublishNote",
-         children: kO("shaderPackListing:publishUnchecked")
-       });
-       if (!LO.ok) {
-         const {
-           forWarnings: OO,
-           errors: yO,
-           warnings: EO
-         } = (0, DO.e)(LO);
-         return (0, RO.jsxs)(RO.Fragment, {
-           children: [(0, RO.jsxs)("div", {
-             className: "ShaderPackPublishNote Error",
- ... (47 more removed lines; see GitHub link above)
+       } = (0, uD.I)();
+       return (0, pD.jsxs)("div", {
+         className: UD()("BloxdForm MapTypeForm", {
+           BasicOptions: !zD
+         }),
+         children: [(0, pD.jsx)("div", {
+           className: "SectionTitle",
+           children: eD("customLobby:mapType")
+         }), (0, pD.jsx)(kD.e, {
+           level: 2,
+           className: "SectionBody",
+           children: JD.map((DD => zD || (0, xD.A)(DD) ? (0, pD.jsx)("button", {
+             type: "button",
+             className: UD()("MapType", {
+               Selected: FD === DD
+             }),
+ ... (9 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L508-L615` → after: `L397-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L397-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/152.js#L397-L398) · [Before (L508-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/152.js#L508-L615)

```diff
-   9186: (OO, yO, EO) => {
-     EO.d(yO, {
-       e: () => QO,
-       f: () => tO,
-       j: () => hO
-     });
-     var kO = EO(5354),
-       LO = EO(9195),
-       zO = EO(9204),
-       nO = EO(5425),
-       dO = EO(725);
-     const BO = 100,
-       HO = ["Not implemented as constant expression", "invalid `switch` case selector value"];
- 
-     function QO(OO) {
-       var yO;
- ... (92 more removed lines; see GitHub link above)
+   7683: () => {},
+   37986: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/153.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/153.js` (68 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3)

#### 1. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L5-L30` → after: `L4-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/153.js#L4-L21) · [Before (L5-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/153.js#L5-L30)

```diff
-   8926: (OO, yO, EO) => {
-     EO.r(yO), EO.d(yO, {
-       Graph: () => NO,
-       debug: () => mE,
-       default: () => sE,
-       graphlib: () => zO,
-       layout: () => tE,
-       util: () => jE,
-       version: () => zy
-     });
-     var kO = Object.defineProperty,
-       LO = (OO, yO, EO) => ((OO, yO, EO) => yO in OO ? kO(OO, yO, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: EO
- ... (10 more removed lines; see GitHub link above)
+   7742: (DD, JD) => {
+     JD.c = function(DD, JD) {
+       if (DD && JD) {
+         var FD = Array.isArray(JD) ? JD : JD.split(","),
+           kD = DD.name || "",
+           sD = (DD.type || "").toLowerCase(),
+           UD = sD.replace(/\/.*$/, "");
+         return FD.some((function(DD) {
+           var JD = DD.trim().toLowerCase();
+           return "." === JD.charAt(0) ? kD.toLowerCase().endsWith(JD) : JD.endsWith("/*") ? UD === JD.replace(/\/.*$/, "") : sD === JD
+         }))
+       }
+       return !0
+     }
+   },
+   7723: (DD, JD, FD) => {
+ ... (2 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L32-L119` → after: `L23-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L23-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/153.js#L23-L33) · [Before (L32-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/153.js#L32-L119)

```diff
-     var nO = Object.defineProperty,
-       dO = (OO, yO) => {
-         for (var EO in yO) nO(OO, EO, {
-           get: yO[EO],
-           enumerable: !0
-         })
-       },
-       BO = class {
-         constructor(OO) {
-           this._isDirected = !0, this._isMultigraph = !1, this._isCompound = !1, this._nodes = {}, this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {}, this._nodeCount = 0, this._edgeCount = 0, this._defaultNodeLabelFn = () … [truncated]
-         }
-         isDirected() {
-           return this._isDirected
-         }
-         isMultigraph() {
-           return this._isMultigraph
- ... (72 more removed lines; see GitHub link above)
+     var kD = FD(66),
+       sD = FD(7727),
+       UD = FD.n(sD);
+ 
+     function xD(DD, JD, FD, kD) {
+       return new(FD || (FD = Promise))((function(sD, UD) {
+         function xD(DD) {
+           try {
+             uD(kD.next(DD))
+           } catch (JD) {
+             UD(JD)
```

#### 3. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L123-L138` → after: `L36-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L36-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/153.js#L36-L41) · [Before (L123-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/153.js#L123-L138)

```diff
-         predecessors(OO) {
-           let yO = this._preds[OO];
-           if (yO) return Object.keys(yO)
-         }
-         successors(OO) {
-           let yO = this._sucs[OO];
-           if (yO) return Object.keys(yO)
-         }
-         neighbors(OO) {
-           let yO = this.predecessors(OO);
-           if (yO) {
-             let EO = new Set(yO),
-               kO = this.successors(OO);
-             if (kO)
-               for (let OO of kO) EO.add(OO);
-             return Array.from(EO.values())
+ 
+         function dD(DD) {
+           try {
+             uD(kD.throw(DD))
+           } catch (JD) {
+             UD(JD)
```

#### 4. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L141` → after: `L44-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/153.js#L44-L45) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/153.js#L141)

```diff
-         isLeaf(OO) {
+ 
+         function uD(DD) {
```

#### 5. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L143-L172` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/153.js#L47-L49) · [Before (L143-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/153.js#L143-L172)

```diff
-           let EO;
-           return EO = this.isDirected() ? this.successors(OO) : this.neighbors(OO), 0 === (null != (yO = null == EO ? void 0 : EO.length) ? yO : 0)
-         }
-         filterNodes(OO) {
-           let yO = new this.constructor({
-             directed: this._isDirected,
-             multigraph: this._isMultigraph,
-             compound: this._isCompound
-           });
-           yO.setGraph(this.graph()), Object.entries(this._nodes).forEach((EO => {
-             let [kO, LO] = EO;
-             OO(kO) && yO.setNode(kO, LO)
-           })), Object.values(this._edgeObjs).forEach((OO => {
-             yO.hasNode(OO.v) && yO.hasNode(OO.w) && yO.setEdge(OO, this.edge(OO))
-           }));
-           let EO = {},
- ... (14 more removed lines; see GitHub link above)
+           DD.done ? sD(DD.value) : (JD = DD.value, JD instanceof FD ? JD : new FD((function(DD) {
+             DD(JD)
+           }))).then(xD, dD)
```

#### 6. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L174-L245` → after: `L51-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/153.js#L51-L52) · [Before (L174-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/153.js#L174-L245)

```diff
-         setPath(OO, yO) {
-           return OO.reduce(((OO, EO) => (void 0 !== yO ? this.setEdge(OO, EO, yO) : this.setEdge(OO, EO), EO))), this
-         }
-         setEdge(OO, yO, EO, kO) {
-           let LO, zO, nO, dO, BO = !1;
-           "object" == typeof OO && null !== OO && "v" in OO ? (LO = OO.v, zO = OO.w, nO = OO.name, 2 === arguments.length && (dO = yO, BO = !0)) : (LO = OO, zO = yO, nO = kO, arguments.length > 2 && (dO = EO, BO = !0)), LO = "" + LO, zO = "" + zO, void 0 !== nO && (nO = "" + nO);
-           let QO = hO(this._isDirected, LO, zO, nO);
-           if (QO in this._edgeLabels) return BO && (this._edgeLabels[QO] = dO), this;
-           if (void 0 !== nO && !this._isMultigraph) throw new Error("Cannot set a named edge when isMultigraph = false");
-           this.setNode(LO), this.setNode(zO), this._edgeLabels[QO] = BO ? dO : this._defaultEdgeLabelFn(LO, zO, nO);
-           let VO = function(OO, yO, EO, kO) {
-             let LO = "" + yO,
-               zO = "" + EO;
-             if (!OO && LO > zO) {
-               let OO = LO;
-               LO = zO, zO = OO
- ... (56 more removed lines; see GitHub link above)
+         uD((kD = kD.apply(DD, JD || [])).next())
+       }))
```

#### 7. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L249-L250` → after: `L56-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L56-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/153.js#L56-L71) · [Before (L249-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/153.js#L249-L250)

```diff
-       void 0 !== OO[yO] && !--OO[yO] && delete OO[yO]
-     }
+       var FD, kD, sD, UD, xD = {
+         label: 0,
+         sent: function() {
+           if (1 & sD[0]) throw sD[1];
+           return sD[1]
+         },
+         trys: [],
+         ops: []
+       };
+       return UD = {
+         next: dD(0),
+         throw: dD(1),
+         return: dD(2)
+       }, "function" === typeof Symbol && (UD[Symbol.iterator] = function() {
+         return this
+       }), UD;
```

#### 8. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L252-L257` → after: `L73-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L73-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/153.js#L73-L127) · [Before (L252-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/153.js#L252-L257)

```diff
-     function hO(OO, yO, EO, kO) {
-       let LO = "" + yO,
-         zO = "" + EO;
-       if (!OO && LO > zO) {
-         let OO = LO;
-         LO = zO, zO = OO
+       function dD(dD) {
+         return function(uD) {
+           return function(dD) {
+             if (FD) throw new TypeError("Generator is already executing.");
+             for (; UD && (UD = 0, dD[0] && (xD = 0)), xD;) try {
+               if (FD = 1, kD && (sD = 2 & dD[0] ? kD.return : dD[0] ? kD.throw || ((sD = kD.return) && sD.call(kD), 0) : kD.next) && !(sD = sD.call(kD, dD[1])).done) return sD;
+               switch (kD = 0, sD && (dD = [2 & dD[0], sD.value]), dD[0]) {
+                 case 0:
+                 case 1:
+                   sD = dD;
+                   break;
+                 case 4:
+                   return xD.label++, {
+                     value: dD[1],
+                     done: !1
+                   };
+ ... (39 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L263` → after: `L133-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L133-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/153.js#L133-L151) · [Before (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/153.js#L263)

```diff
-       return hO(OO, yO.v, yO.w, yO.name)
+       var FD = "function" === typeof Symbol && DD[Symbol.iterator];
+       if (!FD) return DD;
+       var kD, sD, UD = FD.call(DD),
+         xD = [];
+       try {
+         for (;
+           (void 0 === JD || JD-- > 0) && !(kD = UD.next()).done;) xD.push(kD.value)
+       } catch (dD) {
+         sD = {
+           error: dD
+         }
+       } finally {
+         try {
+           kD && !kD.done && (FD = UD.return) && FD.call(UD)
+         } finally {
+           if (sD) throw sD.error
+ ... (3 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L266-L277` → after: `L154-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L154-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/153.js#L154-L268) · [Before (L266-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/153.js#L266-L277)

```diff
-     function tO(OO) {
-       let yO = {
-           options: {
-             directed: OO.isDirected(),
-             multigraph: OO.isMultigraph(),
-             compound: OO.isCompound()
-           },
-           nodes: gO(OO),
-           edges: wO(OO)
-         },
-         EO = OO.graph();
-       return void 0 !== EO && (yO.value = structuredClone(EO)), yO
+     function pD(DD, JD, FD) {
+       if (FD || 2 === arguments.length)
+         for (var kD, sD = 0, UD = JD.length; sD < UD; sD++) !kD && sD in JD || (kD || (kD = Array.prototype.slice.call(JD, 0, sD)), kD[sD] = JD[sD]);
+       return DD.concat(kD || Array.prototype.slice.call(JD))
+     }
+     Object.create;
+     "function" === typeof SuppressedError && SuppressedError;
+     var zD = new Map([
+       ["aac", "audio/aac"],
+       ["abw", "application/x-abiword"],
+       ["arc", "application/x-freearc"],
+       ["avif", "image/avif"],
+       ["avi", "video/x-msvideo"],
+       ["azw", "application/vnd.amazon.ebook"],
+       ["bin", "application/octet-stream"],
+       ["bmp", "image/bmp"],
+ ... (99 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L281-L288` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/153.js#L273) · [Before (L281-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/153.js#L281-L288)

```diff
-       return OO.nodes().map((yO => {
-         let EO = OO.node(yO),
-           kO = OO.parent(yO),
-           LO = {
-             v: yO
-           };
-         return void 0 !== EO && (LO.value = EO), void 0 !== kO && (LO.parent = kO), LO
-       }))
+       return "object" === typeof DD && null !== DD
```

#### 12. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L292-L298` → after: `L277-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L277-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/153.js#L277-L278) · [Before (L292-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/153.js#L292-L298)

```diff
-       return OO.edges().map((yO => {
-         let EO = OO.edge(yO),
-           kO = {
-             v: yO.v,
-             w: yO.w
-           };
-         return void 0 !== yO.name && (kO.name = yO.name), void 0 !== EO && (kO.value = EO), kO
+       return BD(DD.target.files).map((function(DD) {
+         return jD(DD)
```

#### 13. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L303-L312` → after: `L283-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L283-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/153.js#L283-L296) · [Before (L303-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/153.js#L303-L312)

```diff
-       let yO = new BO(OO.options);
-       return void 0 !== OO.value && yO.setGraph(OO.value), OO.nodes.forEach((OO => {
-         yO.setNode(OO.v, OO.value), OO.parent && yO.setParent(OO.v, OO.parent)
-       })), OO.edges.forEach((OO => {
-         yO.setEdge({
-           v: OO.v,
-           w: OO.w,
-           name: OO.name
-         }, OO.value)
-       })), yO
+       return xD(this, void 0, void 0, (function() {
+         return dD(this, (function(JD) {
+           switch (JD.label) {
+             case 0:
+               return [4, Promise.all(DD.map((function(DD) {
+                 return DD.getFile()
+               })))];
+             case 1:
+               return [2, JD.sent().map((function(DD) {
+                 return jD(DD)
+               }))]
+           }
+         }))
+       }))
```

#### 14. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L337-L375` → after: `L299-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L299-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/153.js#L299-L300) · [Before (L337-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/153.js#L337-L375)

```diff
-     function RO(OO, yO, EO, kO) {
-       return function(OO, yO, EO, kO) {
-         let LO, zO = {},
-           nO = 0,
-           dO = OO.nodes(),
-           BO = function(OO) {
-             let yO = zO[OO.v],
-               kO = zO[OO.w];
-             if (!yO || !kO) return;
-             let nO = EO(OO);
-             yO.distance + nO < kO.distance && (zO[OO.w] = {
-               distance: yO.distance + nO,
-               predecessor: OO.v
-             }, LO = !0)
-           },
-           HO = function() {
- ... (23 more removed lines; see GitHub link above)
+     function rD(DD, JD) {
+       return xD(this, void 0, void 0, (function() {
```

#### 15. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L377-L378` → after: `L302-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L302-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/153.js#L302-L316) · [Before (L377-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/153.js#L377-L378)

```diff
-         return null != (EO = OO.outEdges(yO)) ? EO : []
-       })
+         return dD(this, (function(kD) {
+           switch (kD.label) {
+             case 0:
+               return DD.items ? (FD = BD(DD.items).filter((function(DD) {
+                 return "file" === DD.kind
+               })), "drop" !== JD ? [2, FD] : [4, Promise.all(FD.map(LD))]) : [3, 2];
+             case 1:
+               return [2, GD(SD(kD.sent()))];
+             case 2:
+               return [2, GD(BD(DD.files).map((function(DD) {
+                 return jD(DD)
+               })))]
+           }
+         }))
+       }))
```

#### 16. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L382-L383` → after: `L320-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L320-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/153.js#L320-L323) · [Before (L382-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/153.js#L382-L383)

```diff
-       let yO, EO = {},
-         kO = [];
+       return DD.filter((function(DD) {
+         return -1 === tD.indexOf(DD.name)
+       }))
+     }
```

#### 17. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L385-L387` → after: `L325-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L325-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/153.js#L325-L329) · [Before (L385-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/153.js#L385-L387)

```diff
-       function LO(kO) {
-         var zO, nO;
-         kO in EO || (EO[kO] = !0, yO.push(kO), null == (zO = OO.successors(kO)) || zO.forEach(LO), null == (nO = OO.predecessors(kO)) || nO.forEach(LO))
+     function BD(DD) {
+       if (null === DD) return [];
+       for (var JD = [], FD = 0; FD < DD.length; FD++) {
+         var kD = DD[FD];
+         JD.push(kD)
```

#### 18. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L389-L391` → after: `L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/153.js#L331) · [Before (L389-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/153.js#L389-L391)

```diff
-       return OO.nodes().forEach((function(OO) {
-         yO = [], LO(OO), yO.length && kO.push(yO)
-       })), kO
+       return JD
```

#### 19. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L462-L491` → after: `L334-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L334-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/153.js#L334-L337) · [Before (L462-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/153.js#L462-L491)

```diff
-     function fO(OO, yO, EO, kO) {
-       return function(OO, yO, EO, kO) {
-         let LO, zO, nO = {},
-           dO = new cO,
-           BO = function(OO) {
-             let yO = OO.v !== LO ? OO.v : OO.w,
-               kO = nO[yO];
-             if (!kO) return;
-             let BO = EO(OO),
-               HO = zO.distance + BO;
-             if (BO < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + OO + " Weight: " + BO);
-             HO < kO.distance && (kO.distance = HO, kO.predecessor = LO, dO.decrease(yO, HO))
-           };
-         for (OO.nodes().forEach((function(OO) {
-             let EO = OO === yO ? 0 : Number.POSITIVE_INFINITY;
-             nO[OO] = {
- ... (14 more removed lines; see GitHub link above)
+     function LD(DD) {
+       if ("function" !== typeof DD.webkitGetAsEntry) return fD(DD);
+       var JD = DD.webkitGetAsEntry();
+       return JD && JD.isDirectory ? qD(JD) : fD(DD)
```

#### 20. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L494-L497` → after: `L340-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L340-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/153.js#L340-L343) · [Before (L494-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/153.js#L494-L497)

```diff
-     function GO(OO, yO, EO) {
-       return OO.nodes().reduce((function(kO, LO) {
-         return kO[LO] = fO(OO, LO, yO, EO), kO
-       }), {})
+     function SD(DD) {
+       return DD.reduce((function(DD, JD) {
+         return pD(pD([], uD(DD), !1), uD(Array.isArray(JD) ? SD(JD) : [JD]), !1)
+       }), [])
```

#### 21. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L501-L534` → after: `L347-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L347-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/153.js#L347-L350) · [Before (L501-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/153.js#L501-L534)

```diff
-       let yO = 0,
-         EO = [],
-         kO = {},
-         LO = [];
- 
-       function zO(nO) {
-         var dO;
-         let BO = kO[nO] = {
-           onStack: !0,
-           lowlink: yO,
-           index: yO++
-         };
-         if (EO.push(nO), null == (dO = OO.successors(nO)) || dO.forEach((function(OO) {
-             if (OO in kO) {
-               let yO = kO[OO];
-               null != yO && yO.onStack && (BO.lowlink = Math.min(BO.lowlink, yO.index))
- ... (18 more removed lines; see GitHub link above)
+       var JD = DD.getAsFile();
+       if (!JD) return Promise.reject("".concat(DD, " is not a File"));
+       var FD = jD(JD);
+       return Promise.resolve(FD)
```

#### 22. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L538-L541` → after: `L354-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L354-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/153.js#L354-L357) · [Before (L538-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/153.js#L538-L541)

```diff
-       return ZO(OO).filter((function(yO) {
-         var EO;
-         let kO = yO[0];
-         return !!kO && (yO.length > 1 || 1 === yO.length && (null != (EO = OO.outEdges(kO, kO)) ? EO : []).length > 0)
+       return xD(this, void 0, void 0, (function() {
+         return dD(this, (function(JD) {
+           return [2, DD.isDirectory ? qD(DD) : ID(DD)]
+         }))
```

#### 23. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L546-L579` → after: `L361-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L361-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/153.js#L361-L388) · [Before (L546-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/153.js#L546-L579)

```diff
-     function pO(OO, yO, EO) {
-       return function(OO, yO, EO) {
-         let kO = {},
-           LO = OO.nodes();
-         return LO.forEach((function(OO) {
-           let zO = {};
-           kO[OO] = zO, zO[OO] = {
-             distance: 0,
-             predecessor: ""
-           }, LO.forEach((function(yO) {
-             OO !== yO && (zO[yO] = {
-               distance: Number.POSITIVE_INFINITY,
-               predecessor: ""
-             })
-           })), EO(OO).forEach((function(EO) {
-             let kO = EO.v === OO ? EO.w : EO.v,
- ... (18 more removed lines; see GitHub link above)
+     function qD(DD) {
+       var JD = DD.createReader();
+       return new Promise((function(DD, FD) {
+         var kD = [];
+         ! function sD() {
+           var UD = this;
+           JD.readEntries((function(JD) {
+             return xD(UD, void 0, void 0, (function() {
+               var UD, xD, uD;
+               return dD(this, (function(dD) {
+                 switch (dD.label) {
+                   case 0:
+                     if (JD.length) return [3, 5];
+                     dD.label = 1;
+                   case 1:
+                     return dD.trys.push([1, 3, , 4]), [4, Promise.all(kD)];
+ ... (12 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L582-L586` → after: `L393-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L393-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/153.js#L393-L394) · [Before (L582-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/153.js#L582-L586)

```diff
-         })), kO
-       }(OO, yO || JO, EO || function(yO) {
-         var EO;
-         return null != (EO = OO.outEdges(yO)) ? EO : []
-       })
+         }()
+       }))
```

#### 25. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L595-L603` → after: `L398-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L398-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/153.js#L398-L409) · [Before (L595-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/153.js#L595-L603)

```diff
-       let yO = {},
-         EO = {},
-         kO = [];
-       if (OO.sinks().forEach((function LO(zO) {
-           var nO;
-           if (zO in EO) throw new mO;
-           zO in yO || (EO[zO] = !0, yO[zO] = !0, null == (nO = OO.predecessors(zO)) || nO.forEach(LO), delete EO[zO], kO.push(zO))
-         })), Object.keys(yO).length !== OO.nodeCount()) throw new mO;
-       return kO
+       return xD(this, void 0, void 0, (function() {
+         return dD(this, (function(JD) {
+           return [2, new Promise((function(JD, FD) {
+             DD.file((function(FD) {
+               var kD = jD(FD, DD.fullPath);
+               JD(kD)
+             }), (function(DD) {
+               FD(DD)
+             }))
+           }))]
+         }))
+       }))
```

#### 26. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L607-L613` → after: `L414-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L414-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/153.js#L414-L420) · [Before (L607-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/153.js#L607-L613)

```diff
-       try {
-         jO(OO)
-       } catch (yO) {
-         if (yO instanceof mO) return !1;
-         throw yO
-       }
-       return !0
+       return function(DD) {
+         if (Array.isArray(DD)) return mD(DD)
+       }(DD) || function(DD) {
+         if ("undefined" !== typeof Symbol && null != DD[Symbol.iterator] || null != DD["@@iterator"]) return Array.from(DD)
+       }(DD) || iD(DD) || function() {
+         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       }()
```

#### 27. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L616-L626` → after: `L423-L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L423-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/153.js#L423-L431) · [Before (L616-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/153.js#L616-L626)

```diff
-     function oO(OO, yO, EO, kO, LO) {
-       Array.isArray(yO) || (yO = [yO]);
-       let zO = yO => {
-           var EO;
-           return null != (EO = OO.isDirected() ? OO.successors(yO) : OO.neighbors(yO)) ? EO : []
-         },
-         nO = {};
-       return yO.forEach((function(yO) {
-         if (!OO.hasNode(yO)) throw new Error("Graph does not have node: " + yO);
-         LO = iO(OO, yO, "post" === EO, nO, zO, kO, LO)
-       })), LO
+     function ZD(DD, JD) {
+       var FD = Object.keys(DD);
+       if (Object.getOwnPropertySymbols) {
+         var kD = Object.getOwnPropertySymbols(DD);
+         JD && (kD = kD.filter((function(JD) {
+           return Object.getOwnPropertyDescriptor(DD, JD).enumerable
+         }))), FD.push.apply(FD, kD)
+       }
+       return FD
```

#### 28. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L629-L632` → after: `L434-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L434-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/153.js#L434-L443) · [Before (L629-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/153.js#L629-L632)

```diff
-     function iO(OO, yO, EO, kO, LO, zO, nO) {
-       return yO in kO || (kO[yO] = !0, EO || (nO = zO(nO, yO)), LO(yO).forEach((function(yO) {
-         nO = iO(OO, yO, EO, kO, LO, zO, nO)
-       })), EO && (nO = zO(nO, yO))), nO
+     function VD(DD) {
+       for (var JD = 1; JD < arguments.length; JD++) {
+         var FD = null != arguments[JD] ? arguments[JD] : {};
+         JD % 2 ? ZD(Object(FD), !0).forEach((function(JD) {
+           bD(DD, JD, FD[JD])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(FD)) : ZD(Object(FD)).forEach((function(JD) {
+           Object.defineProperty(DD, JD, Object.getOwnPropertyDescriptor(FD, JD))
+         }))
+       }
+       return DD
```

#### 29. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L636-L638` → after: `L447-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L447-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/153.js#L447-L452) · [Before (L636-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/153.js#L636-L638)

```diff
-       return oO(OO, yO, EO, (function(OO, yO) {
-         return OO.push(yO), OO
-       }), [])
+       return JD in DD ? Object.defineProperty(DD, JD, {
+         value: FD,
+         enumerable: !0,
+         configurable: !0,
+         writable: !0
+       }) : DD[JD] = FD, DD
```

#### 30. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L642` → after: `L456-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L456-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/153.js#L456-L478) · [Before (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/153.js#L642)

```diff
-       return lO(OO, yO, "post")
+       return function(DD) {
+         if (Array.isArray(DD)) return DD
+       }(DD) || function(DD, JD) {
+         var FD = null == DD ? null : "undefined" !== typeof Symbol && DD[Symbol.iterator] || DD["@@iterator"];
+         if (null == FD) return;
+         var kD, sD, UD = [],
+           xD = !0,
+           dD = !1;
+         try {
+           for (FD = FD.call(DD); !(xD = (kD = FD.next()).done) && (UD.push(kD.value), !JD || UD.length !== JD); xD = !0);
+         } catch (uD) {
+           dD = !0, sD = uD
+         } finally {
+           try {
+             xD || null == FD.return || FD.return()
+           } finally {
+ ... (7 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L646` → after: `L482-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L482-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/153.js#L482-L486) · [Before (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/153.js#L646)

```diff
-       return lO(OO, yO, "pre")
+       if (DD) {
+         if ("string" === typeof DD) return mD(DD, JD);
+         var FD = Object.prototype.toString.call(DD).slice(8, -1);
+         return "Object" === FD && DD.constructor && (FD = DD.constructor.name), "Map" === FD || "Set" === FD ? Array.from(DD) : "Arguments" === FD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FD) ? mD(DD, JD) : void 0
+       }
```

#### 32. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L650-L677` → after: `L490-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L490-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/153.js#L490-L491) · [Before (L650-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/153.js#L650-L677)

```diff
-       var EO;
-       let kO, LO = new BO,
-         zO = {},
-         nO = new cO;
- 
-       function dO(OO) {
-         let EO = OO.v === kO ? OO.w : OO.v,
-           LO = nO.priority(EO);
-         if (void 0 !== LO) {
-           let dO = yO(OO);
-           dO < LO && (zO[EO] = kO, nO.decrease(EO, dO))
-         }
-       }
-       if (0 === OO.nodeCount()) return LO;
-       OO.nodes().forEach((function(OO) {
-         nO.add(OO, Number.POSITIVE_INFINITY), LO.setNode(OO)
- ... (12 more removed lines; see GitHub link above)
+       (null == JD || JD > DD.length) && (JD = DD.length);
+       for (var FD = 0, kD = new Array(JD); FD < JD; FD++) kD[FD] = DD[FD];
```

#### 33. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L680-L699` → after: `L494-L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L494-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/153.js#L494-L503) · [Before (L680-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/153.js#L680-L699)

```diff
- 
-     function xO(OO, yO, EO, kO) {
-       return function(OO, yO, EO, kO) {
-         if (void 0 === EO) return fO(OO, yO, EO, kO);
-         let LO = !1,
-           zO = OO.nodes();
-         for (let nO = 0; nO < zO.length; nO++) {
-           let dO = zO[nO];
-           if (void 0 === dO) continue;
-           let BO = kO(dO);
-           for (let OO = 0; OO < BO.length; OO++) {
-             let yO = BO[OO];
-             if (!yO) continue;
-             let kO = yO.v === dO ? yO.v : yO.w;
-             EO({
-               v: kO,
- ... (4 more removed lines; see GitHub link above)
+     var KD = "file-invalid-type",
+       ED = "file-too-large",
+       YD = "file-too-small",
+       MD = "too-many-files",
+       ND = function(DD) {
+         DD = Array.isArray(DD) && 1 === DD.length ? DD[0] : DD;
+         var JD = Array.isArray(DD) ? "one of ".concat(DD.join(", ")) : DD;
+         return {
+           code: KD,
+           message: "File type must be ".concat(JD)
```

#### 34. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L701-L705` → after: `L505-L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L505-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/153.js#L505-L525) · [Before (L701-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/153.js#L701-L705)

```diff
-         return fO(OO, yO, EO, kO)
-       }(OO, yO, EO, null != kO ? kO : yO => {
-         var EO;
-         return null != (EO = OO.outEdges(yO)) ? EO : []
-       })
+       },
+       aD = function(DD) {
+         return {
+           code: ED,
+           message: "File is larger than ".concat(DD, " ").concat(1 === DD ? "byte" : "bytes")
+         }
+       },
+       RD = function(DD) {
+         return {
+           code: YD,
+           message: "File is smaller than ".concat(DD, " ").concat(1 === DD ? "byte" : "bytes")
+         }
+       },
+       HD = {
+         code: MD,
+         message: "Too many files"
+ ... (5 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L709-L712` → after: `L528-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L528-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/153.js#L528-L536) · [Before (L709-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/153.js#L709-L712)

```diff
-     function IO(OO, yO, EO, kO) {
-       let LO = kO;
-       for (; OO.hasNode(LO);) LO = MO(kO);
-       return EO.dummy = yO, OO.setNode(LO, EO), LO
+     function gD(DD, JD, FD) {
+       if (vD(DD.size))
+         if (vD(JD) && vD(FD)) {
+           if (DD.size > FD) return [!1, aD(FD)];
+           if (DD.size < JD) return [!1, RD(JD)]
+         } else {
+           if (vD(JD) && DD.size < JD) return [!1, RD(JD)];
+           if (vD(FD) && DD.size > FD) return [!1, aD(FD)]
+         } return [!0, null]
```

#### 36. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L716-L723` → after: `L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/153.js#L540) · [Before (L716-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/153.js#L716-L723)

```diff
-       let yO = new NO({
-         multigraph: OO.isMultigraph()
-       }).setGraph(OO.graph());
-       return OO.nodes().forEach((EO => {
-         OO.children(EO).length || yO.setNode(EO, OO.node(EO))
-       })), OO.edges().forEach((EO => {
-         yO.setEdge(EO, OO.edge(EO))
-       })), yO
+       return void 0 !== DD && null !== DD
```

#### 37. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L726-L737` → after: `L543-L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L543-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/153.js#L543-L544) · [Before (L726-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/153.js#L726-L737)

```diff
-     function XO(OO, yO) {
-       let EO, kO, LO = OO.x,
-         zO = OO.y,
-         nO = yO.x - LO,
-         dO = yO.y - zO,
-         BO = OO.width / 2,
-         HO = OO.height / 2;
-       if (!nO && !dO) throw new Error("Not possible to find intersection inside of the rectangle");
-       return Math.abs(dO) * BO > Math.abs(nO) * HO ? (dO < 0 && (HO = -HO), EO = HO * nO / dO, kO = HO) : (nO < 0 && (BO = -BO), EO = BO, kO = BO * dO / nO), {
-         x: LO + EO,
-         y: zO + kO
-       }
+     function PD(DD) {
+       return "function" === typeof DD.isPropagationStopped ? DD.isPropagationStopped() : "undefined" !== typeof DD.cancelBubble && DD.cancelBubble
```

#### 38. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L741-L746` → after: `L548-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L548-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/153.js#L548-L550) · [Before (L741-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/153.js#L741-L746)

```diff
-       let yO = Oy(WO(OO) + 1).map((() => []));
-       return OO.nodes().forEach((EO => {
-         let kO = OO.node(EO),
-           LO = kO.rank;
-         void 0 !== LO && (yO[LO] || (yO[LO] = []), yO[LO][kO.order] = EO)
-       })), yO
+       return DD.dataTransfer ? Array.prototype.some.call(DD.dataTransfer.types, (function(DD) {
+         return "Files" === DD || "application/x-moz-file" === DD
+       })) : !!DD.target && !!DD.target.files
```

#### 39. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L749-L754` → after: `L553-L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L553-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/153.js#L553-L554) · [Before (L749-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/153.js#L749-L754)

```diff
-     function CO(OO, yO, EO, kO) {
-       let LO = {
-         width: 0,
-         height: 0
-       };
-       return arguments.length >= 4 && (LO.rank = EO, LO.order = kO), IO(OO, "border", LO, yO)
+     function OD(DD) {
+       DD.preventDefault()
```

#### 40. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L758-L769` → after: `L557-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L557-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/153.js#L557-L563) · [Before (L758-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/153.js#L758-L769)

```diff
-     function rO(OO, yO) {
-       if (yO.length > PO) {
-         let EO = function(OO) {
-           let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PO,
-             EO = [];
-           for (let kO = 0; kO < OO.length; kO += yO) {
-             let LO = OO.slice(kO, kO + yO);
-             EO.push(LO)
-           }
-           return EO
-         }(yO);
-         return OO(...EO.map((yO => OO(...yO))))
+     function QD() {
+       for (var DD = arguments.length, JD = new Array(DD), FD = 0; FD < DD; FD++) JD[FD] = arguments[FD];
+       return function(DD) {
+         for (var FD = arguments.length, kD = new Array(FD > 1 ? FD - 1 : 0), sD = 1; sD < FD; sD++) kD[sD - 1] = arguments[sD];
+         return JD.some((function(JD) {
+           return !PD(DD) && JD && JD.apply(void 0, [DD].concat(kD)), PD(DD)
+         }))
```

#### 41. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L775-L788` → after: `L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/153.js#L568) · [Before (L775-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/153.js#L775-L788)

```diff
-       let yO = OO.nodes().map((yO => {
-         let EO = OO.node(yO).rank;
-         return void 0 === EO ? Number.MIN_VALUE : EO
-       }));
-       return rO(Math.max, yO)
-     }
- 
-     function AO(OO, yO) {
-       let EO = Date.now();
-       try {
-         return yO()
-       } finally {
-         console.log(OO + " time: " + (Date.now() - EO) + "ms")
-       }
+       return "audio/*" === DD || "video/*" === DD || "image/*" === DD || "text/*" === DD || /\w+\/[-+.\w]+/g.test(DD)
```

#### 42. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L791-L792` → after: `L571-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L571-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/153.js#L571-L572) · [Before (L791-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/153.js#L791-L792)

```diff
-     function eO(OO, yO) {
-       return yO()
+     function wD(DD) {
+       return /^.*\.[\w]+$/.test(DD)
```

#### 43. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L794` → after: `L574-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L574-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/153.js#L574-L577) · [Before (L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/153.js#L794)

```diff
-     var SO = 0;
+     var WD = ["children"],
+       AD = ["open"],
+       DJ = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
+       JJ = ["refKey", "onChange", "onClick"];
```

#### 44. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L797` → after: `L580-L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L580-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/153.js#L580-L586) · [Before (L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/153.js#L797)

```diff
-       return OO + "" + ++SO
+       return function(DD) {
+         if (Array.isArray(DD)) return UJ(DD)
+       }(DD) || function(DD) {
+         if ("undefined" !== typeof Symbol && null != DD[Symbol.iterator] || null != DD["@@iterator"]) return Array.from(DD)
+       }(DD) || sJ(DD) || function() {
+         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       }()
```

#### 45. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L801-L807` → after: `L590-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L590-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/153.js#L590-L612) · [Before (L801-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/153.js#L801-L807)

```diff
-       let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-       null == yO && (yO = OO, OO = 0);
-       let kO = OO => OO < yO;
-       EO < 0 && (kO = OO => yO < OO);
-       let LO = [];
-       for (let zO = OO; kO(zO); zO += EO) LO.push(zO);
-       return LO
+       return function(DD) {
+         if (Array.isArray(DD)) return DD
+       }(DD) || function(DD, JD) {
+         var FD = null == DD ? null : "undefined" !== typeof Symbol && DD[Symbol.iterator] || DD["@@iterator"];
+         if (null == FD) return;
+         var kD, sD, UD = [],
+           xD = !0,
+           dD = !1;
+         try {
+           for (FD = FD.call(DD); !(xD = (kD = FD.next()).done) && (UD.push(kD.value), !JD || UD.length !== JD); xD = !0);
+         } catch (uD) {
+           dD = !0, sD = uD
+         } finally {
+           try {
+             xD || null == FD.return || FD.return()
+           } finally {
+ ... (7 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L811-L813` → after: `L616-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L616-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/153.js#L616-L620) · [Before (L811-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/153.js#L811-L813)

```diff
-       let EO = {};
-       for (let kO of yO) void 0 !== OO[kO] && (EO[kO] = OO[kO]);
-       return EO
+       if (DD) {
+         if ("string" === typeof DD) return UJ(DD, JD);
+         var FD = Object.prototype.toString.call(DD).slice(8, -1);
+         return "Object" === FD && DD.constructor && (FD = DD.constructor.name), "Map" === FD || "Set" === FD ? Array.from(DD) : "Arguments" === FD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FD) ? UJ(DD, JD) : void 0
+       }
```

#### 47. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L817-L821` → after: `L624-L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L624-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/153.js#L624-L626) · [Before (L817-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/153.js#L817-L821)

```diff
-       let EO;
-       return EO = "string" == typeof yO ? OO => OO[yO] : yO, Object.entries(OO).reduce(((OO, yO) => {
-         let [kO, LO] = yO;
-         return OO[kO] = EO(LO, kO), OO
-       }), {})
+       (null == JD || JD > DD.length) && (JD = DD.length);
+       for (var FD = 0, kD = new Array(JD); FD < JD; FD++) kD[FD] = DD[FD];
+       return kD
```

#### 48. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L825-L842` → after: `L629-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L629-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/153.js#L629-L637) · [Before (L825-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/153.js#L825-L842)

```diff
-     function Ly(OO, yO, EO) {
-       var kO, LO, zO, nO, dO, BO;
-       if (!(OO && yO && EO && "edge" === yO.dummy && "edge" === EO.dummy && yO.edgeObj && EO.edgeObj && OO[yO.edgeObj.v] && OO[EO.edgeObj.v] && OO[yO.edgeObj.w] && OO[EO.edgeObj.w])) return 0;
-       let HO = !0;
-       yO.edgeObj.w === EO.edgeObj.w && (HO = !1);
-       let QO = HO ? null != (LO = null == (kO = OO[yO.edgeObj.v]) ? void 0 : kO.rank) ? LO : NaN : null != (nO = null == (zO = OO[yO.edgeObj.w]) ? void 0 : zO.rank) ? nO : NaN,
-         hO = Object.entries(OO).find((OO => {
-           var EO, kO;
-           return (null == (EO = OO[1].edgeObj) ? void 0 : EO.v) === yO.edgeObj.v && (null == (kO = OO[1].edgeObj) ? void 0 : kO.w) === yO.edgeObj.w && OO[1].rank === QO
-         })),
-         VO = Object.entries(OO).find((OO => {
-           var yO, kO;
-           return (null == (yO = OO[1].edgeObj) ? void 0 : yO.v) === EO.edgeObj.v && (null == (kO = OO[1].edgeObj) ? void 0 : kO.w) === EO.edgeObj.w && OO[1].rank === QO
-         }));
-       if (!hO || !VO) return 0;
-       let tO = null != (dO = hO[1].order) ? dO : NaN,
- ... (2 more removed lines; see GitHub link above)
+     function xJ(DD, JD) {
+       var FD = Object.keys(DD);
+       if (Object.getOwnPropertySymbols) {
+         var kD = Object.getOwnPropertySymbols(DD);
+         JD && (kD = kD.filter((function(JD) {
+           return Object.getOwnPropertyDescriptor(DD, JD).enumerable
+         }))), FD.push.apply(FD, kD)
+       }
+       return FD
```

#### 49. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L847-L947` → after: `L641-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L641-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/153.js#L641-L649) · [Before (L847-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/153.js#L847-L947)

```diff
-       OO._prev._next = OO._next, OO._next._prev = OO._prev, delete OO._next, delete OO._prev
-     }
- 
-     function dy(OO, yO) {
-       if ("_next" !== OO && "_prev" !== OO) return yO
-     }
-     var By = class {
-         constructor() {
-           LO(this, "_sentinel");
-           let OO = {};
-           OO._next = OO._prev = OO, this._sentinel = OO
-         }
-         dequeue() {
-           let OO = this._sentinel,
-             yO = OO._prev;
-           if (yO !== OO) return ny(yO), yO
- ... (85 more removed lines; see GitHub link above)
+       for (var JD = 1; JD < arguments.length; JD++) {
+         var FD = null != arguments[JD] ? arguments[JD] : {};
+         JD % 2 ? xJ(Object(FD), !0).forEach((function(JD) {
+           uJ(DD, JD, FD[JD])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(FD)) : xJ(Object(FD)).forEach((function(JD) {
+           Object.defineProperty(DD, JD, Object.getOwnPropertyDescriptor(FD, JD))
+         }))
+       }
+       return DD
```

#### 50. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L951-L1030` → after: `L653-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L653-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/153.js#L653-L658) · [Before (L951-L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/153.js#L951-L1030)

```diff
-       var kO, LO, zO;
-       EO.out ? EO.in ? null == (zO = OO[EO.out - EO.in + yO]) || zO.enqueue(EO) : null == (LO = OO[OO.length - 1]) || LO.enqueue(EO) : null == (kO = OO[0]) || kO.enqueue(EO)
-     }
- 
-     function ty(OO, yO) {
-       var EO;
-       ("greedy" === OO.graph().acyclicer ? Qy(OO, (EO = OO, OO => EO.edge(OO).weight)) : function(OO, yO) {
-         let EO = [],
-           kO = {},
-           LO = {};
- 
-         function zO(yO) {
-           Object.hasOwn(LO, yO) || (LO[yO] = !0, kO[yO] = !0, OO.outEdges(yO).forEach((OO => {
-             Object.hasOwn(kO, OO.w) ? EO.push(OO) : zO(OO.w)
-           })), delete kO[yO])
-         }
- ... (64 more removed lines; see GitHub link above)
+       return JD in DD ? Object.defineProperty(DD, JD, {
+         value: FD,
+         enumerable: !0,
+         configurable: !0,
+         writable: !0
+       }) : DD[JD] = FD, DD
```

#### 51. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1034-L1044` → after: `L662-L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L662-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/153.js#L662-L673) · [Before (L1034-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/153.js#L1034-L1044)

```diff
-       return OO.node(yO.w).rank - OO.node(yO.v).rank - OO.edge(yO).minlen
-     }
-     var Dy = function(OO) {
-       let yO = new NO({
-           directed: !1
-         }),
-         EO = OO.nodes();
-       if (0 === EO.length) throw new Error("Graph must have at least one node");
-       let kO, LO, zO = EO[0],
-         nO = OO.nodeCount();
-       for (yO.setNode(zO, {}); Uy(yO, OO) < nO && (kO = Ry(yO, OO), kO);) LO = yO.hasNode(kO.v) ? by(OO, kO) : -by(OO, kO), Ky(yO, OO, LO);
+       if (null == DD) return {};
+       var FD, kD, sD = function(DD, JD) {
+         if (null == DD) return {};
+         var FD, kD, sD = {},
+           UD = Object.keys(DD);
+         for (kD = 0; kD < UD.length; kD++) FD = UD[kD], JD.indexOf(FD) >= 0 || (sD[FD] = DD[FD]);
+         return sD
+       }(DD, JD);
+       if (Object.getOwnPropertySymbols) {
+         var UD = Object.getOwnPropertySymbols(DD);
+         for (kD = 0; kD < UD.length; kD++) FD = UD[kD], JD.indexOf(FD) >= 0 || Object.prototype.propertyIsEnumerable.call(DD, FD) && (sD[FD] = DD[FD])
+       }
```

#### 52. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1153-L1166` → after: `L676-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L676-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/153.js#L676-L699) · [Before (L1153-L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/153.js#L1153-L1166)

```diff
- 
-     function sy(OO, yO, EO, kO) {
-       let LO = EO.v,
-         zO = EO.w;
-       OO.removeEdge(LO, zO), OO.setEdge(kO.v, kO.w, {}), Jy(OO), Zy(OO, yO),
-         function(OO, yO) {
-           let EO = OO.nodes().find((yO => !OO.node(yO).parent));
-           if (!EO) return;
-           let kO = cy(OO, [EO]);
-           kO = kO.slice(1), kO.forEach((EO => {
-             let kO = OO.node(EO).parent,
-               LO = yO.edge(EO, kO),
-               zO = !1;
-             LO || (LO = yO.edge(kO, EO), zO = !0), yO.node(EO).rank = yO.node(kO).rank + (zO ? LO.minlen : -LO.minlen)
+     var zJ = (0, kD.forwardRef)((function(DD, JD) {
+       var FD = DD.children,
+         sD = eJ(pJ(DD, WD)),
+         UD = sD.open,
+         xD = pJ(sD, AD);
+       return (0, kD.useImperativeHandle)(JD, (function() {
+         return {
+           open: UD
+         }
+       }), [UD]), kD.createElement(kD.Fragment, null, FD(dJ(dJ({}, xD), {}, {
+         open: UD
+       })))
+     }));
+     zJ.displayName = "Dropzone";
+     var jJ = {
+       disabled: !1,
+ ... (8 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1168-L1191` → after: `L701-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L701-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/153.js#L701-L714) · [Before (L1168-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/153.js#L1168-L1191)

```diff
-         }(OO, yO)
-     }
- 
-     function oy(OO, yO, EO) {
-       return EO.low <= yO.lim && yO.lim <= EO.lim
-     }
-     Gy.initLowLimValues = Jy, Gy.initCutValues = Zy, Gy.calcCutValue = vy, Gy.leaveEdge = my, Gy.enterEdge = jy, Gy.exchangeEdges = sy;
-     var iy = function(OO) {
-       let yO = OO.graph().ranker;
-       if ("function" == typeof yO) return yO(OO);
-       switch (yO) {
-         case "network-simplex":
-         default:
-           Ty(OO);
-           break;
-         case "tight-tree":
- ... (8 more removed lines; see GitHub link above)
+         }))
+       },
+       maxSize: 1 / 0,
+       minSize: 0,
+       multiple: !0,
+       maxFiles: 0,
+       preventDropOnDocument: !0,
+       noClick: !1,
+       noKeyboard: !1,
+       noDrag: !1,
+       noDragEventsBubbling: !1,
+       validator: null,
+       useFsAccessApi: !0,
+       autoFocus: !1
```

#### 54. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1193-L1252` → after: `L716-L741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L716-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/153.js#L716-L741) · [Before (L1193-L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/153.js#L1193-L1252)

```diff
-     var ly = wy;
- 
-     function Ty(OO) {
-       fy(OO)
-     }
-     var uy = function(OO) {
-       let yO = function(OO) {
-           let yO = {},
-             EO = 0;
- 
-           function kO(LO) {
-             let zO = EO;
-             OO.children(LO).forEach(kO), yO[LO] = {
-               low: zO,
-               lim: EO++
-             }
- ... (44 more removed lines; see GitHub link above)
+     zJ.defaultProps = jJ, zJ.propTypes = {
+       children: UD().func,
+       accept: UD().objectOf(UD().arrayOf(UD().string)),
+       multiple: UD().bool,
+       preventDropOnDocument: UD().bool,
+       noClick: UD().bool,
+       noKeyboard: UD().bool,
+       noDrag: UD().bool,
+       noDragEventsBubbling: UD().bool,
+       minSize: UD().number,
+       maxSize: UD().number,
+       maxFiles: UD().number,
+       disabled: UD().bool,
+       getFilesFromEvent: UD().func,
+       onFileDialogCancel: UD().func,
+       onFileDialogOpen: UD().func,
+ ... (10 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1254-L1318` → after: `L743-L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L743-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/153.js#L743-L750) · [Before (L1254-L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/153.js#L1254-L1318)

```diff
- 
-     function qy(OO) {
-       let yO = IO(OO, "root", {}, "_root"),
-         EO = function(OO) {
-           let yO = {};
- 
-           function EO(kO, LO) {
-             let zO = OO.children(kO);
-             zO && zO.length && zO.forEach((OO => EO(OO, LO + 1))), yO[kO] = LO
-           }
-           return OO.children(ky).forEach((OO => EO(OO, 1))), yO
-         }(OO),
-         kO = Object.values(EO),
-         LO = rO(Math.max, kO) - 1,
-         zO = 2 * LO + 1;
-       OO.graph().nestingRoot = yO, OO.edges().forEach((yO => OO.edge(yO).minlen *= zO));
- ... (49 more removed lines; see GitHub link above)
+     var tJ = {
+       gC: !1,
+       isFileDialogActive: !1,
+       isDragActive: !1,
+       isDragAccept: !1,
+       isDragReject: !1,
+       acceptedFiles: [],
+       fileRejections: []
```

#### 56. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1321-L1459` → after: `L753-L835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L753-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/153.js#L753-L835) · [Before (L1321-L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/153.js#L1321-L1459)

```diff
-     function Iy(OO, yO, EO, kO, LO, zO) {
-       let nO = {
-           width: 0,
-           height: 0,
-           rank: zO,
-           borderType: yO
-         },
-         dO = LO[yO][zO - 1],
-         BO = IO(OO, "border", nO, EO);
-       LO[yO][zO] = BO, OO.setParent(BO, kO), dO && OO.setEdge(dO, BO, {
-         weight: 1
-       })
-     }
- 
-     function Yy(OO) {
-       var yO;
- ... (123 more removed lines; see GitHub link above)
+     function eJ() {
+       var DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
+         JD = dJ(dJ({}, jJ), DD),
+         FD = JD.accept,
+         sD = JD.disabled,
+         UD = JD.getFilesFromEvent,
+         xD = JD.maxSize,
+         dD = JD.minSize,
+         uD = JD.multiple,
+         pD = JD.maxFiles,
+         zD = JD.onDragEnter,
+         jD = JD.onDragLeave,
+         tD = JD.onDragOver,
+         eD = JD.onDrop,
+         yD = JD.onDropAccepted,
+         hD = JD.onDropRejected,
+ ... (67 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1461-L1494` → after: `L837-L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L837-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/153.js#L837-L845) · [Before (L1461-L1494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/153.js#L1461-L1494)

```diff
-           return yO.filter((OO => !OO.merged)).map((OO => yy(OO, ["vs", "i", "barycenter", "weight"])))
-         }(Object.values(EO).filter((OO => !OO.indegree)))
-     }
- 
-     function Sy(OO, yO, EO, kO, LO) {
-       let zO = {},
-         nO = null,
-         dO = null,
-         BO = LO;
-       "boolean" == typeof yO ? (BO = yO, zO = {}) : yO && (zO = yO, nO = null != EO ? EO : null, dO = null != kO ? kO : null);
-       let HO = function(OO, yO) {
-           let EO = {
-             lhs: [],
-             rhs: []
-           };
-           return OO.forEach((OO => {
- ... (18 more removed lines; see GitHub link above)
+       }), [MD, AD, ED, sJ]);
+       var xJ = (0, kD.useRef)([]),
+         zJ = function(DD) {
+           YD.current && YD.current.contains(DD.target) || (DD.preventDefault(), xJ.current = [])
+         };
+       (0, kD.useEffect)((function() {
+         return SD && (document.addEventListener("dragover", OD, !1), document.addEventListener("drop", zJ, !1)),
+           function() {
+             SD && (document.removeEventListener("dragover", OD), document.removeEventListener("drop", zJ))
```

#### 58. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1496-L1550` → after: `L847-L886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L847-L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/153.js#L847-L886) · [Before (L1496-L1550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/153.js#L1496-L1550)

```diff
-           return EO ? LO.i - kO.i : kO.i - LO.i
-         }
-       }(dO, nO, !!BO));
-       for (let [DO, UO] of Object.entries(zO)) {
-         let OO = QO.findIndex((OO => OO.vs[0] === DO));
-         QO.splice(OO + 1, 0, UO)
-       }
-       wO = My(VO, hO, wO), QO.forEach((OO => {
-         wO += OO.vs.length, VO.push(OO.vs), tO += OO.barycenter * OO.weight, gO += OO.weight, wO = My(VO, hO, wO)
-       }));
-       let bO = {
-         vs: VO.flat(1)
-       };
-       return gO && (bO.barycenter = tO / gO, bO.weight = gO), bO
-     }
- 
- ... (39 more removed lines; see GitHub link above)
+       }), [YD, SD]), (0, kD.useEffect)((function() {
+         return !sD && LD && YD.current && YD.current.focus(),
+           function() {}
+       }), [YD, LD, sD]);
+       var eJ = (0, kD.useCallback)((function(DD) {
+           cD ? cD(DD) : console.error(DD)
+         }), [cD]),
+         rJ = (0, kD.useCallback)((function(DD) {
+           DD.preventDefault(), DD.persist(), bJ(DD), xJ.current = [].concat(FJ(xJ.current), [DD.target]), lD(DD) && Promise.resolve(UD(DD)).then((function(JD) {
+             if (!PD(DD) || ID) {
+               var FD = JD.length,
+                 kD = FD > 0 && function(DD) {
+                   var JD = DD.files,
+                     FD = DD.accept,
+                     kD = DD.minSize,
+                     sD = DD.maxSize,
+ ... (24 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1552-L1634` → after: `L888-L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L888-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/153.js#L888-L936) · [Before (L1552-L1634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/153.js#L1552-L1634)

```diff
-           }
-         }))
-       }(OO, UO);
-       fO.forEach((yO => {
-         if (OO.children(yO.v).length) {
-           let {
-             result: kO
-           } = OE(OO, yO.v, EO, bO, DO);
-           FO[yO.v] = kO, Object.hasOwn(kO, "barycenter") && function(OO, yO) {
-             void 0 !== OO.barycenter ? (OO.barycenter = (OO.barycenter * OO.weight + yO.barycenter * yO.weight) / (OO.weight + yO.weight), OO.weight += yO.weight) : (OO.barycenter = yO.barycenter, OO.weight = yO.weight)
-           }(yO, kO)
-         }
-       }));
-       let GO = ey(fO, EO);
-       ! function(OO, yO) {
-         OO.forEach((OO => {
- ... (67 more removed lines; see GitHub link above)
+           })).catch((function(DD) {
+             return eJ(DD)
+           }))
+         }), [UD, zD, eJ, ID, iD, dD, xD, uD, pD, ZD]),
+         GJ = (0, kD.useCallback)((function(DD) {
+           DD.preventDefault(), DD.persist(), bJ(DD);
+           var JD = lD(DD);
+           if (JD && DD.dataTransfer) try {
+             DD.dataTransfer.dropEffect = "copy"
+           } catch (FD) {}
+           return JD && tD && tD(DD), !1
+         }), [tD, ID]),
+         BJ = (0, kD.useCallback)((function(DD) {
+           DD.preventDefault(), DD.persist(), bJ(DD);
+           var JD = xJ.current.filter((function(DD) {
+               return YD.current && YD.current.contains(DD)
+ ... (33 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1636-L1638` → after: `L938-L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L938-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/153.js#L938-L950) · [Before (L1636-L1638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/153.js#L1636-L1638)

```diff
-           })), Object.hasOwn(nO, "minRank") && zO.setNode(kO, {
-             borderLeft: nO.borderLeft[yO],
-             borderRight: nO.borderRight[yO]
+           })), FD.splice(0)), RD({
+             acceptedFiles: FD,
+             fileRejections: kD,
+             type: "setFiles"
+           }), eD && eD(FD, kD, JD), kD.length > 0 && hD && hD(kD, JD), FD.length > 0 && yD && yD(FD, JD)
+         }), [RD, uD, iD, dD, xD, pD, eD, yD, hD, ZD]),
+         SJ = (0, kD.useCallback)((function(DD) {
+           DD.preventDefault(), DD.persist(), bJ(DD), xJ.current = [], lD(DD) && Promise.resolve(UD(DD)).then((function(JD) {
+             PD(DD) && !ID || LJ(JD, DD)
+           })).catch((function(DD) {
+             return eJ(DD)
+           })), RD({
+             type: "reset"
```

#### 61. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1640-L1765` → after: `L952-L974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L952-L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/153.js#L952-L974) · [Before (L1640-L1765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/153.js#L1640-L1765)

```diff
-         }
-       })), zO
-     }
- 
-     function EE(OO) {
-       let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-         EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       if ("function" == typeof yO.customOrder) return void yO.customOrder(OO, EE);
-       let kO = WO(OO),
-         LO = kE(OO, Oy(1, kO + 1), "inEdges"),
-         zO = kE(OO, Oy(kO - 1, -1, -1), "outEdges"),
-         nO = ry(OO, EO);
-       if (zE(OO, nO), yO.disableOptimalOrderHeuristic) return;
-       let dO, BO = Number.POSITIVE_INFINITY,
-         HO = yO.constraints || [];
-       for (let QO = 0, hO = 0; hO < 4; ++QO, ++hO) {
- ... (110 more removed lines; see GitHub link above)
+         }), [UD, LJ, eJ, ID]),
+         fJ = (0, kD.useCallback)((function() {
+           if (sJ.current) {
+             RD({
+               type: "openDialog"
+             }), KD();
+             var DD = {
+               multiple: uD,
+               types: mD
+             };
+             window.showOpenFilePicker(DD).then((function(DD) {
+               return UD(DD)
+             })).then((function(DD) {
+               LJ(DD, null), RD({
+                 type: "closeDialog"
+               })
+ ... (7 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1767-L1779` → after: `L976-L1042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L976-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/153.js#L976-L1042) · [Before (L1767-L1779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/153.js#L1767-L1779)

```diff
-           })), LO
-         }(OO, yO, EO, LO),
-         dO = LO ? "borderLeft" : "borderRight";
- 
-       function BO(OO, yO) {
-         let EO = nO.nodes().slice(),
-           kO = {},
-           LO = EO.pop();
-         for (; LO;) {
-           if (kO[LO]) OO(LO);
-           else {
-             kO[LO] = !0, EO.push(LO);
-             for (let OO of yO(LO)) EO.push(OO)
+           } else MD.current && (RD({
+             type: "openDialog"
+           }), KD(), MD.current.value = null, MD.current.click())
+         }), [RD, KD, ED, BD, LJ, eJ, mD, uD]),
+         nJ = (0, kD.useCallback)((function(DD) {
+           YD.current && YD.current.isEqualNode(DD.target) && (" " !== DD.key && "Enter" !== DD.key && 32 !== DD.keyCode && 13 !== DD.keyCode || (DD.preventDefault(), fJ()))
+         }), [YD, fJ]),
+         qJ = (0, kD.useCallback)((function() {
+           RD({
+             type: "focus"
+           })
+         }), []),
+         IJ = (0, kD.useCallback)((function() {
+           RD({
+             type: "blur"
+           })
+ ... (51 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1781-L1854` → after: `L1044-L1066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1044-L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/153.js#L1044-L1066) · [Before (L1781-L1854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/153.js#L1781-L1854)

```diff
-           LO = EO.pop()
-         }
-       }
-       return BO((function(OO) {
-         let yO = nO.inEdges(OO);
-         zO[OO] = yO ? yO.reduce(((OO, yO) => {
-           var EO;
-           let kO = null != (EO = zO[yO.v]) ? EO : 0,
-             LO = nO.edge(yO);
-           return Math.max(OO, kO + (void 0 !== LO ? LO : 0))
-         }), 0) : 0
-       }), (function(OO) {
-         return nO.predecessors(OO) || []
-       })), BO((function(yO) {
-         let EO = nO.outEdges(yO),
-           kO = Number.POSITIVE_INFINITY;
- ... (58 more removed lines; see GitHub link above)
+         }), [YD, nJ, qJ, IJ, cJ, rJ, GJ, BJ, SJ, nD, qD, sD]),
+         iJ = (0, kD.useCallback)((function(DD) {
+           DD.stopPropagation()
+         }), []),
+         mJ = (0, kD.useMemo)((function() {
+           return function() {
+             var DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
+               JD = DD.refKey,
+               FD = void 0 === JD ? "ref" : JD,
+               kD = DD.onChange,
+               sD = DD.onClick,
+               UD = pJ(DD, JJ);
+             return dJ(dJ({}, uJ({
+               accept: iD,
+               multiple: uD,
+               type: "file",
+ ... (7 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1856-L1977` → after: `L1068-L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1068-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/153.js#L1068-L1076) · [Before (L1856-L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/153.js#L1856-L1977)

```diff
-           return yO.length && yO.reduce((function(yO, EO) {
-             let LO = -1,
-               zO = -1,
-               nO = 0;
-             return EO.forEach(((dO, BO) => {
-               if ("border" === OO.node(dO).dummy) {
-                 let yO = OO.predecessors(dO);
-                 if (yO && yO.length) {
-                   let dO = yO[0];
-                   if (void 0 === dO) return;
-                   zO = OO.node(dO).order, kO(EO, nO, BO, LO, zO), nO = BO, LO = zO
-                 }
-               }
-               kO(EO, nO, EO.length, zO, yO.length)
-             })), EO
-           })), EO
- ... (106 more removed lines; see GitHub link above)
+         }), [MD, FD, uD, SJ, sD]);
+       return dJ(dJ({}, aD), {}, {
+         gC: WD && !sD,
+         getRootProps: TJ,
+         getInputProps: mJ,
+         rootRef: YD,
+         inputRef: MD,
+         open: CJ(fJ)
+       })
```

#### 65. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1981-L2027` → after: `L1080-L1083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1080-L1083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/153.js#L1080-L1083) · [Before (L1981-L2027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/153.js#L1981-L2027)

```diff
-       (function(OO) {
-         let yO = aO(OO),
-           EO = OO.graph(),
-           kO = EO.ranksep,
-           LO = EO.rankalign,
-           zO = 0;
-         yO.forEach((yO => {
-           let EO = yO.reduce(((yO, EO) => {
-             var kO;
-             let LO = null != (kO = OO.node(EO).height) ? kO : 0;
-             return yO > LO ? yO : LO
-           }), 0);
-           yO.forEach((yO => {
-             let kO = OO.node(yO);
-             kO.y = "top" === LO ? zO + kO.height / 2 : "bottom" === LO ? zO + EO - kO.height / 2 : zO + EO / 2
-           })), zO += EO + kO
- ... (31 more removed lines; see GitHub link above)
+       switch (JD.type) {
+         case "focus":
+           return dJ(dJ({}, DD), {}, {
+             gC: !0
```

#### 66. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2029-L2030` → after: `L1085-L1087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1085-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/153.js#L1085-L1087) · [Before (L2029-L2030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/153.js#L2029-L2030)

```diff
-           nO.setGraph({
-             rankdir: LO.rankdir
+         case "blur":
+           return dJ(dJ({}, DD), {}, {
+             gC: !1
```

#### 67. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2032-L2099` → after: `L1089-L1110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1089-L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/153.js#L1089-L1110) · [Before (L2032-L2099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/153.js#L2032-L2099)

```diff
-           let dO = OO.children(kO);
-           dO.forEach((yO => {
-             let EO = {
-               ...OO.node(yO)
-             };
-             nO.setNode(yO, EO);
-             let LO = OO.parent(yO);
-             LO && LO !== kO && dO.includes(LO) && nO.setParent(yO, LO)
-           }));
-           let BO = new Set;
-           OO.edges().forEach((yO => {
-             let EO = gE(OO, yO.v, kO),
-               LO = gE(OO, yO.w, kO);
-             if (EO && LO && EO !== LO) {
-               let kO = `${EO}\0${LO}`;
-               BO.has(kO) || (BO.add(kO), nO.setEdge(EO, LO, {
- ... (52 more removed lines; see GitHub link above)
+         case "openDialog":
+           return dJ(dJ({}, tJ), {}, {
+             isFileDialogActive: !0
+           });
+         case "closeDialog":
+           return dJ(dJ({}, DD), {}, {
+             isFileDialogActive: !1
+           });
+         case "setDraggedFiles":
+           return dJ(dJ({}, DD), {}, {
+             isDragActive: JD.isDragActive,
+             isDragAccept: JD.isDragAccept,
+             isDragReject: JD.isDragReject
+           });
+         case "setFiles":
+           return dJ(dJ({}, DD), {}, {
+ ... (6 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2497-L2596` → after: `L1115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/153.js#L1115) · [Before (L2497-L2596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/153.js#L2497-L2596)

```diff
-     function DE(OO, yO) {
-       OO.nodes().forEach((EO => {
-         let kO = OO.node(EO),
-           LO = yO.node(EO);
-         kO && (kO.x = LO.x, kO.y = LO.y, kO.order = LO.order, kO.rank = LO.rank, yO.children(EO).length && (kO.width = LO.width, kO.height = LO.height))
-       })), OO.edges().forEach((EO => {
-         let kO = OO.edge(EO),
-           LO = yO.edge(EO);
-         kO.points = LO.points, Object.hasOwn(LO, "x") && (kO.x = LO.x, kO.y = LO.y)
-       })), OO.graph().width = yO.graph().width, OO.graph().height = yO.graph().height
-     }
-     var UE = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"],
-       RE = {
-         ranksep: 50,
-         edgesep: 20,
-         nodesep: 50,
- ... (84 more removed lines; see GitHub link above)
+     function hJ() {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/154.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/154.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df)

#### 1. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L4` → after: `L5-L15573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L5-L15573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/154.js#L5-L15573) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/154.js#L4)

```diff
-   8962: (OO, yO, EO) => {
+   8942: function(DD, JD, FD) {
+     var kD;
+     ! function() {
+       var sD, UD = 1e9,
+         xD = {
+           precision: 20,
+           rounding: 4,
+           toExpNeg: -7,
+           toExpPos: 21,
+           LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
+         },
+         dD = !0,
+         uD = "[DecimalError] ",
+         pD = uD + "Invalid argument: ",
+         zD = uD + "Exponent out of range: ",
+         jD = Math.floor,
+ ... (15553 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L6` → after: `L15575-L18198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR15575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L15575-L18198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/154.js#L15575-L18198) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/154.js#L6)

```diff
-       b: () => kO
+       e: () => fD,
+       f: () => GD,
+       j: () => nD,
+       m: () => LD,
+       o: () => BD
+     });
+     var kD = FD(8982),
+       sD = FD.n(kD),
+       UD = FD(8998),
+       xD = FD.n(UD),
+       dD = FD(8861),
+       uD = FD(8195),
+       pD = FD(7928),
+       zD = FD(9024);
+ 
+     function jD(DD) {
+ ... (2608 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L9-L180` → after: `L18330-L19237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR18330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L18330-L19237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/154.js#L18330-L19237) · [Before (L9-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/154.js#L9-L180)

```diff
-       canChange: !0,
-       blockReach: 6,
-       ezBridging: !0,
-       ezBridgingGrowMs: null,
-       ezTowering: !0,
-       ezToweringGrowMs: null,
-       speedMultiplier: 1,
-       crouchingSpeed: 2,
-       walkingSpeed: 4,
-       runningSpeed: 7,
-       jumpAmount: 8,
-       airJumpCount: 0,
-       jumpHoldThrust: null,
-       bunnyhopMaxMultiplier: 1.3,
-       music: null,
-       musicVolumeLevel: .6,
- ... (156 more removed lines; see GitHub link above)
+       rangeStep: function(DD, JD, FD) {
+         for (var kD = new(lU())(DD), sD = 0, UD = []; kD.lt(JD) && sD < 1e5;) UD.push(kD.toNumber()), kD = kD.add(FD), sD++;
+         return UD
+       },
+       getDigitCount: function(DD) {
+         return 0 === DD ? 1 : Math.floor(new(lU())(DD).abs().log(10).toNumber()) + 1
+       },
+       interpolateNumber: Jx((function(DD, JD, FD) {
+         var kD = +DD;
+         return kD + FD * (+JD - kD)
+       })),
+       uninterpolateNumber: Jx((function(DD, JD, FD) {
+         var kD = JD - +DD;
+         return (FD - DD) / (kD = kD || 1 / 0)
+       })),
+       uninterpolateTruncation: Jx((function(DD, JD, FD) {
+ ... (892 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L182-L183` → after: `L19239-L19357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR19239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L19239-L19357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/154.js#L19239-L19357) · [Before (L182-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/154.js#L182-L183)

```diff
-       e: () => nO,
-       f: () => LO,
+       d: () => tD,
+       h: () => jD
+     });
+     var kD = FD(8711);
+ 
+     function sD(DD) {
+       return sD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
+         return typeof DD
+       } : function(DD) {
+         return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
+       }, sD(DD)
+     }
+ 
+     function UD(DD, JD) {
+       var FD = Object.keys(DD);
+       if (Object.getOwnPropertySymbols) {
+ ... (103 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L185` → after: `L19359-L19360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR19359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L19359-L19360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/154.js#L19359-L19360) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/154.js#L185)

```diff
-       l: () => zO,
+       i: () => fD,
+       m: () => cD,
```

#### 6. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L188` → after: `L19364-L19490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR19364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L19364-L19490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/154.js#L19364-L19490) · [Before (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/154.js#L188)

```diff
-       u: () => dO
+       w: () => rD,
+       y: () => GD
+     });
+     var kD = FD(7935),
+       sD = FD.n(kD),
+       UD = FD(7946),
+       xD = FD.n(UD),
+       dD = FD(7959),
+       uD = FD.n(dD),
+       pD = FD(7953),
+       zD = FD.n(pD),
+       jD = FD(8183),
+       tD = FD.n(jD),
+       eD = function(DD) {
+         return 0 === DD ? 0 : DD > 0 ? 1 : -1
+       },
+ ... (111 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L190-L192` → after: `L19492-L19545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR19492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L19492-L19545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/154.js#L19492-L19545) · [Before (L190-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/154.js#L190-L192)

```diff
-     let kO = function(OO) {
-         return OO[OO.DEFAULT = 0] = "DEFAULT", OO[OO.BOAT = 1] = "BOAT", OO[OO.GLIDER = 2] = "GLIDER", OO[OO.BALLOON = 3] = "BALLOON", OO[OO.SLEEPING = 4] = "SLEEPING", OO[OO.RIDING_MOB = 5] = "RIDING_MOB", OO[OO.CAR = 6] = "CAR", OO[OO.HOVERCRAFT = 7] = "HOVERCRAFT", OO
-       }({}),
+     FD(8183), FD(66), FD(8038);
+ 
+     function kD(DD) {
+       return kD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
+         return typeof DD
+       } : function(DD) {
+         return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
+       }, kD(DD)
+     }
+ 
+     function sD(DD, JD) {
+       var FD = Object.keys(DD);
+       if (Object.getOwnPropertySymbols) {
+         var kD = Object.getOwnPropertySymbols(DD);
+         JD && (kD = kD.filter((function(JD) {
+           return Object.getOwnPropertyDescriptor(DD, JD).enumerable
+ ... (38 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L194-L195` → after: `L19547-L19704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR19547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L19547-L19704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/154.js#L19547-L19704) · [Before (L194-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/154.js#L194-L195)

```diff
-         return OO[OO.WOOD = 0] = "WOOD", OO[OO.OBSIDIAN = 1] = "OBSIDIAN", OO[OO.SPEED = 2] = "SPEED", OO
-       }({}),
+         return 180 * DD / Math.PI
+       },
+       pD = function(DD, JD, FD, kD) {
+         return {
+           x: DD + Math.cos(-dD * kD) * FD,
+           y: JD + Math.sin(-dD * kD) * FD
+         }
+       },
+       zD = function(DD, JD) {
+         var FD = DD.x,
+           kD = DD.y,
+           sD = JD.cx,
+           UD = JD.cy,
+           xD = function(DD, JD) {
+             var FD = DD.x,
+               kD = DD.y,
+ ... (142 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L197-L198` → after: `L19706-L19739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR19706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L19706-L19739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/154.js#L19706-L19739) · [Before (L197-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/154.js#L197-L198)

```diff
-         return OO[OO.WOOD = 0] = "WOOD", OO[OO.IRON = 1] = "IRON", OO[OO.GOLD = 2] = "GOLD", OO[OO.DIAMOND = 3] = "DIAMOND", OO
-       }({}),
+         return "string" === typeof DD ? DD : DD ? DD.displayName || DD.name || "Component" : ""
+       },
+       ID = null,
+       cD = null,
+       CD = function DD(JD) {
+         if (JD === ID && Array.isArray(cD)) return cD;
+         var FD = [];
+         return eD.Children.forEach(JD, (function(JD) {
+           xD()(JD) || ((0, yD.isFragment)(JD) ? FD = FD.concat(DD(JD.props.children)) : FD.push(JD))
+         })), cD = FD, ID = JD, FD
+       };
+ 
+     function ZD(DD, JD) {
+       var FD = [],
+         kD = [];
+       return kD = Array.isArray(JD) ? JD.map((function(DD) {
+ ... (18 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L200-L201` → after: `L19741-L19742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR19741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L19741-L19742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/154.js#L19741-L19742) · [Before (L200-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/154.js#L200-L201)

```diff
-         return OO[OO.YELLOW = 0] = "YELLOW", OO[OO.WHITE = 1] = "WHITE", OO[OO.RED = 2] = "RED", OO[OO.PURPLE = 3] = "PURPLE", OO[OO.PINK = 4] = "PINK", OO[OO.ORANGE = 5] = "ORANGE", OO[OO.MAGENTA = 6] = "MAGENTA", OO[OO.LIME = 7] = "LIME", OO[OO.LIGHT_GRAY = 8] = "LIGHT_GRAY", O … [truncated]
-       }({}),
+         return DD && DD.type && uD()(DD.type) && TD.indexOf(DD.type) >= 0
+       },
```

#### 11. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L203-L204` → after: `L19744-L19803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR19744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L19744-L19803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/154.js#L19744-L19803) · [Before (L203-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/154.js#L203-L204)

```diff
-         return OO[OO.ROTATION_1 = 0] = "ROTATION_1", OO[OO.ROTATION_2 = 1] = "ROTATION_2", OO[OO.ROTATION_3 = 2] = "ROTATION_3", OO[OO.ROTATION_4 = 3] = "ROTATION_4", OO
-       }({}),
+         return DD && "object" === fD(DD) && "clipDot" in DD
+       },
+       KD = function(DD, JD, FD) {
+         if (!DD || "function" === typeof DD || "boolean" === typeof DD) return null;
+         var kD = DD;
+         if ((0, eD.isValidElement)(DD) && (kD = DD.props), !tD()(kD)) return null;
+         var sD = {};
+         return Object.keys(kD).forEach((function(DD) {
+           var UD;
+           (function(DD, JD, FD, kD) {
+             var sD, UD = null !== (sD = null === GD.h || void 0 === GD.h ? void 0 : GD.h[kD]) && void 0 !== sD ? sD : [];
+             return JD.startsWith("data-") || !zD()(DD) && (kD && UD.includes(JD) || GD.j.includes(JD)) || FD && GD.e.includes(JD)
+           })(null === (UD = kD) || void 0 === UD ? void 0 : UD[DD], DD, JD, FD) && (sD[DD] = kD[DD])
+         })), sD
+       },
+       ED = function DD(JD, FD) {
+ ... (44 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L206-L211` → after: `L19805-L20390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR19805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L19805-L20390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/154.js#L19805-L20390) · [Before (L206-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/154.js#L206-L211)

```diff
-         return OO[OO.KART = 0] = "KART", OO[OO.OFF_ROADER = 1] = "OFF_ROADER", OO[OO.CAR = 2] = "CAR", OO[OO.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", OO[OO.ARMORED_CAR = 4] = "ARMORED_CAR", OO[OO.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", OO[OO.DIAMOND_MINING_DRILL = 6] = … [truncated]
-       }({});
-     kO.DEFAULT, kO.BOAT, LO.SPEED, kO.GLIDER, zO.DIAMOND, kO.BALLOON, nO.BLACK, kO.SLEEPING, dO.ROTATION_4, kO.RIDING_MOB, kO.CAR, BO.MOONSTONE_MINING_DRILL, kO.HOVERCRAFT;
-     let HO = function(OO) {
-       return OO[OO.NORMAL = 0] = "NORMAL", OO[OO.GLIDING = 1] = "GLIDING", OO[OO.FLOATING = 2] = "FLOATING", OO
-     }({})
+         var JD = DD && DD.type;
+         return JD && nD[JD] ? nD[JD] : null
+       },
+       aD = function(DD, JD) {
+         return CD(JD).indexOf(DD)
+       }
+   },
+   8208: (DD, JD, FD) => {
+     function kD(DD, JD) {
+       for (var FD in DD)
+         if ({}.hasOwnProperty.call(DD, FD) && (!{}.hasOwnProperty.call(JD, FD) || DD[FD] !== JD[FD])) return !1;
+       for (var kD in JD)
+         if ({}.hasOwnProperty.call(JD, kD) && !{}.hasOwnProperty.call(DD, kD)) return !1;
+       return !0
+     }
+     FD.d(JD, {
+ ... (570 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/155.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/155.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe)

#### 1. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/155.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/155.js#L2)

```diff
- export const ids = [155, 255];
+ export const ids = [155, 724];
```

#### 2. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L4-L7` → after: `L4-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L4-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/155.js#L4-L56) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/155.js#L4-L7)

```diff
-   41405: (OO, yO, EO) => {
-     EO.d(yO, {
-       c: () => bO,
-       f: () => GO
+   7736: (DD, JD, FD) => {
+     var kD = FD(7739);
+ 
+     function sD() {}
+ 
+     function UD() {}
+     UD.resetWarningCache = sD, DD.exports = function() {
+       function DD(DD, JD, FD, sD, UD, xD) {
+         if (xD !== kD) {
+           var dD = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
+           throw dD.name = "Invariant Violation", dD
+         }
+       }
+ 
+       function JD() {
+         return DD
+ ... (37 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L9-L89` → after: `L58-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L58-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/155.js#L58-L64) · [Before (L9-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/155.js#L9-L89)

```diff
-     EO(37986);
-     var kO = EO(58),
-       LO = EO(1759),
-       zO = EO(2436),
-       nO = EO(2498),
-       dO = EO(21),
-       BO = EO(4082),
-       HO = EO(41413),
-       QO = EO(41421),
-       hO = EO(37946),
-       VO = EO(37983),
-       tO = EO(38003),
-       gO = EO(38001);
-     var wO = EO(1265);
-     const bO = (0, kO.memo)((function() {
-       var OO;
- ... (65 more removed lines; see GitHub link above)
+     var kD = FD(1942),
+       sD = FD(6352),
+       UD = FD(1447),
+       xD = FD(9462),
+       dD = FD(9436),
+       uD = FD(7630),
+       pD = FD(1349);
```

#### 4. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L92-L214` → after: `L67-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L67-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/155.js#L67-L89) · [Before (L92-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/155.js#L92-L214)

```diff
-       return zO.gameBridge.lookup("cameraZoom", null)
-     }
-     const UO = [{
-         current: null
-       }, {
-         current: null
-       }, {
-         current: null
-       }, {
-         current: null
-       }],
-       RO = {
-         current: null
-       },
-       KO = {
-         current: null
- ... (107 more removed lines; see GitHub link above)
+       const {
+         t: DD
+       } = (0, UD.I)(), JD = (0, kD.useNavigatePreserveSearch)();
+       return (0, dD.b)(), (0, pD.jsxs)("div", {
+         className: "ShaderPackPublishPage AnimFadeIn",
+         children: [(0, pD.jsx)("div", {
+           className: "ShaderPackPublishBack",
+           children: (0, pD.jsx)(sD.d, {
+             onClick: () => {
+               JD(uD.$)
+             },
+             children: DD("shaderPackListing:backToPacks")
+           })
+         }), (0, pD.jsx)("h1", {
+           className: "ShaderPackPublishTitle",
+           children: DD("shaderPackListing:publishTitle")
+ ... (7 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/156.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/156.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4)

#### 1. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L4-L26` → after: `L4-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L4-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/156.js#L4-L35) · [Before (L4-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/156.js#L4-L26)

```diff
-   41625: (OO, yO, EO) => {
-     EO.d(yO, {
-       d: () => cO,
-       f: () => KO
-     });
-     var kO = EO(3829),
-       LO = EO(1759),
-       zO = EO(58),
-       nO = EO(8955),
-       dO = EO(3789),
-       BO = EO(1468),
-       HO = EO(2436),
-       QO = EO(2391),
-       hO = EO(1768),
-       VO = EO(1358),
-       tO = EO(41631),
- ... (7 more removed lines; see GitHub link above)
+   9557: (DD, JD, FD) => {
+     function kD(DD) {
+       return kD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
+         return typeof DD
+       } : function(DD) {
+         return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
+       }, kD(DD)
+     }
+     Object.defineProperty(JD, "__esModule", {
+       value: !0
+     }), JD.default = void 0;
+     var sD = jD(FD(1319)),
+       UD = function(DD, JD) {
+         if (!JD && DD && DD.__esModule) return DD;
+         if (null === DD || "object" !== kD(DD) && "function" !== typeof DD) return {
+           default: DD
+ ... (16 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L28-L31` → after: `L37-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L37-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/156.js#L37-L44) · [Before (L28-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/156.js#L28-L31)

```diff
-     function cO() {
-       const {
-         t: OO
-       } = (0, VO.B)(), [yO, EO] = (0, zO.useState)(!1), [gO, cO] = (0, zO.useState)(null), [fO, GO] = (0, zO.useState)(1), [ZO, vO] = (0, zO.useState)(!1), [JO, pO] = (0, zO.useState)(!1), mO = (0, zO.useRef)(0), jO = (0, zO.useRef)(!1), sO = (0, zO.useRef)(!1), oO = (0, zO.useRe … [truncated]
+     function zD(DD) {
+       if ("function" !== typeof WeakMap) return null;
+       var JD = new WeakMap,
+         FD = new WeakMap;
+       return (zD = function(DD) {
+         return DD ? FD : JD
+       })(DD)
+     }
```

#### 3. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L33-L35` → after: `L46-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L46-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/156.js#L46-L48) · [Before (L33-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/156.js#L33-L35)

```diff
-       function lO() {
-         const OO = null !== gO && void 0 !== gO ? gO : "Rested Speed";
-         HO.gameBridge.send("wakeUp", JO ? OO : null), iO.current = null, EO(!1), cO(null), GO(1), vO(!1), pO(!1)
+     function jD(DD) {
+       return DD && DD.__esModule ? DD : {
+         default: DD
```

#### 4. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L38-L46` → after: `L52-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L52-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/156.js#L52-L79) · [Before (L38-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/156.js#L38-L46)

```diff
-       function TO() {
-         return !ZO && (lO(), !0)
-       }
-       return (0, LO.g)("PlayerPhysicsTypeUpdate", (OO => {
-         OO !== iO.current && (iO.current = OO, OO === nO.s.SLEEPING ? (sO.current || (mO.current = HO.gameBridge.lookup("cameraZoom", null), sO.current = !0), jO.current = !0, HO.gameBridge.send("setCameraZoom", 3), EO(!0), GO(function() {
-           for (const OO of HO.gameBridge.lookup("blocksStandingOn", null)) {
-             if (tO.c.leafBeds.includes(OO)) return console.log(`Found leaf bed: ${OO}`), 1;
-             if (tO.c.woolBeds.includes(OO)) return console.log(`Found woold bed: ${OO}`), 2;
-             if (tO.c.strongBeds.includes(OO)) return console.log(`Found strong bed ${OO}`), 3
+     function tD(DD, JD) {
+       var FD = "undefined" !== typeof Symbol && DD[Symbol.iterator] || DD["@@iterator"];
+       if (!FD) {
+         if (Array.isArray(DD) || (FD = function(DD, JD) {
+             if (!DD) return;
+             if ("string" === typeof DD) return eD(DD, JD);
+             var FD = Object.prototype.toString.call(DD).slice(8, -1);
+             "Object" === FD && DD.constructor && (FD = DD.constructor.name);
+             if ("Map" === FD || "Set" === FD) return Array.from(DD);
+             if ("Arguments" === FD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FD)) return eD(DD, JD)
+           }(DD)) || JD && DD && "number" === typeof DD.length) {
+           FD && (DD = FD);
+           var kD = 0,
+             sD = function() {};
+           return {
+             s: sD,
+ ... (12 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L246-L256` → after: `L82-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L82-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/156.js#L82-L88) · [Before (L246-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/156.js#L246-L256)

```diff
-       }, {
-         isOpen: KO.b,
-         openButton: () => (0, dO.i)("chat"),
-         aim: OO => {
-           LO.l.Bh(KO.e, OO)
-         },
-         commit: OO => {
-           LO.l.Bh(KO.j, OO)
-         },
-         close: () => {
-           LO.l.Bh(KO.g)
+         throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       }
+       var UD, xD = !0,
+         dD = !1;
+       return {
+         s: function() {
+           FD = FD.call(DD)
```

#### 6. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L258-L263` → after: `L90-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L90-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/156.js#L90-L92) · [Before (L258-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/156.js#L258-L263)

```diff
-         keptOpenBy: [GO]
-       }, {
-         isOpen: cO.u,
-         openButton: () => (0, dO.i)("actionButton"),
-         aim: OO => {
-           LO.l.Bh(cO.b, OO)
+         n: function() {
+           var DD = FD.next();
+           return xD = DD.done, DD
```

#### 7. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L265-L266` → after: `L94-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/156.js#L94-L95) · [Before (L265-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/156.js#L265-L266)

```diff
-         commit: OO => {
-           LO.l.Bh(cO.i, OO)
+         e: function(DD) {
+           dD = !0, UD = DD
```

#### 8. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L268-L389` → after: `L97-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L97-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/156.js#L97-L101) · [Before (L268-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/156.js#L268-L389)

```diff
-         close: () => {
-           LO.l.Bh(cO.e)
-         }
-       }],
-       JO = () => {
-         var OO;
-         return null !== (OO = vO.find((OO => OO.isOpen()))) && void 0 !== OO ? OO : null
-       },
-       pO = OO => (0, dO.O)(OO.openButton()),
-       mO = (OO, yO) => !(0, QO.H)(OO.frame.values, yO);
-     var jO = EO(21),
-       sO = EO(1962),
-       oO = EO(6169),
-       iO = EO(11564),
-       lO = EO(11065),
-       TO = EO(1693),
- ... (106 more removed lines; see GitHub link above)
+         f: function() {
+           try {
+             xD || null == FD.return || FD.return()
+           } finally {
+             if (dD) throw UD
```

#### 9. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L927-L963` → after: `L108-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L108-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/156.js#L108-L110) · [Before (L927-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/156.js#L927-L963)

```diff
-       const EO = OO.queries.entityName(yO);
-       if (EO === LO.zc) return;
-       const nO = OO.memoryData(OO.scratch(), 4 + EO, 4, "entity_name's answer");
-       if (!nO) return;
-       const dO = nO.getUint32(0, !0),
-         BO = zO.decode(new Uint8Array(nO.buffer, nO.byteOffset + 4, EO));
-       return (0, kO.c)(BO, !1, dO === LO.Nd ? null : dO)
-     }
- 
-     function BO(OO, yO, EO) {
-       const kO = nO.encode(EO);
-       if (kO.length > LO.yb) return !1;
-       const zO = OO.memoryView(Uint8Array, OO.scratch(), kO.length, "has_effect's name");
-       return !!zO && (zO.set(kO), 1 === OO.queries.hasEffect(yO, kO.length))
-     }
- 
- ... (21 more removed lines; see GitHub link above)
+       (null == JD || JD > DD.length) && (JD = DD.length);
+       for (var FD = 0, kD = new Array(JD); FD < JD; FD++) kD[FD] = DD[FD];
+       return kD
```

#### 10. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L966-L968` → after: `L113-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L113-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/156.js#L113-L117) · [Before (L966-L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/156.js#L966-L968)

```diff
-     function nO() {
-       var OO;
-       null === (OO = kO) || void 0 === OO || OO()
+     function yD(DD, JD) {
+       for (var FD = 0; FD < JD.length; FD++) {
+         var kD = JD[FD];
+         kD.enumerable = kD.enumerable || !1, kD.configurable = !0, "value" in kD && (kD.writable = !0), Object.defineProperty(DD, kD.key, kD)
+       }
```

#### 11. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L1031` → after: `L121-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/156.js#L121-L123) · [Before (L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/156.js#L1031)

```diff
-       return !ArrayBuffer.isView(OO) || OO instanceof DataView ? Array.isArray(OO) ? OO.map((OO => yO(OO))) : OO : Array.from(OO, (OO => yO(OO)))
+       return hD = Object.setPrototypeOf || function(DD, JD) {
+         return DD.__proto__ = JD, DD
+       }, hD(DD, JD)
```

#### 12. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L1035-L1038` → after: `L127-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L127-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/156.js#L127-L147) · [Before (L1035-L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/156.js#L1035-L1038)

```diff
-       if ("string" !== typeof OO) return OO;
-       for (let yO = 0; yO < OO.length; yO++) {
-         const EO = OO.charCodeAt(yO);
-         if (EO >= 55296 && EO <= 57343) return BO.decode(dO.encode(OO))
+       var JD = function() {
+         if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
+         if (Reflect.construct.sham) return !1;
+         if ("function" === typeof Proxy) return !0;
+         try {
+           return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
+         } catch (DD) {
+           return !1
+         }
+       }();
+       return function() {
+         var FD, sD = BD(DD);
+         if (JD) {
+           var UD = BD(this).constructor;
+           FD = Reflect.construct(sD, arguments, UD)
+         } else FD = sD.apply(this, arguments);
+ ... (5 more added lines; see GitHub link above)
```
