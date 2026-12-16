# Changed — Bundle Modifications Report (Part 010 / 080)

- **Updated at**: `2026-12-17T01:00 JST`
- **Part**: `10 / 80` (**283** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 009](part-009.md) · [Part 011 →](part-011.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/198.js` (f5x29.8b65fa83 → kqlyxh.90a31328 · continued)

- **File**: `bundles/bloxd.io/chunks/js/198.js` (43 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31)

#### 10. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L5361-L5597` → after: `L113-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L113-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/198.js#L113-L126) · [Before (L5361-L5597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/198.js#L5361-L5597)

```diff
-             return xD.parse(kD).data
-           } catch (kD) {
-             if (kD.code === XF.INVALID_PAYLOAD) {
-               const kD = sD(DD),
-                 dD = await JD({
-                   cmd: FD,
-                   args: kD,
-                   transfer: UD(kD)
-                 });
-               return xD.parse(dD).data
-             }
-             throw kD
-           }
-         }
-       }({
-         sendCommand: DD,
- ... (221 more removed lines; see GitHub link above)
+           return mI && null !== pI && gI ? (0, xI.jsx)("button", {
+             type: "button",
+             className: "AchievementShowcaseSlot Pickable",
+             "aria-label": gI.title,
+             onClick: () => {
+               mI(pI)
+             },
+             children: MI
+           }, pI) : (0, xI.jsx)("div", {
+             className: rI()("AchievementShowcaseSlot", {
+               Empty: null === gI
+             }),
+             children: MI
+           }, null !== pI && void 0 !== pI ? pI : `empty${JI}`)
```

#### 11. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L5599-L5649` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/198.js#L128) · [Before (L5599-L5649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/198.js#L5599-L5649)

```diff
-       }
-       handleClose(DD) {
-         ls.parse(DD)
-       }
-       handleHandshake() {}
-       handleFrame(DD) {
-         var JD, FD;
-         let kD;
-         try {
-           kD = Qs(DD)
-         } catch (sD) {
-           return console.error("Failed to parse", DD), void console.error(sD)
-         }
-         if ("DISPATCH" === kD.cmd) this.eventBus.emit(kD.evt, kD.data);
-         else {
-           if (kD.evt === rs) {
- ... (35 more removed lines; see GitHub link above)
+       })
```

#### 12. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L5652-L5653` → after: `L150-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L150-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/198.js#L150-L165) · [Before (L5652-L5653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/198.js#L5652-L5653)

```diff
-     function AU(DD, JD, FD) {
-       if (DD !== ~~DD || DD < JD || DD > FD) throw Error(oU + DD)
+     function DI(II) {
+       let {
+         player: JI,
+         own: iI,
+         openOnKey: pI
+       } = II;
+       const rI = (0, eI.g)({
+         ...(0, eI.e)(JI),
+         achAll: !0
+       });
+       return (0, PI.jsx)(LI, {
+         name: JI.name,
+         state: rI,
+         own: iI,
+         openOnKey: pI
+       })
```

#### 13. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L5657-L5665` → after: `L169-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L169-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/198.js#L169-L207) · [Before (L5657-L5665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/198.js#L5657-L5665)

```diff
-       var JD, FD, kD, sD = DD.length - 1,
-         UD = "",
-         xD = DD[0];
-       if (sD > 0) {
-         for (UD += xD, JD = 1; JD < sD; JD++)(FD = 7 - (kD = DD[JD] + "").length) && (UD += Ux(FD)), UD += kD;
-         (FD = 7 - (kD = (xD = DD[JD]) + "").length) && (UD += Ux(FD))
-       } else if (0 === xD) return "0";
-       for (; xD % 10 === 0;) xD /= 10;
-       return UD + xD
+       let {
+         name: JI,
+         state: iI,
+         own: pI = null,
+         openOnKey: rI = null
+       } = II;
+       const {
+         t: gI
+       } = (0, mI.D)(), MI = (0, uI.b)(), eI = "loaded" === iI.status ? iI.response : null, DI = (0, wI.i)(eI, pI), {
+         snapshot: LI
+       } = DI, XI = {
+         claims: DI.claims,
+         saveShowcase: DI.saveShowcase,
+         rarities: MI,
+         friends: null
+       };
+ ... (23 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L5667-L5868` → after: `L209-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L209-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/198.js#L209-L214) · [Before (L5667-L5868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/198.js#L5667-L5868)

```diff
-     wU.absoluteValue = wU.abs = function() {
-       var DD = new this.constructor(this);
-       return DD.s && (DD.s = 1), DD
-     }, wU.comparedTo = wU.cmp = function(DD) {
-       var JD, FD, kD, sD, UD = this;
-       if (DD = new UD.constructor(DD), UD.s !== DD.s) return UD.s || -DD.s;
-       if (UD.e !== DD.e) return UD.e > DD.e ^ UD.s < 0 ? 1 : -1;
-       for (JD = 0, FD = (kD = UD.d.length) < (sD = DD.d.length) ? kD : sD; JD < FD; ++JD)
-         if (UD.d[JD] !== DD.d[JD]) return UD.d[JD] > DD.d[JD] ^ UD.s < 0 ? 1 : -1;
-       return kD === sD ? 0 : kD > sD ^ UD.s < 0 ? 1 : -1
-     }, wU.decimalPlaces = wU.dp = function() {
-       var DD = this,
-         JD = DD.d.length - 1,
-         FD = 7 * (JD - DD.e);
-       if (JD = DD.d[JD])
-         for (; JD % 10 == 0; JD /= 10) FD--;
- ... (186 more removed lines; see GitHub link above)
+     var XI = iI(45066),
+       HI = iI(42069),
+       qI = iI(42071),
+       hI = iI(45126),
+       ZI = iI(42089),
+       KI = iI(56073);
```

#### 15. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L5870-L5881` → after: `L216-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L216-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/198.js#L216-L237) · [Before (L5870-L5881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/198.js#L5870-L5881)

```diff
-     function Fx(DD, JD) {
-       var FD, kD, sD, UD, xD, dD = 0,
-         uD = 0,
-         pD = DD.constructor,
-         zD = pD.precision;
-       if (kx(DD) > 16) throw Error(gU + kx(DD));
-       if (!DD.s) return new pD(NU);
-       for (null == JD ? (RU = !1, xD = zD) : xD = JD, UD = new pD(.03125); DD.abs().gte(.1);) DD = DD.times(UD), uD += 5;
-       for (xD += Math.log(PU(2, uD)) / Math.LN10 * 2 + 5 | 0, FD = kD = sD = new pD(NU), pD.precision = xD;;) {
-         if (kD = ux(kD.times(DD), xD), FD = FD.times(++dD), Dx((UD = sD.plus(Jx(kD, FD, xD))).d).slice(0, xD) === Dx(sD.d).slice(0, xD)) {
-           for (; uD--;) sD = ux(sD.times(sD), xD);
-           return pD.precision = zD, null == JD ? (RU = !0, ux(sD, zD)) : sD
+     function yI(II) {
+       let {
+         player: JI,
+         isOwnProfile: iI
+       } = II;
+       const pI = (0, eI.g)((0, eI.e)(JI));
+       return (0, PI.jsx)(cI, {
+         state: pI,
+         isOwnProfile: iI,
+         onClaim: gI.d,
+         onSeeAll: II => {
+           ! function(II, JI) {
+             let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+             MI.NotificationProvider.showCustomPopup({
+               body: (0, PI.jsx)(DI, {
+                 player: II,
+ ... (6 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L5883-L5884` → after: `L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/198.js#L239) · [Before (L5883-L5884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/198.js#L5883-L5884)

```diff
-         sD = UD
-       }
+       })
```

#### 17. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L5888-L5894` → after: `L243-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L243-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/198.js#L243-L275) · [Before (L5888-L5894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/198.js#L5888-L5894)

```diff
-       for (var JD = 7 * DD.e, FD = DD.d[0]; FD >= 10; FD /= 10) JD++;
-       return JD
-     }
- 
-     function sx(DD, JD, FD) {
-       if (JD > DD.LN10.sd()) throw RU = !0, FD && (DD.precision = FD), Error(HU + "LN10 precision limit exceeded");
-       return ux(new DD(DD.LN10), JD)
+       var JI;
+       let {
+         state: iI,
+         isOwnProfile: pI,
+         onClaim: rI,
+         onSeeAll: EI
+       } = II;
+       const {
+         t: gI
+       } = (0, mI.D)(), wI = (0, hI.b)(), MI = "loaded" === iI.status ? iI.response.achView : void 0;
+       if (null === MI || MI && !(0, ZI.o)(MI, pI)) return null;
+       const uI = "loaded" === iI.status && pI ? iI.response.achOwnClaimable : null;
+       return (0, PI.jsxs)("section", {
+         className: "PlayerProfileAchievements",
+         children: [(0, PI.jsx)("h2", {
+           className: "PlayerProfileAchievementsTitle SmallTextBold",
+ ... (17 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L5898-L5899` → after: `L279-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L279-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/198.js#L279-L354) · [Before (L5898-L5899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/198.js#L5898-L5899)

```diff
-       for (var JD = ""; DD--;) JD += "0";
-       return JD
+       var JI;
+       let {
+         view: iI,
+         isOwnProfile: gI,
+         claim: wI,
+         onClaim: MI,
+         onSeeAll: uI
+       } = II;
+       const {
+         t: xI,
+         selectedLanguage: kI
+       } = (0, mI.D)(), [eI, DI] = (0, pI.useState)(!1), LI = (0, HI.j)(iI.achShowcase), hI = (0, ZI.k)(iI), yI = (0, ZI.i)(hI.length), cI = (0, ZI.c)(iI);
+       return (0, PI.jsxs)("div", {
+         className: "PlayerProfileAchievementsBody",
+         children: [rI.b && (0, PI.jsx)(EI.d, {
+           level: (0, rI.g)(null !== (JI = iI.achXp) && void 0 !== JI ? JI : 0),
+ ... (60 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L5902-L5915` → after: `L367-L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L367-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/198.js#L367-L384) · [Before (L5902-L5915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/198.js#L5902-L5915)

```diff
-     function xx(DD, JD) {
-       var FD, kD, sD, UD, xD, dD, uD, pD, zD, jD = 1,
-         tD = DD,
-         eD = tD.d,
-         yD = tD.constructor,
-         hD = yD.precision;
-       if (tD.s < 1) throw Error(HU + (tD.s ? "NaN" : "-Infinity"));
-       if (tD.eq(NU)) return new yD(0);
-       if (null == JD ? (RU = !1, pD = hD) : pD = JD, tD.eq(10)) return null == JD && (RU = !0), sx(yD, pD);
-       if (pD += 10, yD.precision = pD, kD = (FD = Dx(eD)).charAt(0), UD = kx(tD), !(Math.abs(UD) < 15e14)) return uD = sx(yD, pD + 2, hD).times(UD + ""), tD = xx(new yD(kD + "." + FD.slice(1)), pD - 10).plus(uD), yD.precision = hD, null == JD ? (RU = !0, ux(tD, hD)) : tD;
-       for (; kD < 7 && 1 != kD || 1 == kD && FD.charAt(1) > 3;) kD = (FD = Dx((tD = tD.times(DD)).d)).charAt(0), jD++;
-       for (UD = kx(tD), kD > 1 ? (tD = new yD("0." + FD), UD++) : tD = new yD(kD + "." + FD.slice(1)), dD = xD = tD = Jx(tD.minus(NU), tD.plus(NU), pD), zD = ux(tD.times(tD), pD), sD = 3;;) {
-         if (xD = ux(xD.times(zD), pD), Dx((uD = dD.plus(Jx(xD, new yD(sD), pD))).d).slice(0, pD) === Dx(dD.d).slice(0, pD)) return dD = dD.times(2), 0 !== UD && (dD = dD.plus(sx(yD, pD + 2, hD).times(UD + ""))), dD = Jx(dD, new yD(jD), pD), yD.precision = hD, null == JD ? (RU = ! … [truncated]
-         dD = uD, sD += 2
+     function wI(II) {
+       let {
+         claim: JI,
+         onClaim: iI
+       } = II;
+       const {
+         t: wI,
+         selectedLanguage: MI
+       } = (0, pI.D)(), uI = MI.code, xI = (0, mI.h)(JI.keys.join()), kI = JI.keys.length, eI = kI > 0, PI = (0, EI.M)(wI, uI, JI.xp);
+       let DI = null;
+       if (JI.inGames > 0) {
+         const II = {
+           count: JI.inGames.toLocaleString(uI)
+         };
+         DI = null === JI.inGameScope ? wI(eI ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", II) : wI(eI ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
+           ...II,
+ ... (2 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L5919-L5931` → after: `L420-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L420-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/198.js#L420-L421) · [Before (L5919-L5931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/198.js#L5919-L5931)

```diff
-     function dx(DD, JD) {
-       var FD, kD, sD;
-       for ((FD = JD.indexOf(".")) > -1 && (JD = JD.replace(".", "")), (kD = JD.search(/e/i)) > 0 ? (FD < 0 && (FD = kD), FD += +JD.slice(kD + 1), JD = JD.substring(0, kD)) : FD < 0 && (FD = JD.length), kD = 0; 48 === JD.charCodeAt(kD);) ++kD;
-       for (sD = JD.length; 48 === JD.charCodeAt(sD - 1);) --sD;
-       if (JD = JD.slice(kD, sD)) {
-         if (sD -= kD, FD = FD - kD - 1, DD.e = vU(FD / 7), DD.d = [], kD = (FD + 1) % 7, FD < 0 && (kD += 7), kD < sD) {
-           for (kD && DD.d.push(+JD.slice(0, kD)), sD -= 7; kD < sD;) DD.d.push(+JD.slice(kD, kD += 7));
-           kD = 7 - (JD = JD.slice(kD)).length
-         } else kD -= sD;
-         for (; kD--;) JD += "0";
-         if (DD.d.push(+JD), RU && (DD.e > XU || DD.e < -XU)) throw Error(gU + FD)
-       } else DD.s = 0, DD.e = 0, DD.d = [0];
-       return DD
+     function EI(II) {
+       return II.achRecent.length > 0 || II.achSets.some((II => II.achUnlocked > 0))
```

#### 21. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L5934-L5955` → after: `L424-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L424-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/198.js#L424-L426) · [Before (L5934-L5955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/198.js#L5934-L5955)

```diff
-     function ux(DD, JD, FD) {
-       var kD, sD, UD, xD, dD, uD, pD, zD, jD = DD.d;
-       for (xD = 1, UD = jD[0]; UD >= 10; UD /= 10) xD++;
-       if ((kD = JD - xD) < 0) kD += 7, sD = JD, pD = jD[zD = 0];
-       else {
-         if ((zD = Math.ceil((kD + 1) / 7)) >= (UD = jD.length)) return DD;
-         for (pD = UD = jD[zD], xD = 1; UD >= 10; UD /= 10) xD++;
-         sD = (kD %= 7) - 7 + xD
-       }
-       if (void 0 !== FD && (dD = pD / (UD = PU(10, xD - sD - 1)) % 10 | 0, uD = JD < 0 || void 0 !== jD[zD + 1] || pD % UD, uD = FD < 4 ? (dD || uD) && (0 == FD || FD == (DD.s < 0 ? 3 : 2)) : dD > 5 || 5 == dD && (4 == FD || uD || 6 == FD && (kD > 0 ? sD > 0 ? pD / PU(10, xD - sD … [truncated]
-       if (0 == kD ? (jD.length = zD, UD = 1, zD--) : (jD.length = zD + 1, UD = PU(10, 7 - kD), jD[zD] = sD > 0 ? (pD / PU(10, xD - sD) % PU(10, sD) | 0) * UD : 0), uD)
-         for (;;) {
-           if (0 == zD) {
-             (jD[0] += UD) == OU && (jD[0] = 1, ++DD.e);
-             break
-           }
- ... (6 more removed lines; see GitHub link above)
+     function gI(II, JI) {
+       var iI;
+       return JI || (null !== (iI = II.achXp) && void 0 !== iI ? iI : 0) > 0 || EI(II)
```

#### 22. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L5959-L5970` → after: `L430-L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L430-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/198.js#L430-L436) · [Before (L5959-L5970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/198.js#L5959-L5970)

```diff
-       var FD, kD, sD, UD, xD, dD, uD, pD, zD, jD, tD = DD.constructor,
-         eD = tD.precision;
-       if (!DD.s || !JD.s) return JD.s ? JD.s = -JD.s : JD = new tD(DD), RU ? ux(JD, eD) : JD;
-       if (uD = DD.d, jD = JD.d, kD = JD.e, pD = DD.e, uD = uD.slice(), xD = pD - kD) {
-         for ((zD = xD < 0) ? (FD = uD, xD = -xD, dD = jD.length) : (FD = jD, kD = pD, dD = uD.length), xD > (sD = Math.max(Math.ceil(eD / 7), dD) + 2) && (xD = sD, FD.length = 1), FD.reverse(), sD = xD; sD--;) FD.push(0);
-         FD.reverse()
-       } else {
-         for ((zD = (sD = uD.length) < (dD = jD.length)) && (dD = sD), sD = 0; sD < dD; sD++)
-           if (uD[sD] != jD[sD]) {
-             zD = uD[sD] < jD[sD];
-             break
-           } xD = 0
+       let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pI.d;
+       const EI = [],
+         gI = [];
+       let wI = 0;
+       for (const pI of II) {
+         const II = iI.getDefinition(pI);
+         II && iI.givesClaimAt(pI, JI) && (iI.isClaimableIn(pI, []) ? (EI.push(pI), wI += (0, rI.ib)(II)) : gI.push((0, mI.j)(pI).scope))
```

#### 23. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L5972-L5978` → after: `L438-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L438-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/198.js#L438-L444) · [Before (L5972-L5978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/198.js#L5972-L5978)

```diff
-       for (zD && (FD = uD, uD = jD, jD = FD, JD.s = -JD.s), dD = uD.length, sD = jD.length - dD; sD > 0; --sD) uD[dD++] = 0;
-       for (sD = jD.length; sD > xD;) {
-         if (uD[--sD] < jD[sD]) {
-           for (UD = sD; UD && 0 === uD[--UD];) uD[UD] = OU - 1;
-           --uD[UD], uD[sD] += OU
-         }
-         uD[sD] -= jD[sD]
+       if (0 === EI.length && 0 === gI.length) return null;
+       const MI = new Set(gI);
+       return {
+         keys: EI,
+         xp: wI,
+         inGames: gI.length,
+         inGameScope: 1 === MI.size ? [...MI][0] : null
```

#### 24. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L5985-L5989` → after: `L448-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/198.js#L448-L449) · [Before (L5985-L5989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/198.js#L5985-L5989)

```diff
-     function zx(DD, JD, FD) {
-       var kD, sD = kx(DD),
-         UD = Dx(DD.d),
-         xD = UD.length;
-       return JD ? (FD && (kD = FD - xD) > 0 ? UD = UD.charAt(0) + "." + UD.slice(1) + Ux(kD) : xD > 1 && (UD = UD.charAt(0) + "." + UD.slice(1)), UD = UD + (sD < 0 ? "e" : "e+") + sD) : sD < 0 ? (UD = "0." + Ux(-sD - 1) + UD, FD && (kD = FD - xD) > 0 && (UD += Ux(kD))) : sD >= xD … [truncated]
+     function MI(II) {
+       return II.achSets.filter((II => II.achScope !== rI.mb && II.achUnlocked > 0)).sort(((II, JI) => JI.achUnlocked - II.achUnlocked || JI.achUnlocked / JI.achTotal - II.achUnlocked / II.achTotal))
```

#### 25. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L5992-L5993` → after: `L453-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L453-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/198.js#L453-L454) · [Before (L5992-L5993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/198.js#L5992-L5993)

```diff
-     function jx(DD, JD) {
-       if (DD.length > JD) return DD.length = JD, !0
+     function xI(II) {
+       return II > uI + 1 ? uI : II
```

#### 26. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L5997-L6007` → after: `L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/198.js#L458) · [Before (L5997-L6007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/198.js#L5997-L6007)

```diff
-       if (!DD || "object" !== typeof DD) throw Error(HU + "Object expected");
-       var JD, FD, kD, sD = ["precision", 1, aU, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
-       for (JD = 0; JD < sD.length; JD += 3)
-         if (void 0 !== (kD = DD[FD = sD[JD]])) {
-           if (!(vU(kD) === kD && kD >= sD[JD + 1] && kD <= sD[JD + 2])) throw Error(oU + FD + ": " + kD);
-           this[FD] = kD
-         } if (void 0 !== (kD = DD[FD = "LN10"])) {
-         if (kD != Math.LN10) throw Error(oU + FD + ": " + kD);
-         this[FD] = new this(kD)
-       }
-       return this
+       return II.achRecent.filter((JI => null === JI.achKey || !II.achShowcase.includes(JI.achKey)))
```

#### 27. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L6009-L6010` → after: `L460-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L460-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/198.js#L460-L478) · [Before (L6009-L6010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/198.js#L6009-L6010)

```diff
-     var ex = function DD(JD) {
-       var FD, kD, sD;
+   },
+   38629: (II, JI, iI) => {
+     iI.d(JI, {
+       c: () => XI
+     });
+     var pI = iI(1427),
+       rI = iI.n(pI),
+       mI = iI(66),
+       EI = iI(88),
+       gI = iI(38638),
+       wI = iI(38617),
+       MI = iI(9951),
+       uI = iI(5349),
+       xI = iI(5158),
+       kI = iI(1477),
+       eI = iI(38647),
+ ... (3 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L6012-L6021` → after: `L480-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L480-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/198.js#L480-L536) · [Before (L6012-L6021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/198.js#L6012-L6021)

```diff
-       function UD(DD) {
-         var JD = this;
-         if (!(JD instanceof UD)) return new UD(DD);
-         if (JD.constructor = UD, DD instanceof UD) return JD.s = DD.s, JD.e = DD.e, void(JD.d = (DD = DD.d) ? DD.slice() : DD);
-         if ("number" === typeof DD) {
-           if (0 * DD !== 0) throw Error(oU + DD);
-           if (DD > 0) JD.s = 1;
-           else {
-             if (!(DD < 0)) return JD.s = 0, JD.e = 0, void(JD.d = [0]);
-             DD = -DD, JD.s = -1
+     function XI(II) {
+       let {
+         tabs: JI,
+         value: iI,
+         onChange: pI,
+         ariaLabel: XI,
+         reselectable: HI,
+         rowRef: qI,
+         swipeable: hI = !1,
+         dropdown: ZI = !1
+       } = II;
+       const KI = (0, mI.useRef)(null),
+         yI = null !== qI && void 0 !== qI ? qI : KI,
+         {
+           tabs: cI,
+           body: nI
+ ... (41 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L6023-L6037` → after: `L538-L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L538-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/198.js#L538-L551) · [Before (L6023-L6037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/198.js#L6023-L6037)

```diff
-           return DD === ~~DD && DD < 1e7 ? (JD.e = 0, void(JD.d = [DD])) : dx(JD, DD.toString())
-         }
-         if ("string" !== typeof DD) throw Error(oU + DD);
-         if (45 === DD.charCodeAt(0) ? (DD = DD.slice(1), JD.s = -1) : JD.s = 1, !lU.test(DD)) throw Error(oU + DD);
-         dx(JD, DD)
-       }
-       if (UD.prototype = wU, UD.ROUND_UP = 0, UD.ROUND_DOWN = 1, UD.ROUND_CEIL = 2, UD.ROUND_FLOOR = 3, UD.ROUND_HALF_UP = 4, UD.ROUND_HALF_DOWN = 5, UD.ROUND_HALF_EVEN = 6, UD.ROUND_HALF_CEIL = 7, UD.ROUND_HALF_FLOOR = 8, UD.clone = DD, UD.config = UD.set = tx, void 0 === JD &&  … [truncated]
-         for (sD = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], FD = 0; FD < sD.length;) JD.hasOwnProperty(kD = sD[FD++]) || (JD[kD] = this[kD]);
-       return UD.config(JD), UD
-     }({
-       precision: 20,
-       rounding: 4,
-       toExpNeg: -7,
-       toExpPos: 21,
-       LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
+         }), !CI && (0, LI.jsx)(xI.c, {
+           options: FI,
+           value: iI,
+           padTabs: "2",
+           ariaLabel: XI,
+           reselectable: HI,
+           onChange: pI
+         })]
+       }), cI)
+     }
+   },
+   38647: (II, JI, iI) => {
+     iI.d(JI, {
+       b: () => rI
```

#### 30. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L6039-L6663` → after: `L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/198.js#L553) · [Before (L6039-L6663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/198.js#L6039-L6663)

```diff
-     NU = new ex(1);
-     var yx, hx = ex;
-     ! function(DD) {
-       DD.AED = "aed", DD.AFN = "afn", DD.ALL = "all", DD.AMD = "amd", DD.ANG = "ang", DD.AOA = "aoa", DD.ARS = "ars", DD.AUD = "aud", DD.AWG = "awg", DD.AZN = "azn", DD.BAM = "bam", DD.BBD = "bbd", DD.BDT = "bdt", DD.BGN = "bgn", DD.BHD = "bhd", DD.BIF = "bif", DD.BMD = "bmd", DD … [truncated]
-     }(yx || (yx = {}));
-     const rx = {
-       [yx.AED]: 2,
-       [yx.AFN]: 2,
-       [yx.ALL]: 2,
-       [yx.AMD]: 2,
-       [yx.ANG]: 2,
-       [yx.AOA]: 2,
-       [yx.ARS]: 2,
-       [yx.AUD]: 2,
-       [yx.AWG]: 2,
-       [yx.AZN]: 2,
- ... (609 more removed lines; see GitHub link above)
+     var pI = iI(66);
```

#### 31. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L6665-L6667` → after: `L555-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L555-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/198.js#L555-L563) · [Before (L6665-L6667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/198.js#L6665-L6667)

```diff
-       function NJ(DD) {
-         return DF(DD) ? DD : OJ(DD)
-       }
+     function rI(II) {
+       let {
+         attached: JI = !0,
+         onWheel: iI
+       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const rI = (0, pI.useRef)(iI);
+       rI.current = iI, (0, pI.useEffect)((() => {
+         if (!JI) return;
+         const iI = II.current;
```

#### 32. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L6669-L6698` → after: `L565-L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L565-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/198.js#L565-L567) · [Before (L6669-L6698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/198.js#L6669-L6698)

```diff
-       function aJ(DD, JD, FD, kD, sD, UD) {
-         var xD = 2 & sD,
-           dD = DD.length,
-           uD = JD.length;
-         if (dD != uD && !(xD && uD > dD)) return !1;
-         var pD = UD.get(DD);
-         if (pD && UD.get(JD)) return pD == JD;
-         var zD = -1,
-           jD = !0,
-           tD = 1 & sD ? new cJ : void 0;
-         for (UD.set(DD, JD), UD.set(JD, DD); ++zD < dD;) {
-           var eD = DD[zD],
-             yD = JD[zD];
-           if (kD) var hD = xD ? kD(yD, eD, zD, JD, DD, UD) : kD(eD, yD, zD, DD, JD, UD);
-           if (void 0 !== hD) {
-             if (hD) continue;
- ... (14 more removed lines; see GitHub link above)
+         function pI(II) {
+           var JI;
+           null === (JI = rI.current) || void 0 === JI || JI.call(rI), Math.abs(II.deltaY) <= Math.abs(II.deltaX) || iI.scrollWidth <= iI.clientWidth || (II.preventDefault(), iI.scrollLeft += II.deltaY)
```

#### 33. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L6700-L6737` → after: `L569-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L569-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/198.js#L569-L572) · [Before (L6700-L6737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/198.js#L6700-L6737)

```diff
-         return UD.delete(DD), UD.delete(JD), jD
-       }
- 
-       function RJ(DD, JD) {
-         var FD = DD.__data__;
-         return function(DD) {
-           var JD = typeof DD;
-           return "string" == JD || "number" == JD || "symbol" == JD || "boolean" == JD ? "__proto__" !== DD : null === DD
-         }(JD) ? FD["string" == typeof JD ? "string" : "hash"] : FD.map
-       }
- 
-       function HJ(DD, JD) {
-         var FD = function(DD, JD) {
-           return null == DD ? void 0 : DD[JD]
-         }(DD, JD);
-         return EJ(FD) ? FD : void 0
- ... (22 more removed lines; see GitHub link above)
+         return iI.addEventListener("wheel", pI, {
+           passive: !1
+         }), () => {
+           iI.removeEventListener("wheel", pI)
```

#### 34. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L6739-L6753` → after: `L574-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L574-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/198.js#L574-L590) · [Before (L6739-L6753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/198.js#L6739-L6753)

```diff
-       }(uJ && oJ(new uJ(new ArrayBuffer(1))) != fD || pJ && oJ(new pJ) != jD || zJ && oJ(zJ.resolve()) != yD || jJ && oJ(new jJ) != rD || tJ && oJ(new tJ) != LD) && (oJ = function(DD) {
-         var JD = AD.call(DD),
-           FD = JD == eD ? DD.constructor : void 0,
-           kD = FD ? XJ(FD) : void 0;
-         if (kD) switch (kD) {
-           case yJ:
-             return fD;
-           case hJ:
-             return jD;
-           case rJ:
-             return yD;
-           case GJ:
-             return rD;
-           case BJ:
-             return LD
+       }), [II, JI])
+     }
+   },
+   38617: (II, JI, iI) => {
+     iI.d(JI, {
+       b: () => EI,
+       e: () => gI,
+       g: () => mI,
+       h: () => wI
+     });
+     var pI = iI(66),
+       rI = iI(88);
+     const mI = (0, pI.createContext)({
+         page: null,
+         tabs: null,
+         body: {
+ ... (1 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L6755-L6768` → after: `L592-L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L592-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/198.js#L592-L594) · [Before (L6755-L6768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/198.js#L6755-L6768)

```diff
-         return JD
-       });
-       var OJ = wJ((function(DD) {
-         var JD;
-         DD = null == (JD = DD) ? "" : function(DD) {
-           if ("string" == typeof DD) return DD;
-           if (xF(DD)) return fJ ? fJ.call(DD) : "";
-           var JD = DD + "";
-           return "0" == JD && 1 / DD == -1 / 0 ? "-0" : JD
-         }(JD);
-         var FD = [];
-         return ID.test(DD) && FD.push(""), DD.replace(cD, (function(DD, JD, kD, sD) {
-           FD.push(kD ? sD.replace(CD, "$1") : JD || DD)
-         })), FD
+       }),
+       EI = (0, pI.createContext)((() => {
+         console.warn("useMenuBarHidden outside EverythingMenu")
```

#### 36. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L6771-L6775` → after: `L597-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L597-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/198.js#L597-L603) · [Before (L6771-L6775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/198.js#L6771-L6775)

```diff
-       function QJ(DD) {
-         if ("string" == typeof DD || xF(DD)) return DD;
-         var JD = DD + "";
-         return "0" == JD && 1 / DD == -1 / 0 ? "-0" : JD
-       }
+     function gI(II) {
+       let {
+         children: JI
+       } = II;
+       const iI = (0, pI.useContext)(mI).page;
+       return null === iI ? null : (0, rI.createPortal)(JI, iI)
+     }
```

#### 37. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L6777-L6784` → after: `L605-L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L605-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/198.js#L605-L609) · [Before (L6777-L6784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/198.js#L6777-L6784)

```diff
-       function XJ(DD) {
-         if (null != DD) {
-           try {
-             return wD.call(DD)
-           } catch (JD) {}
-           try {
-             return DD + ""
-           } catch (JD) {}
+     function wI(II) {
+       const JI = (0, pI.useContext)(EI);
+       (0, pI.useLayoutEffect)((() => {
+         if (II) return JI((II => II + 1)), () => {
+           JI((II => II - 1))
```

#### 38. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L6786-L6834` → after: `L611-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L611-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/198.js#L611-L619) · [Before (L6786-L6834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/198.js#L6786-L6834)

```diff
-         return ""
-       }
- 
-       function wJ(DD, JD) {
-         if ("function" != typeof DD || JD && "function" != typeof JD) throw new TypeError("Expected a function");
-         var FD = function() {
-           var kD = arguments,
-             sD = JD ? JD.apply(this, kD) : kD[0],
-             UD = FD.cache;
-           if (UD.has(sD)) return UD.get(sD);
-           var xD = DD.apply(this, kD);
-           return FD.cache = UD.set(sD, xD), xD
-         };
-         return FD.cache = new(wJ.Cache || IJ), FD
-       }
- 
- ... (33 more removed lines; see GitHub link above)
+       }), [II, JI])
+     }
+   },
+   38638: (II, JI, iI) => {
+     iI.d(JI, {
+       b: () => mI
+     });
+     var pI = iI(1908),
+       rI = iI(1453);
```

#### 39. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L6836-L6843` → after: `L621-L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L621-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/198.js#L621-L644) · [Before (L6836-L6843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/198.js#L6836-L6843)

```diff
-       function xF(DD) {
-         return "symbol" == typeof DD || UF(DD) && AD.call(DD) == BD
-       }
-       var dF, uF = ND ? (dF = ND, function(DD) {
-         return dF(DD)
-       }) : function(DD) {
-         return UF(DD) && kF(DD.length) && !!bD[AD.call(DD)]
-       };
+     function mI(II) {
+       let {
+         icon: JI
+       } = II;
+       return "string" === typeof JI ? (0, rI.jsx)(pI.d, {
+         name: JI
+       }) : (0, rI.jsx)(JI, {})
+     }
+   },
+   9951: (II, JI, iI) => {
+     iI.d(JI, {
+       c: () => mI,
+       e: () => xI
+     });
+     var pI = iI(66);
+     const rI = "data-tab-swipe-ignore",
+ ... (8 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L6845-L6846` → after: `L646-L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L646-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/198.js#L646-L743) · [Before (L6845-L6846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/198.js#L6845-L6846)

```diff
-       function pF(DD) {
-         return JF(DD) ? ZJ(DD) : MJ(DD)
+     function xI(II, JI, iI) {
+       const rI = (0, pI.useRef)(iI);
+       rI.current = iI, (0, pI.useEffect)((() => {
+         const iI = II.current;
+         if (!JI || null === iI) return;
+         let pI = null;
+         const mI = II => {
+             pI = null;
+             const JI = II.touches[0];
+             1 !== II.touches.length || !(II.target instanceof Element) || JI.clientX < MI || JI.clientX > window.innerWidth - MI || null !== II.target.closest(uI) || (pI = {
+               x: JI.clientX,
+               y: JI.clientY,
+               time: II.timeStamp,
+               target: II.target
+             })
+           },
+ ... (82 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L6849-L6850` → after: `L747-L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L747-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/198.js#L747-L752) · [Before (L6849-L6850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/198.js#L6849-L6850)

```diff
-       function zF(DD) {
-         return DD
+     function gI() {
+       return (0, mI.isMobile)() && "function" === typeof navigator.vibrate
+     }
+     const wI = new class {
+       constructor(II) {
+         this.deps = II, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
```

#### 42. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L6852-L6861` → after: `L754-L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L754-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/198.js#L754-L761) · [Before (L6852-L6861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/198.js#L6852-L6861)

```diff
-       DD.exports = function(DD, JD, FD) {
-         var kD, sD = DF(DD) || uF(DD);
-         if (JD = YJ(JD), null == FD)
-           if (sD || sF(DD)) {
-             var UD = DD.constructor;
-             FD = sD ? DF(DD) ? new UD : [] : FF(UD) && sF(kD = kJ(DD)) ? sJ(kD) : {}
-           } else FD = {};
-         return (sD ? aD : TJ)(DD, (function(DD, kD, sD) {
-           return JD(FD, DD, kD, sD)
-         })), FD
+       play(II, JI) {
+         var iI;
+         if (!this.deps.enabled()) return;
+         const pI = EI[II],
+           rI = null !== JI && void 0 !== JI ? JI : pI.pattern;
+         if (null === rI) return void console.warn("No vibration pattern for", II);
+         const mI = this.deps.now();
+         mI - this.lastAnyAt < 40 && pI.priority < this.playingPriority || mI - (null !== (iI = this.lastAt.get(II)) && void 0 !== iI ? iI : -1 / 0) < pI.minGapMs || mI < this.playingUntil && pI.priority < this.playingPriority || (this.lastAt.set(II, mI), this.lastAnyAt = mI, this … [truncated]
```

#### 43. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L6863-L6868` → after: `L763-L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L763-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/198.js#L763-L778) · [Before (L6863-L6868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/198.js#L6863-L6868)

```diff
-     }(Lx, Lx.exports));
-     "function" === typeof SuppressedError && SuppressedError;
-     const {
-       h: Sx
-     } = kD
-   }
+     }({
+       vibrate: II => {
+         navigator.vibrate([...II])
+       },
+       now: () => performance.now(),
+       enabled: () => gI() && pI.d.get("isTouchScreen") && pI.d.get("clientEscMenuOptions").vibration && !(0, rI.f)()
+     })
+   },
+   39331: (II, JI, iI) => {
+     iI.d(JI, {
+       d: () => pI
+     });
+     const pI = 10
+   },
+   56071: () => {},
+   56063: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/199.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/199.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93)

#### 1. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/199.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/199.js#L4-L7)

```diff
-   9641: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       BloxdMsnAccountSdk: () => jD,
-       MsnSdkAdaptor: () => hD
+   9956: (II, JI, iI) => {
+     iI.d(JI, {
+       encodeBinaryMessageWithMetricsCookies: () => rI
```

#### 2. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L9-L184` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/199.js#L8) · [Before (L9-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/199.js#L9-L184)

```diff
-     var kD = FD(1717),
-       sD = FD(1438),
-       UD = FD(6264),
-       xD = FD(723),
-       dD = FD(2468);
-     const uD = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
-     let pD = null;
- 
-     function zD() {
-       return pD ??= async function() {
-         await (0, sD.d)(uD, {}, !1);
-         for (let DD = 0; DD < 50 && !window.$msstart; DD++) await (0, xD.I)(100)
-       }(), pD
-     }
-     class jD {
-       constructor() {}
- ... (160 more removed lines; see GitHub link above)
+     var pI = iI(3519);
```

#### 3. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L187-L209` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/199.js#L11) · [Before (L187-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/199.js#L187-L209)

```diff
-       let JD, FD;
-       switch (DD.placement) {
-         case "top":
-           JD = (window.innerWidth - DD.width) / 2, FD = tD;
-           break;
-         case "right":
-           JD = window.innerWidth - DD.width - tD, FD = window.innerHeight / 2 - DD.height / 2 - 10;
-           break;
-         case "left":
-           JD = tD, FD = window.innerHeight / 2 - DD.height / 2 - 10
-       }
-       return {
-         x1: JD,
-         y1: FD,
-         x2: JD + DD.width,
-         y2: FD + DD.height
- ... (7 more removed lines; see GitHub link above)
+       return pI.i.toBuffer(II)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/200.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/200.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f)

#### 1. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/200.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/200.js#L4)

```diff
-   9644: (DD, JD, FD) => {
+   9992: (II, JI, iI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/200.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/200.js#L6)

```diff
-       GameDistributionSdkAdaptor: () => UD
+       BloxdDiscordSDK: () => LI,
+       DiscordLoginCancelledError: () => DI,
+       discordPopupTimeoutMs: () => PI
```

#### 3. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L8-L12` → after: `L10-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L10-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/200.js#L10-L24) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/200.js#L8-L12)

```diff
-     var kD = FD(1717),
-       sD = FD(1438);
-     class UD extends kD.d {
-       constructor(DD) {
-         super(), this.setOnEndCb = DD, this.name = "gamedistribution"
+     var pI = iI(765),
+       rI = iI(448),
+       mI = iI(1488),
+       EI = iI(1508),
+       gI = iI.n(EI),
+       wI = iI(1574),
+       MI = iI(32),
+       uI = iI(784),
+       xI = iI(2557),
+       kI = iI(1857),
+       eI = iI(1576);
+     const PI = 6e5;
+     class DI extends Error {
+       constructor() {
+         super(...arguments), this.name = mI.discordLoginCancelledErrorName
```

#### 4. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L14-L52` → after: `L26-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L26-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/200.js#L26-L36) · [Before (L14-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/200.js#L14-L52)

```diff
-       static async setup() {
-         let DD;
-         let JD;
-         return window.GD_OPTIONS = {
-           gameId: "b35b336d21654aa5a378480d13ed7225",
-           onEvent: FD => {
-             const kD = () => {
-               JD && (window.adCompleteSoResume(), JD = !1), DD && (DD(), DD = null)
-             };
-             switch (FD.name) {
-               case "SDK_GAME_START":
-                 console.log("Gamedis SDK_GAME_START"), JD = !1, DD ? (DD(), DD = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
-                 break;
-               case "SDK_GAME_PAUSE":
-                 console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
-                   preventMovement: !0
- ... (23 more removed lines; see GitHub link above)
+     }
+     class LI {
+       constructor() {
+         this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirect … [truncated]
+         const II = new URL(this.discordRedirectUrl).origin;
+         window.addEventListener("message", (JI => {
+           var iI;
+           if (JI.origin !== II || "oauth_authentication_discord" !== (null === (iI = JI.data) || void 0 === iI ? void 0 : iI.type)) return;
+           if ("string" !== typeof JI.data.code || !JI.data.code) return void this.failPopup(new DI("Discord authentication was cancelled on Discord"));
+           const pI = this.popupWindowPromiseResolve;
+           this.resetPopupState(), null === pI || void 0 === pI || pI(JI.data.code)
```

#### 5. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L55-L56` → after: `L39-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/200.js#L39-L40) · [Before (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/200.js#L55-L56)

```diff
-       playVideoAd(DD, JD) {
-         this.setOnEndCb(DD), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
+       resetPopupState() {
+         null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseRe … [truncated]
```

#### 6. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L58-L59` → after: `L42-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L42-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/200.js#L42-L45) · [Before (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/200.js#L58-L59)

```diff
-       willRequestBanner() {
-         return void 0 !== window.gdsdk.AdType.Display
+       failPopup(II) {
+         var JI;
+         const iI = this.popupWindowPromiseReject;
+         null === (JI = this.popupWindow) || void 0 === JI || JI.close(), this.resetPopupState(), null === iI || void 0 === iI || iI(II)
```

#### 7. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L61-L64` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/200.js#L47-L49) · [Before (L61-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/200.js#L61-L64)

```diff
-       renderBanner(DD) {
-         console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(DD.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, DD.divId), window.gdsdk.showAd(window.gdsdk. … [truncated]
-           containerId: DD.divId
-         }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((DD => console.info(DD)))) : console.error("window.gdsdk.AdType.Display is undefined")
+       openDiscordOAuthWindow() {
+         const II = eI.b.discordClientID;
+         return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${II}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${wi … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/201.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/201.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9)

#### 1. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L4` → after: `L4-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L4-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/201.js#L4-L23) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/201.js#L4)

```diff
-   9652: (DD, JD, FD) => {
+   10003: (II, JI, iI) => {
+     iI.d(JI, {
+       e: () => EI,
+       f: () => gI
+     });
+     var pI = iI(114);
+     const rI = "AW-16469618203",
+       mI = !(0, pI.isMobileApp)();
+ 
+     function EI() {
+       mI && window.gtag("config", rI)
+     }
+ 
+     function gI() {
+       mI && (window.gtag ? window.gtag("event", "conversion", {
+         send_to: `${rI}/ipUBCJKWoJUZEJvcqa09`
+ ... (4 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L6` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/201.js#L25) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/201.js#L6)

```diff
-       CoolMathGamesSdkAdaptor: () => UD
+       BloxdFirebaseSdk: () => eI
```

#### 3. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L8-L25` → after: `L27-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L27-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/201.js#L27-L45) · [Before (L8-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/201.js#L8-L25)

```diff
-     var kD = FD(1717),
-       sD = FD(1438);
-     class UD extends kD.d {
-       constructor() {
-         super(), this.name = "coolmathgames", this.adBreakStartCallback = () => {
-           console.error("adBreakStartCallback not set")
-         }, this.adBreakCompleteCallback = () => {
-           console.error("adBreakCompleteCallback not set")
-         }, document.addEventListener("adBreakStart", this.doAdBreakStart.bind(this)), document.addEventListener("adBreakComplete", this.doAdBreakComplete.bind(this))
-       }
-       doAdBreakStart() {
-         this.adBreakStartCallback();
-         const DD = document.getElementsByClassName("ads-popup");
-         for (const JD of DD) JD instanceof HTMLElement && (JD.style.position = "fixed")
-       }
-       doAdBreakComplete() {
- ... (2 more removed lines; see GitHub link above)
+     var pI = iI(1222),
+       rI = iI(5944),
+       mI = iI(10003),
+       EI = iI(121),
+       gI = iI(114),
+       wI = iI(2358),
+       MI = iI(2870);
+     const uI = {
+       apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
+       authDomain: "bloxd-ee1aa.firebaseapp.com",
+       projectId: "bloxd-ee1aa",
+       storageBucket: "bloxd-ee1aa.appspot.com",
+       messagingSenderId: "758847442742",
+       appId: "1:758847442742:web:7bb74eb261641e30f02d97"
+     };
+     var xI = iI(2462),
+ ... (3 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L40-L42` → after: `L48-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L48-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/201.js#L48-L50) · [Before (L40-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/201.js#L40-L42)

```diff
-           window.parent.cmgGameEvent("start")
-         } catch {
-           console.log("Couldn't access cmgGameEvent on parent")
+           return await eI.setupInternal()
+         } catch (II) {
+           return console.error("Failed to setup Firebase SDK:", II), null
```

#### 5. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L45-L50` → after: `L53-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L53-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/201.js#L53-L128) · [Before (L45-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/201.js#L45-L50)

```diff
-       onGameplayStop() {}
-       onGameEntered() {
-         try {
-           window.parent.cmgGameEvent("start")
-         } catch {
-           console.log("Couldn't access cmgGameEvent on parent")
+       static async setupInternal() {
+         const II = await Promise.all([iI.e(345), iI.e(344)]).then((() => iI(44125))),
+           JI = await Promise.all([iI.e(345), iI.e(346)]).then((() => iI(44159))),
+           PI = await Promise.all([iI.e(345), iI.e(347)]).then((() => iI(44161))),
+           DI = II.initializeApp({
+             ...uI,
+             measurementId: rI.bloxdGa4MeasurementId
+           });
+         (0, rI.setUpGtag)(), window.gtag("config", rI.bloxdGa4MeasurementId), (0, rI.markBloxdGa4Configured)(), (0, mI.e)();
+         const LI = JI.getAnalytics(DI),
+           XI = {
+             portal: EI.currentUrl.getSearchParam("portal") || "root",
+             loggedIn: !1
+           };
+         JI.setUserProperties(LI, XI);
+         const HI = PI.initializeAuth(DI, {
+ ... (60 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/202.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/202.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9)

#### 1. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/202.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/202.js#L4)

```diff
-   9659: (DD, JD, FD) => {
+   10007: (II, JI, iI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/202.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/202.js#L6)

```diff
-       AdMobSdkAdaptor: () => TD
+       BloxdDiscordActivitySdk: () => yI
```

#### 3. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L8-L31` → after: `L8-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L8-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/202.js#L8-L89) · [Before (L8-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/202.js#L8-L31)

```diff
-     var kD = FD(1717),
-       sD = FD(18),
-       UD = FD(6939),
-       xD = FD(2235),
-       dD = FD(2268),
-       uD = FD(861),
-       pD = FD(9666),
-       zD = FD(1908),
-       jD = FD(1921),
-       tD = FD(1915);
- 
-     function eD(DD, JD, FD) {
-       try {
-         (0, jD.reportClientAnalyticsEvent)({
-           type: "milestone",
-           milestone: DD,
- ... (8 more removed lines; see GitHub link above)
+     var pI = iI(10011),
+       rI = iI(448),
+       mI = iI(784),
+       EI = iI(2421),
+       gI = iI(1829),
+       wI = iI(12),
+       MI = iI(1576),
+       uI = iI(134),
+       xI = iI(1566),
+       kI = iI(1612),
+       eI = iI(3153);
+     const PI = {
+         Minigames: "Playing",
+         Puzzle: "Solving",
+         Escape: "Escaping",
+         Parkour: "Parkouring",
+ ... (66 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L34-L40` → after: `L92-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L92-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/202.js#L92-L115) · [Before (L34-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/202.js#L34-L40)

```diff
-     const yD = new Set(["busy", "unsupported", "notInApp"]);
-     const hD = [];
-     let rD = !1;
- 
-     function GD(DD) {
-       const JD = hD.find((JD => JD.requestName === DD));
-       void 0 === JD || JD.opened || (JD.opened = !0, eD("app_ad_opened", performance.now() - JD.requestedAtMs))
+     var XI = iI(259);
+     class HI {
+       constructor(II, JI, iI) {
+         this.fetchCount = II, this.subscribeToCount = JI, this.onChange = iI, this.count = null
+       }
+       async start() {
+         this.subscribeToCount((II => {
+           this.set(II)
+         })).catch((II => {
+           console.error("Failed to follow the Discord Activity's participants:", II)
+         }));
+         try {
+           const II = await this.fetchCount();
+           null === this.count && (this.count = II)
+         } catch (II) {
+           console.error("Failed to get the Discord Activity's participants:", II)
+ ... (8 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L42-L85` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/202.js#L117) · [Before (L42-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/202.js#L42-L85)

```diff
- 
-     function BD(DD, JD, FD, kD, sD) {
-       const UD = performance.now();
-       queueMicrotask((() => {
-         ! function(DD, JD, FD, kD, sD, UD) {
-           eD("app_ad_requested", FD, DD), rD || (rD = !0, (0, xD.observeAppRequestProgress)(GD));
-           const uD = {
-             requestName: JD,
-             requestedAtMs: FD,
-             opened: !1
-           };
-           hD.push(uD);
-           let pD = !1;
-           const zD = () => {
-             !pD && document.hidden && (pD = !0, eD("app_ad_hidden_proxy", performance.now() - FD))
-           };
- ... (28 more removed lines; see GitHub link above)
+     var qI = iI(2565);
```

#### 6. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L88-L117` → after: `L120-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L120-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/202.js#L120-L213) · [Before (L88-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/202.js#L88-L117)

```diff
-         this.slotByPlacement = new Map, this.lastEventAtMs = new Map;
-         for (const [JD, FD] of Object.entries(DD)) void 0 !== FD && this.slotByPlacement.set(FD, JD)
-       }
-       requested(DD, JD) {
-         JD ? this.Bj(DD, "load", "superseded", null) : this.lastEventAtMs.set(DD, performance.now())
-       }
-       closed(DD, JD) {
-         JD && this.Bj(DD, "load", "closed", null)
-       }
-       answered(DD, JD, FD, kD) {
-         let {
-           answersLoad: sD,
-           up: UD,
-           ej: xD
-         } = JD;
-         if (!UD && !sD) return;
- ... (14 more removed lines; see GitHub link above)
+         this.discordSdk = II
+       }
+       async getSkus() {
+         const {
+           skus: II
+         } = await (0, qI.e)("getSkus", this.discordSdk.commands.getSkus()), JI = kI.i.get().getCurrentLanguageCode();
+         return II.map((II => {
+           let {
+             id: iI,
+             price: rI
+           } = II;
+           return {
+             id: iI,
+             displayPrice: pI.j.formatPrice(rI, JI)
+           }
+         }))
+ ... (78 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L119-L135` → after: `L215-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L215-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/202.js#L215-L251) · [Before (L119-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/202.js#L119-L135)

```diff
-         if (ID && void 0 !== UD) try {
-           var pD;
-           const eD = performance.now();
-           (0, jD.reportClientAnalyticsEvent)({
-             type: "milestone",
-             milestone: "app_banner_answer",
-             durationMs: (0, tD.d)(eD - (null !== (pD = this.lastEventAtMs.get(DD)) && void 0 !== pD ? pD : eD), uD.cb),
-             elementValue: `${UD}:${JD}:${kD}`,
-             ...(0, zD.b)()
-           }), null !== sD && "kept_dropped" !== kD && (xD = `${UD}_${kD}`, dD = sD, Promise.resolve().then((() => FD(2522))).then((DD => {
-             let {
-               reportClientError: JD
-             } = DD;
-             JD("app_banner", dD, xD, !1, 3)
-           }), (DD => {
-             console.warn("App banner answers: couldn't load the error reporter", DD)
- ... (1 more removed lines; see GitHub link above)
+         JI === this.activityUpdateId && (this.presence = {
+           details: iI,
+           state: pI,
+           partyCap: (rI = "homePage" === II, mI = (0, gI.h)((0, gI.c)()), rI || mI ? XI.b : null)
+         }, await this.sendPresence())
+       }
+       async sendPresence() {
+         if (null === this.authenticatedAccessToken || null === this.presence) return;
+         const {
+           details: II,
+           state: JI,
+           partyCap: iI
+         } = this.presence, pI = (rI = this.participants.getCount(), mI = iI, null === rI || null === mI ? null : [Math.min(rI, mI), mI]);
+         var rI, mI;
+         await (0, qI.e)("setActivity", this.discordSdk.commands.setActivity({
+           activity: {
+ ... (21 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L137-L183` → after: `L253-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L253-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/202.js#L253-L366) · [Before (L137-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/202.js#L137-L183)

```diff
-           console.warn("App banner answers failed:", eD)
-         }
-       }
-     }
-     const bD = {
-       mobileAndroid: {
-         banners: {
-           leaderboard_1: "ca-app-pub-5991928098122027/7081016880",
-           leaderboard_4: "ca-app-pub-5991928098122027/6301601920",
-           leaderboard_5: "ca-app-pub-5991928098122027/7592152779",
-           skyscraper_1: "ca-app-pub-5991928098122027/1026744422",
-           skyscraper_2: "ca-app-pub-5991928098122027/3483866894",
-           square_1: "ca-app-pub-5991928098122027/6381115670"
-         },
-         rewarded: "ca-app-pub-5991928098122027/5726886857",
-         interstitial: "ca-app-pub-5991928098122027/1979213537"
- ... (31 more removed lines; see GitHub link above)
+           console.log("Discord's invite dialog didn't open, so sharing a link instead:", pI)
+         }
+         const {
+           success: iI
+         } = await (0, qI.e)("shareLink", this.discordSdk.commands.shareLink({
+           message: JI,
+           custom_id: null !== II && void 0 !== II ? II : void 0
+         }));
+         return iI ? "share_link" : "share_link_closed"
+       }
+       getLaunchCustomId() {
+         return this.discordSdk.customId
+       }
+       getCurrentChannelType() {
+         const {
+           channelId: II,
+ ... (98 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L186-L254` → after: `L369-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L369-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/202.js#L369-L387) · [Before (L186-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/202.js#L186-L254)

```diff
-       static async setup() {
-         const DD = "mobileIos" === SD.siteUsed ? "mobileIos" : "mobileAndroid";
-         return console.log(`AD: AdMobSDK initialised for ${DD}`), new TD(DD)
-       }
-       muteGameDuring(DD) {
-         return this.fullScreenAdsInFlight++, sD.e.set({
-           soundOnFromAd: !1
-         }), DD.finally((() => {
-           this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && (sD.e.set({
-             soundOnFromAd: !0
-           }), UD.e.recoverAudio())
-         }))
-       }
-       playRewarded(DD, JD) {
-         const FD = this.adUnitIds.rewarded,
-           kD = xD.appBridge.request("ads.showRewarded", {
- ... (53 more removed lines; see GitHub link above)
+       exit(II) {
+         console.log("Exiting Discord Activity:", II), this.discordSdk.close(pI.m.CLOSE_NORMAL, II)
+       }
+       isMobilePlatform() {
+         return this.discordSdk.platform === pI.g.MOBILE
+       }
+       applyDiscordSafeAreaNotch() {
+         const II = getComputedStyle(document.documentElement),
+           JI = (JI, iI) => {
+             const pI = parseFloat(II.getPropertyValue(`--discord-safe-area-inset-${JI}`));
+             return isNaN(pI) || 0 === iI ? 0 : pI / iI * 100
+           };
+         wI.d.set({
+           notchSize: {
+             top: JI("top", window.innerHeight),
+             right: Math.max(JI("right", window.innerWidth), 7),
+ ... (3 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/203.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/203.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd)

#### 1. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L4` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/203.js#L4-L11) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/203.js#L4)

```diff
-   9675: (DD, JD, FD) => {
+   10011: (II, JI, iI) => {
+     iI.d(JI, {
+       c: () => fm,
+       g: () => Ip,
+       j: () => qE,
+       m: () => vi
+     });
+     var pI = {};
```

#### 2. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L6-L41` → after: `L13-L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L13-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/203.js#L13-L571) · [Before (L6-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/203.js#L6-L41)

```diff
-       AdsenseForGamesSdkAdaptor: () => UD
-     });
-     var kD = FD(1717),
-       sD = FD(1438);
-     class UD extends kD.d {
-       constructor() {
-         super(), this.name = "adsense"
-       }
-       static async setup() {
-         return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(DD) {
-           window.adsbygoogle.push(DD)
-         }, window.adConfig({
-           preloadAdBreaks: "on",
-           sound: "on",
-           onReady: () => {
-             console.log("adsense for games ready")
- ... (20 more removed lines; see GitHub link above)
+       d: () => Sp,
+       j: () => ap,
+       g: () => dp,
+       n: () => Ap,
+       p: () => Np,
+       q: () => kr,
+       v: () => Gp,
+       s: () => jp,
+       x: () => Dr,
+       B: () => Er,
+       F: () => Pr,
+       I: () => Vp,
+       K: () => bp,
+       N: () => wr,
+       R: () => xr,
+       T: () => er,
+ ... (543 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L43-L44` → after: `L573-L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L573-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/203.js#L573-L596) · [Before (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/203.js#L43-L44)

```diff
-           afterAd: () => {
-             console.log("afterAd called"), window.adCompleteSoResume()
+           rI = this._parseSync({
+             data: II,
+             path: pI.path,
+             parent: pI
+           });
+         return oI(pI, rI)
+       }
+       async parseAsync(II, JI) {
+         const iI = await this.safeParseAsync(II, JI);
+         if (iI.success) return iI.data;
+         throw iI.error
+       }
+       async safeParseAsync(II, JI) {
+         const iI = {
+             common: {
+               issues: [],
+ ... (8 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L46-L47` → after: `L598-L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L598-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/203.js#L598-L663) · [Before (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/203.js#L46-L47)

```diff
-           adBreakDone: JD => {
-             console.log("adBreakDone called", JD), clearTimeout(kD), FD || (console.log("Haven't called onEnd yet, calling it from adBreakDone."), DD())
+           pI = this._parse({
+             data: II,
+             path: iI.path,
+             parent: iI
+           }),
+           rI = await (NI(pI) ? pI : Promise.resolve(pI));
+         return oI(iI, rI)
+       }
+       refine(II, JI) {
+         const iI = II => "string" === typeof JI || "undefined" === typeof JI ? {
+           message: JI
+         } : "function" === typeof JI ? JI(II) : JI;
+         return this._refinement(((JI, pI) => {
+           const rI = II(JI),
+             mI = () => pI.addIssue({
+               code: PI.custom,
+ ... (50 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/204.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/204.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1)

#### 1. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/204.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/204.js#L4)

```diff
-   9679: (DD, JD, FD) => {
+   10019: (II, JI, iI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/204.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/204.js#L6)

```diff
-       AditudeSdkAdaptor: () => xD
+       BloxdMsnAccountSdk: () => xI,
+       MsnSdkAdaptor: () => DI
```

#### 3. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L8-L14` → after: `L9-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L9-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/204.js#L9-L110) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/204.js#L8-L14)

```diff
-     var kD = FD(1717),
-       sD = FD(1438);
-     const UD = {
-       video: "pb-slot-interstitial-video",
-       rewarded: "pb-slot-rewarded-video"
-     };
-     class xD extends kD.d {
+     var pI = iI(1827),
+       rI = iI(1553),
+       mI = iI(6548),
+       EI = iI(784),
+       gI = iI(2400);
+     const wI = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
+     let MI = null;
+ 
+     function uI() {
+       return MI ??= async function() {
+         await (0, rI.d)(wI, {}, !1);
+         for (let II = 0; II < 50 && !window.$msstart; II++) await (0, EI.L)(100)
+       }(), MI
+     }
+     class xI {
+       constructor() {}
+ ... (86 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L16` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/204.js#L112) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/204.js#L16)

```diff
-         super(), this.name = "aditude"
+         super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
```

#### 5. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L19-L21` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/204.js#L115) · [Before (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/204.js#L19-L21)

```diff
-         return window.tude = window.tude || {
-           cmd: []
-         }, await (0, sD.d)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new xD
+         return await uI(), new DI
```

#### 6. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L29-L39` → after: `L123-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L123-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/204.js#L123-L169) · [Before (L29-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/204.js#L29-L39)

```diff
-       renderBanner(DD) {
-         const JD = this.getBaseDivId(DD.adId, DD.width, DD.height);
-         window.tude.cmd.push((function() {
-           window.tude.refreshAdsViaDivMappings([{
-             divId: DD.divId,
-             baseDivId: JD
-           }])
-         }))
-       }
-       getBaseDivId(DD, JD, FD) {
-         return `pb-slot-bloxdio-${JD}-${FD}${DD>1?`-${DD}`:""}`
+       canShowBloxdAd(II) {
+         for (const JI in PI)
+           if (II.adId in PI[JI]) return !1;
+         return !0
+       }
+       async renderBanner(II) {
+         if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,mI.e)(II)}: msn placement is already showing so not requesting`);
+         const JI = PI[II.adType][II.adId];
+         if ((0, EI.G)(JI)) return void console.warn(`AD ${(0,mI.e)(II)}: no msn placement is configured for this bloxd placement so not showing any ad`);
+         const iI = [];
+         for (const pI of JI)
+           for (const II of eI[pI])
+             if (II.width <= window.innerWidth - 40 && II.height <= window.innerHeight - 40) {
+               const JI = {
+                 placement: pI,
+                 width: II.width,
+ ... (31 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L42-L48` → after: `L172-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L172-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/204.js#L172-L184) · [Before (L42-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/204.js#L42-L48)

```diff
-         var kD;
-         let sD = !1;
-         const xD = () => {
-             document.getElementById("GenericVideoWrapper").style.display = "none", sD = !0
-           },
-           dD = (DD, JD) => {
-             console.error(`AD: Error while playing Aditude video ad: ${DD}:`, JD), xD(), FD()
+         const pI = JI => {
+           console.error(`AD: Error while playing MSN ${II} ad: `, JI), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), iI()
+         };
+         if (window.$msstart) {
+           console.log(`AD: Attempting to play MSN ${II} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
+           const iI = async () => {
+             try {
+               const iI = await window.$msstart.loadAdsAsync("rewarded" === II),
+                 pI = await window.$msstart.showAdsAsync(iI.instanceId);
+               this.clearAllBannerAds(), await pI.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${II} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), JI()
+             } catch (iI) {
+               pI(iI)
+             }
```

#### 8. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L50-L79` → after: `L186-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L186-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/204.js#L186-L216) · [Before (L50-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/204.js#L50-L79)

```diff
-         if (console.log(`AD: Requesting Aditude ${DD} ad`), void 0 === (null === (kD = window.tude) || void 0 === kD ? void 0 : kD.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${DD} ad playing`), void dD("Aditude ad lib not loaded", null);
-         document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
-           console.log("AD: Inside Aditude window.tude.cmd.push");
-           try {
-             window.tude.requestInstreamPlayer({
-               code: UD[DD],
-               divId: "GenericVideoInner",
-               mode: "adOnly"
-             }).then((FD => {
-               console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), FD.on("playerClose", ((FD, kD) => {
-                 console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${DD} ad`), xD(), JD()
-               })).on("adPrefetchError", ((DD, JD) => {
-                 console.log("AD: Inside Aditude player.on adPrefetchError"), dD("Prefetch error", JD)
-               })).on("adError", ((DD, JD) => {
-                 console.log("AD: Inside Aditude player.on adError"), dD("Generic error", JD)
-               }));
- ... (14 more removed lines; see GitHub link above)
+           window.adStartSoPause(null, {
+             preventMovement: !0
+           }), iI()
+         } else pI(`AD: Can't play MSN ${II} ad because sdk is not loaded`)
+       }
+     }
+ 
+     function LI(II) {
+       let JI, iI;
+       switch (II.placement) {
+         case "top":
+           JI = (window.innerWidth - II.width) / 2, iI = kI;
+           break;
+         case "right":
+           JI = window.innerWidth - II.width - kI, iI = window.innerHeight / 2 - II.height / 2 - 10;
+           break;
+ ... (15 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/205.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/205.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7)

#### 1. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L683-L3008` → after: `L5-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L5-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/205.js#L5-L66) · [Before (L683-L3008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/205.js#L683-L3008)

```diff
-     var kD = FD(10017);
-     JD.e = {
-       prefix: kD.prefix,
-       iconName: kD.iconName,
-       icon: [kD.width, kD.height, kD.aliases, kD.unicode, kD.svgPathData]
-     }, JD.g = JD.e, kD.prefix, kD.iconName, kD.width, kD.height, kD.aliases, kD.unicode, kD.svgPathData, kD.aliases
-   },
-   10035: (DD, JD) => {
-     var FD = "compress",
-       kD = [],
-       sD = "f066",
-       UD = "M160 64c0-17.7-14.3-32-32-32S96 46.3 96 64l0 64-64 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l96 0c17.7 0 32-14.3 32-32l0-96zM32 320c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0 0 64c0 17.7 14.3 32 32 32s32-14.3 32-32l0-96c0-17.7-14.3-32-32-32l-96 0zM352 64c0-17.7-14.3-32-32-3 … [truncated]
-     JD.b = {
-       prefix: "fas",
-       iconName: FD,
-       icon: [448, 512, kD, sD, UD]
- ... (2310 more removed lines; see GitHub link above)
+     iI.r(JI), iI.d(JI, {
+       GameDistributionSdkAdaptor: () => mI
+     });
+     var pI = iI(1827),
+       rI = iI(1553);
+     class mI extends pI.e {
+       constructor(II) {
+         super(), this.setOnEndCb = II, this.name = "gamedistribution"
+       }
+       static async setup() {
+         let II;
+         let JI;
+         return window.GD_OPTIONS = {
+           gameId: "b35b336d21654aa5a378480d13ed7225",
+           onEvent: iI => {
+             const pI = () => {
+ ... (46 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/206.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/206.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643)

#### 1. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L4-L28` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/206.js#L4-L6) · [Before (L4-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/206.js#L4-L28)

```diff
-   11316: (DD, JD) => {
-     var FD = "youtube",
-       kD = [61802],
-       sD = "f167",
-       UD = "M549.7 124.1C543.5 100.4 524.9 81.8 501.4 75.5 458.9 64 288.1 64 288.1 64S117.3 64 74.7 75.5C51.2 81.8 32.7 100.4 26.4 124.1 15 167 15 256.4 15 256.4s0 89.4 11.4 132.3c6.3 23.6 24.8 41.5 48.3 47.8 42.6 11.5 213.4 11.5 213.4 11.5s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48. … [truncated]
-     JD.b = {
-       prefix: "fab",
-       iconName: FD,
-       icon: [576, 512, kD, sD, UD]
-     }, JD.d = JD.b
-   },
-   41276: (DD, JD) => {
-     var FD = "anchor",
-       kD = [9875],
-       sD = "f13d",
-       UD = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
- ... (9 more removed lines; see GitHub link above)
+   10031: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       CoolMathGamesSdkAdaptor: () => mI
```

#### 2. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L30-L281` → after: `L8-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L8-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/206.js#L8-L54) · [Before (L30-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/206.js#L30-L281)

```diff
-     var FD = "bolt",
-       kD = [9889, "zap"],
-       sD = "f0e7",
-       UD = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
-     JD.definition = {
-       prefix: "fas",
-       iconName: FD,
-       icon: [448, 512, kD, sD, UD]
-     }, JD.faBolt = JD.definition, JD.prefix = "fas", JD.iconName = FD, JD.width = 448, JD.height = 512, JD.ligatures = kD, JD.unicode = sD, JD.svgPathData = UD, JD.aliases = kD
-   },
-   9929: (DD, JD) => {
-     var FD = "circle",
-       kD = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
-       sD = "f111",
-       UD = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
-     JD.b = {
- ... (236 more removed lines; see GitHub link above)
+     var pI = iI(1827),
+       rI = iI(1553);
+     class mI extends pI.e {
+       constructor() {
+         super(), this.name = "coolmathgames", this.adBreakStartCallback = () => {
+           console.error("adBreakStartCallback not set")
+         }, this.adBreakCompleteCallback = () => {
+           console.error("adBreakCompleteCallback not set")
+         }, document.addEventListener("adBreakStart", this.doAdBreakStart.bind(this)), document.addEventListener("adBreakComplete", this.doAdBreakComplete.bind(this))
+       }
+       doAdBreakStart() {
+         this.adBreakStartCallback();
+         const II = document.getElementsByClassName("ads-popup");
+         for (const JI of II) JI instanceof HTMLElement && (JI.style.position = "fixed")
+       }
+       doAdBreakComplete() {
+ ... (31 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/207.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/207.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376)

#### 1. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L4-L11` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/207.js#L4-L6) · [Before (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/207.js#L4-L11)

```diff
-   12018: (DD, JD, FD) => {
-     FD.d(JD, {
-       b: () => GD,
-       f: () => hD,
-       g: () => rD,
-       i: () => yD,
-       k: () => eD,
-       o: () => tD
+   10039: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       AdMobSdkAdaptor: () => VI
```

#### 2. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L13-L60` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/207.js#L8-L17) · [Before (L13-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/207.js#L13-L60)

```diff
-     FD(66);
-     var kD = FD(1319),
-       sD = FD.n(kD),
-       UD = FD(757),
-       xD = FD(2432),
-       dD = FD(1447),
-       uD = FD(4801),
-       pD = FD(12024),
-       zD = FD(1349);
- 
-     function jD(DD) {
-       return (0, pD.v)(DD, UD.n, pD.f, pD.i, pD.l)
-     }
- 
-     function tD(DD) {
-       const JD = [];
- ... (32 more removed lines; see GitHub link above)
+     var pI = iI(1827),
+       rI = iI(12),
+       mI = iI(7273),
+       EI = iI(2358),
+       gI = iI(2387),
+       wI = iI(946),
+       MI = iI(10042),
+       uI = iI(2051),
+       xI = iI(2063),
+       kI = iI(2054);
```

#### 3. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L63-L64` → after: `L20-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L20-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/207.js#L20-L32) · [Before (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/207.js#L63-L64)

```diff
-       const kD = null !== JD ? DD[JD] : null;
-       return null !== kD ? (0, xD.k)(kD).displayName : FD("emotes:pickEmote")
+       try {
+         (0, xI.reportClientAnalyticsEvent)({
+           type: "milestone",
+           milestone: II,
+           durationMs: (0, kI.c)(JI, wI.kb),
+           ...void 0 !== iI && {
+             elementValue: iI
+           },
+           ...(0, uI.d)()
+         })
+       } catch (pI) {
+         console.error("App ad milestones failed:", pI)
+       }
```

#### 4. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L68-L289` → after: `L39-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L39-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/207.js#L39-L51) · [Before (L68-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/207.js#L68-L289)

```diff
-       let {
-         slots: JD,
-         highlightedSlotIdx: FD,
-         centreLabel: kD,
-         onSelect: tD
-       } = DD;
-       const {
-         t: eD
-       } = (0, dD.I)();
-       return (0, zD.jsxs)("div", {
-         className: "EmoteWheel",
-         style: {
-           width: 2 * pD.r + "rem",
-           height: 2 * pD.r + "rem"
-         },
-         children: [(0, zD.jsxs)("svg", {
- ... (206 more removed lines; see GitHub link above)
+       const JI = DI.find((JI => JI.requestName === II));
+       void 0 === JI || JI.opened || (JI.opened = !0, eI("app_ad_opened", performance.now() - JI.requestedAtMs))
+     }
+ 
+     function HI(II, JI, iI, pI, rI) {
+       const mI = performance.now();
+       queueMicrotask((() => {
+         ! function(II, JI, iI, pI, rI, mI) {
+           eI("app_ad_requested", iI, II), LI || (LI = !0, (0, EI.observeAppRequestProgress)(XI));
+           const wI = {
+             requestName: JI,
+             requestedAtMs: iI,
+             opened: !1
```

#### 5. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L291-L382` → after: `L53-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L53-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/207.js#L53-L69) · [Before (L291-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/207.js#L291-L382)

```diff
-         return document.addEventListener("mousemove", sD), () => {
-           document.removeEventListener("mousemove", sD)
-         }
-       }), [FD, aD, iD]);
-       const WD = null === FD,
-         AD = !WD || RD;
-       if ((0, kD.useLayoutEffect)((() => {
-           var DD;
-           null === (DD = YD.current) || void 0 === DD || DD.toggleAttribute("inert", WD)
-         }), [WD, AD]), !AD) return null;
-       const DJ = WD ? oD : "hold" === FD || "pad" === FD ? ZD : null,
-         JJ = (0, rD.g)(aD, WD ? oD : ZD, DD);
-       return (0, ID.jsx)("div", {
-         ref: YD,
-         className: (0, rD.i)({
-           closed: WD,
- ... (76 more removed lines; see GitHub link above)
+           DI.push(wI);
+           let MI = !1;
+           const uI = () => {
+             !MI && document.hidden && (MI = !0, eI("app_ad_hidden_proxy", performance.now() - iI))
+           };
+           document.addEventListener("visibilitychange", uI);
+           let xI = "error";
+           pI.then((II => {
+             xI = mI(II), qI(wI, uI)
+           }), (II => {
+             xI = function(II) {
+               return II instanceof gI.b ? "timeout" === II.code ? "timeout" : PI.has(II.code) ? "refused" : "error" : "error"
+             }(II), qI(wI, uI)
+           })), rI.finally((() => {
+             eI("app_ad_closed", performance.now() - iI, xI)
+           }))
+ ... (1 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L410-L420` → after: `L74-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L74-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/207.js#L74-L89) · [Before (L410-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/207.js#L410-L420)

```diff
-       let FD = () => {},
-         kD = null;
-       const sD = () => {
-         FD = DD((() => {
-           const DD = (0, zD.c)();
-           null !== DD ? (kD = DD, JD(DD)) : FD = (0, zD.m)(sD)
-         }))
-       };
-       return sD(), () => {
-         var DD;
-         FD(), null === (DD = kD) || void 0 === DD || DD()
+       document.removeEventListener("visibilitychange", JI), DI.splice(DI.indexOf(II), 1)
+     }(0, MI.h)((function(II) {
+       return DI.some((JI => JI.opened || II - JI.requestedAtMs < 15e3))
+     }));
+     var hI = iI(870),
+       ZI = iI(6548),
+       KI = iI(468),
+       yI = iI(2407);
+     const cI = Math.random() < .25,
+       nI = new Set(["banner not loaded when kept", "kept banner expired", "kept banner reloaded"]),
+       CI = /^\[googleMobileAds\/(?:error-code-)?([a-z-]+)\]/,
+       FI = new Set(wI.e);
+     class NI {
+       constructor(II) {
+         this.slotByPlacement = new Map, this.lastEventAtMs = new Map;
+         for (const [JI, iI] of Object.entries(II)) void 0 !== iI && this.slotByPlacement.set(iI, JI)
```

#### 7. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L422-L549` → after: `L91-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/207.js#L91-L92) · [Before (L422-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/207.js#L422-L549)

```diff
-     }
- 
-     function BD(DD, JD) {
-       return GD((JD => function(DD, JD) {
-         let FD, kD = !1,
-           sD = () => {};
-         const UD = () => {
-           if (kD) return;
-           const xD = DD.pollMsUntilIdle();
-           xD > 0 ? FD = setTimeout(UD, xD) : sD = (0, pD.d)((FD => {
-             kD || (FD.timeRemaining() < eD || DD.pollMsUntilIdle() > 0 ? UD() : JD())
-           }))
-         };
-         return UD(), () => {
-           kD = !0, clearTimeout(FD), sD()
-         }
- ... (112 more removed lines; see GitHub link above)
+       requested(II, JI) {
+         JI ? this.qx(II, "load", "superseded", null) : this.lastEventAtMs.set(II, performance.now())
```

#### 8. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L551-L648` → after: `L94-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/207.js#L94-L95) · [Before (L551-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/207.js#L551-L648)

```diff
-   },
-   12045: (DD, JD, FD) => {
-     FD.d(JD, {
-       b: () => jD,
-       c: () => eD,
-       f: () => yD
-     });
-     var kD = FD(66),
-       sD = FD(18),
-       UD = FD(12050),
-       xD = FD(12054),
-       dD = FD(4764),
-       uD = FD(12018),
-       pD = FD(12062),
-       zD = FD(1633);
-     const jD = 150,
- ... (82 more removed lines; see GitHub link above)
+       closed(II, JI) {
+         JI && this.qx(II, "load", "closed", null)
```

#### 9. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L650-L684` → after: `L97-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L97-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/207.js#L97-L106) · [Before (L650-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/207.js#L650-L684)

```diff
-     }
-   },
-   12094: (DD, JD, FD) => {
-     FD.d(JD, {
-       c: () => xD
-     });
-     var kD = FD(66),
-       sD = FD(11990),
-       UD = FD(4150);
- 
-     function xD() {
-       const DD = (0, UD.n)("shopInfo"),
-         [, JD] = (0, kD.useState)((() => (0, sD.e)(DD)));
-       return (0, UD.j)("shopInfo", (DD => {
-         JD((0, sD.e)(DD))
-       })), !(0, sD.e)(DD)
- ... (19 more removed lines; see GitHub link above)
+       answered(II, JI, iI, pI) {
+         let {
+           answersLoad: rI,
+           up: mI,
+           Px: EI
+         } = JI;
+         if (!mI && !rI) return;
+         let gI = "refresh";
+         mI ? rI ? gI = "load" : EI && (gI = "hidden") : gI = "late";
+         const wI = function(II, JI) {
```

#### 10. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L686-L708` → after: `L108-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L108-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/207.js#L108-L137) · [Before (L686-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/207.js#L686-L708)

```diff
-           JD.push({
-             kind: "customButton",
-             id: UD.id,
-             icon: UD.icon,
-             description: UD.description
-           })
-         }
-         return JD
-       },
-       UD = DD => DD.length >= 2,
-       xD = DD => "specialAction" !== DD.kind,
-       dD = (DD, JD) => {
-         if (null === DD || null === JD) return DD === JD;
-         if (DD.kind !== JD.kind) return !1;
-         switch (DD.kind) {
-           case "reload":
- ... (7 more removed lines; see GitHub link above)
+           if (II) return "filled";
+           if (null === JI) return "other";
+           if (nI.has(JI)) return "kept_dropped";
+           const rI = null === (iI = CI.exec(JI)) || void 0 === iI || null === (pI = iI[1]) || void 0 === pI ? void 0 : pI.replaceAll("-", "_");
+           return void 0 !== rI && FI.has(rI) ? rI : "other"
+         }(iI, pI);
+         this.qx(II, gI, wI, pI), this.lastEventAtMs.set(II, performance.now())
+       }
+       qx(II, JI, pI, rI) {
+         const mI = this.slotByPlacement.get(II);
+         var EI, gI;
+         if (cI && void 0 !== mI) try {
+           var MI;
+           const eI = performance.now();
+           (0, xI.reportClientAnalyticsEvent)({
+             type: "milestone",
+ ... (14 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L711-L735` → after: `L140-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L140-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/207.js#L140-L152) · [Before (L711-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/207.js#L711-L735)

```diff
-   },
-   11955: (DD, JD, FD) => {
-     FD.d(JD, {
-       b: () => zD,
-       d: () => eD,
-       g: () => jD,
-       h: () => yD
-     });
-     var kD = FD(66),
-       sD = FD(22),
-       UD = FD(1855),
-       xD = FD(11961),
-       dD = FD(11969);
-     let uD = null;
-     const pD = () => uD,
-       zD = DD => {
- ... (9 more removed lines; see GitHub link above)
+     }
+     const AI = {
+       mobileAndroid: {
+         banners: {
+           leaderboard_1: "ca-app-pub-5991928098122027/7081016880",
+           leaderboard_4: "ca-app-pub-5991928098122027/6301601920",
+           leaderboard_5: "ca-app-pub-5991928098122027/7592152779",
+           skyscraper_1: "ca-app-pub-5991928098122027/1026744422",
+           skyscraper_2: "ca-app-pub-5991928098122027/3483866894",
+           square_1: "ca-app-pub-5991928098122027/6381115670"
+         },
+         rewarded: "ca-app-pub-5991928098122027/5726886857",
+         interstitial: "ca-app-pub-5991928098122027/1979213537"
```

#### 12. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L737-L739` → after: `L154-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L154-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/207.js#L154-L164) · [Before (L737-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/207.js#L737-L739)

```diff
-       yD = () => {
-         const [DD, JD] = (0, kD.useState)(tD);
-         return (0, UD.f)(dD.i, JD), DD
+       mobileIos: {
+         banners: {
+           leaderboard_1: "ca-app-pub-5991928098122027/4652945503",
+           leaderboard_4: "ca-app-pub-5991928098122027/2921518285",
+           leaderboard_5: "ca-app-pub-5991928098122027/7518781992",
+           skyscraper_1: "ca-app-pub-5991928098122027/8344778507",
+           skyscraper_2: "ca-app-pub-5991928098122027/3781201590",
+           square_1: "ca-app-pub-5991928098122027/2468119924"
+         },
+         rewarded: "ca-app-pub-5991928098122027/5014392212",
+         interstitial: "ca-app-pub-5991928098122027/4405533493"
```

#### 13. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L741-L790` → after: `L166-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L166-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/207.js#L166-L188) · [Before (L741-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/207.js#L741-L790)

```diff
-   },
-   11969: (DD, JD, FD) => {
-     FD.d(JD, {
-       c: () => UD,
-       f: () => kD,
-       i: () => sD,
-       l: () => dD,
-       p: () => uD,
-       s: () => pD,
-       u: () => xD
-     });
-     const kD = "controllerActionHintChanged",
-       sD = "controllerActionWheelHintChanged",
-       UD = "controllerOpenChat",
-       xD = "controllerSneakToggledChanged",
-       dD = "controllerAttackLatchedChanged",
- ... (34 more removed lines; see GitHub link above)
+     };
+     class VI extends pI.e {
+       constructor(II) {
+         super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.renderedDivByBloxdId = new Map, this.filledPlacements = new Set, this.keptBloxdIds = new Set, this.bannerFirstResponseSeen = new Set,  … [truncated]
+           const JI = this.unsettledInterstitials[0];
+           var iI;
+           "ads.showInterstitial" !== II || void 0 === JI || JI.opened || (JI.opened = !0, null === (iI = JI.onCovers) || void 0 === iI || iI.call(JI))
+         })), EI.appBridge.on("ads.bannerStatus", (II => {
+           let {
+             placementId: JI,
+             shown: iI,
+             error: pI
+           } = II;
+           const rI = this.loadsAwaitingAnswer.delete(JI),
+             mI = this.isPlacementUp(JI);
+           if (this.answers.answered(JI, {
+ ... (7 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L792-L826` → after: `L190-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L190-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/207.js#L190-L192) · [Before (L792-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/207.js#L792-L826)

```diff
-   },
-   11870: (DD, JD, FD) => {
-     FD.d(JD, {
-       d: () => tD,
-       e: () => dD,
-       g: () => uD,
-       k: () => xD,
-       o: () => UD,
-       s: () => zD,
-       t: () => jD
-     });
-     let kD = null;
-     const sD = new Set,
-       UD = DD => (kD = DD, () => {
-         if (kD === DD) {
-           kD = null;
- ... (19 more removed lines; see GitHub link above)
+       static async setup() {
+         const II = "mobileIos" === hI.siteUsed ? "mobileIos" : "mobileAndroid";
+         return console.log(`AD: AdMobSDK initialised for ${II}`), new VI(II)
```

#### 15. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L828-L851` → after: `L194-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L194-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/207.js#L194-L201) · [Before (L828-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/207.js#L828-L851)

```diff
-   },
-   11887: (DD, JD, FD) => {
-     FD.d(JD, {
-       d: () => UD,
-       f: () => xD
-     });
-     var kD = FD(66);
-     const sD = new WeakMap,
-       UD = DD => {
-         var JD, FD;
-         return null !== (JD = null === (FD = sD.get(DD)) || void 0 === FD ? void 0 : FD.current) && void 0 !== JD ? JD : null
-       },
-       xD = (DD, JD) => {
-         const FD = (0, kD.useRef)(JD);
-         FD.current = JD;
-         const UD = (0, kD.useRef)(null);
- ... (8 more removed lines; see GitHub link above)
+       muteGameDuring(II) {
+         return this.fullScreenAdsInFlight++, rI.d.set({
+           soundOnFromAd: !1
+         }), II.finally((() => {
+           this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && (rI.d.set({
+             soundOnFromAd: !0
+           }), mI.b.recoverAudio())
+         }))
```

#### 16. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L853-L924` → after: `L203-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L203-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/207.js#L203-L206) · [Before (L853-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/207.js#L853-L924)

```diff
-   },
-   12082: (DD, JD, FD) => {
-     FD.d(JD, {
-       e: () => xD,
-       i: () => uD,
-       l: () => dD
-     });
-     FD(22);
-     var kD = FD(2705),
-       sD = FD(1825),
-       UD = FD(1812);
-     const xD = DD => {
-         var JD, FD;
-         return (0, UD.j)() && null !== (JD = null === (FD = (0, sD.g)()) || void 0 === FD ? void 0 : FD.getGlyphForNoaAction(DD)) && void 0 !== JD ? JD : null
-       },
-       dD = "controllerGlyph:",
- ... (56 more removed lines; see GitHub link above)
+       playRewarded(II, JI) {
+         const iI = this.adUnitIds.rewarded,
+           pI = EI.appBridge.request("ads.showRewarded", {
+             placementId: iI
```

#### 17. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L926-L963` → after: `L208-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L208-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/207.js#L208-L226) · [Before (L926-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/207.js#L926-L963)

```diff
-           for (let FD = 0; FD < kD.length; FD++) tD.axes.push(Number(kD[FD]));
-           return tD
-         } : null
-       })("undefined" === typeof Gamepad ? null : Gamepad.prototype, "undefined" === typeof GamepadButton ? null : GamepadButton.prototype),
-       dD = "undefined" === typeof Navigator ? null : Navigator.prototype.getGamepads,
-       uD = () => dD ? dD.call(navigator) : []
-   },
-   11348: (DD, JD, FD) => {
-     FD.d(JD, {
-       c: () => sD
-     });
-     const kD = DD => ({
-         pressed: DD,
-         value: DD ? 1 : 0
-       }),
-       sD = DD => {
- ... (22 more removed lines; see GitHub link above)
+         HI("rewarded", "ads.showRewarded", pI, this.muteGameDuring(pI).then((iI => {
+           let {
+             rewarded: pI
+           } = iI;
+           pI ? II() : JI()
+         }), (II => {
+           console.warn(`AD ${iI}: AdMob rewarded failed:`, II), JI()
+         })), (II => {
+           let {
+             rewarded: JI
+           } = II;
+           return JI ? "rewarded" : "not_rewarded"
+         }))
+       }
+       playVideoAd(II, JI, iI) {
+         const pI = this.adUnitIds.interstitial,
+ ... (3 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L965-L970` → after: `L228-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L228-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/207.js#L228-L245) · [Before (L965-L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/207.js#L965-L970)

```diff
-         return {
-           ...DD,
-           mapping: "standard",
-           buttons: [JD(1), JD(2), JD(0), JD(3), JD(4), JD(5), JD(6), JD(7), JD(8), JD(9), JD(10), JD(11), kD(UD.up), kD(UD.down), kD(UD.left), kD(UD.right), JD(12)],
-           axes: [FD(0), FD(1), FD(2), FD(sD ? 5 : 3)]
-         }
+         this.unsettledInterstitials.push(rI);
+         const mI = EI.appBridge.request("ads.showInterstitial", {
+             placementId: pI
+           }),
+           gI = () => {
+             this.unsettledInterstitials.splice(this.unsettledInterstitials.indexOf(rI), 1)
+           };
+         mI.then(gI, gI);
+         HI(JI, "ads.showInterstitial", mI, this.muteGameDuring(mI).then((() => {
+           II()
+         }), (JI => {
+           console.warn(`AD ${pI}: AdMob interstitial failed:`, JI), II()
+         })), (II => {
+           let {
+             shown: JI
+           } = II;
+ ... (2 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L972-L979` → after: `L247-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L247-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/207.js#L247-L256) · [Before (L972-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/207.js#L972-L979)

```diff
-   },
-   11924: (DD, JD, FD) => {
-     FD.d(JD, {
-       d: () => UD,
-       h: () => sD
-     });
-     let kD = null;
-     const sD = function(DD) {
+       renderBanner(II) {
+         const JI = (0, ZI.e)(II),
+           iI = this.adUnitIds.banners[JI];
+         if (void 0 === iI) return;
+         const pI = document.getElementById(II.divId);
+         if (!pI) return console.warn(`AD ${JI}: AdMob renderBanner called but div ${II.divId} is not in DOM`), void this.clearKeptBanner(II);
+         const rI = pI.getBoundingClientRect(),
+           mI = window.innerWidth,
+           gI = window.innerHeight;
+         if (0 === mI || 0 === gI) return console.warn(`AD ${JI}: AdMob renderBanner skipped \u2014 viewport has zero dimension`), void this.clearKeptBanner(II);
```

#### 20. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L981-L990` → after: `L258-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L258-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/207.js#L258-L268) · [Before (L981-L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/207.js#L981-L990)

```diff
-           cycle: DD,
-           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
-         };
-         return kD = JD, () => {
-           kD === JD && (kD = null)
-         }
-       },
-       UD = () => {
-         var DD;
-         return null !== (DD = kD) && void 0 !== DD && DD.canCycle() ? kD.cycle : null
+             x1: KI.d.clamp(rI.left / mI * 100, 0, 100),
+             y1: KI.d.clamp(rI.top / gI * 100, 0, 100),
+             x2: KI.d.clamp(rI.right / mI * 100, 0, 100),
+             y2: KI.d.clamp(rI.bottom / gI * 100, 0, 100)
+           },
+           MI = this.bannerPlacementByBloxdId.get(JI) === iI,
+           uI = this.keptBloxdIds.has(JI) && MI;
+         this.keptBloxdIds.delete(JI), this.bannerPlacementByBloxdId.set(JI, iI), this.renderedDivByBloxdId.set(JI, II.divId), console.log(`AD ${JI}: AdMob renderBanner placementId=${iI}${uI?" (kept ad)":""} box=`, wI), uI || (this.filledPlacements.delete(iI), this.answers.request … [truncated]
+           placementId: iI,
+           ...wI
+         })
```

#### 21. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L992-L1011` → after: `L270-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L270-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/207.js#L270-L275) · [Before (L992-L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/207.js#L992-L1011)

```diff
-   },
-   12038: (DD, JD, FD) => {
-     FD.d(JD, {
-       e: () => sD,
-       h: () => xD,
-       j: () => UD,
-       l: () => kD,
-       n: () => dD,
-       o: () => pD,
-       r: () => zD
-     });
-     const kD = "controllerActionWheelOpen",
-       sD = "controllerActionWheelAim",
-       UD = "controllerActionWheelCommit",
-       xD = "controllerActionWheelClose",
-       dD = "controllerActionWheelPick";
- ... (4 more removed lines; see GitHub link above)
+       clearBanner(II) {
+         const JI = (0, ZI.e)(II),
+           iI = this.bannerPlacementByBloxdId.get(JI);
+         if (void 0 === iI) return;
+         const pI = this.renderedDivByBloxdId.get(JI);
+         pI === II.divId ? (console.log(`AD ${JI}: AdMob clearBanner placementId=${iI}`), this.dropBanner(JI, iI)) : console.log(`AD ${JI}: AdMob clearBanner for ${II.divId} ignored: the slot's banner is ${pI}'s`)
```

#### 22. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L1013-L1041` → after: `L277-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L277-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/207.js#L277-L280) · [Before (L1013-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/207.js#L1013-L1041)

```diff
-   },
-   12036: (DD, JD, FD) => {
-     FD.d(JD, {
-       c: () => UD,
-       f: () => sD
-     });
-     let kD = 0;
-     const sD = () => {
-         kD++
-       },
-       UD = () => kD
-   },
-   11916: (DD, JD, FD) => {
-     FD.d(JD, {
-       c: () => uD,
-       e: () => sD,
- ... (13 more removed lines; see GitHub link above)
+       dropBanner(II, JI) {
+         this.answers.closed(JI, this.loadsAwaitingAnswer.has(JI)), this.bannerPlacementByBloxdId.delete(II), this.renderedDivByBloxdId.delete(II), this.keptBloxdIds.delete(II), this.bannerFirstResponseSeen.delete(JI), this.filledPlacements.delete(JI), EI.appBridge.emit("ads.hideB … [truncated]
+           placementId: JI
+         })
```

#### 23. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L1043-L1073` → after: `L282-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L282-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/207.js#L282-L283) · [Before (L1043-L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/207.js#L1043-L1073)

```diff
-   },
-   12062: (DD, JD, FD) => {
-     FD.d(JD, {
-       D: () => yD,
-       G: () => bD,
-       H: () => eD,
-       c: () => rD,
-       e: () => hD,
-       f: () => SD,
-       j: () => ED,
-       l: () => GD,
-       m: () => iD,
-       p: () => KD,
-       s: () => ID,
-       v: () => BD,
-       z: () => LD
- ... (15 more removed lines; see GitHub link above)
+       isBannerKept(II) {
+         return this.keptBloxdIds.has((0, ZI.e)(II))
```

#### 24. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L1075-L1109` → after: `L285-L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L285-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/207.js#L285-L291) · [Before (L1075-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/207.js#L1075-L1109)

```diff
-     }
- 
-     function eD() {
-       if (jD = 0, uD) return;
-       uD = !0, document.hidden && (pD = performance.now()), document.addEventListener("visibilitychange", (() => {
-         document.hidden ? (pD = performance.now(), zD = null) : zD = performance.now()
-       }));
-       const DD = tD();
-       kD.h.subscribe("cameraZoomSet", (JD => {
-         0 === jD && JD > 0 ? DD(`zoom left first person (to ${JD.toFixed(1)})`) : jD > 0 && 0 === JD && DD("zoom back to first person"), jD = JD
-       }));
-       const JD = tD(),
-         FD = {
-           requestEmoteWheelHoldOpen: "held key",
-           requestToggleEmoteWheel: "toggle",
-           requestEmoteWheelPadOpen: "pad",
- ... (19 more removed lines; see GitHub link above)
+       hideKeepingBanner(II) {
+         const JI = (0, ZI.e)(II),
+           iI = this.bannerPlacementByBloxdId.get(JI);
+         return !(void 0 === iI || !this.filledPlacements.has(iI) || !EI.appBridge.supports("ads", 2)) && (this.keptBloxdIds.add(JI), console.log(`AD ${JI}: AdMob hides its banner, keeping the ad, placementId=${iI}`), EI.appBridge.emit("ads.hideBanner", {
+           placementId: iI,
+           keep: !0
+         }), !0)
```

#### 25. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L1111-L1157` → after: `L293-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L293-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/207.js#L293-L312) · [Before (L1111-L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/207.js#L1111-L1157)

```diff
-     }
- 
-     function GD(DD, JD, FD) {
-       (0, xD.n)("frame") && (0, xD.h)("frame", `emote wheel drawn closed (opacity ${FD}) ${DD} after ${Math.round(JD)} ms, at ${(0,UD.d)(performance.now())} ms`)
-     }
- 
-     function BD(DD, JD, FD) {
-       (0, xD.n)("frame") && (0, xD.h)("frame", `join wait prewarm ${DD} ${JD} after ${Math.round(FD)} ms, at ${(0,UD.d)(performance.now())} ms`)
-     }
- 
-     function LD(DD) {
-       (0, xD.n)("frame") && (0, xD.h)("frame", `join wait prewarm off (${DD}), at ${(0,UD.d)(performance.now())} ms`)
-     }
- 
-     function SD() {
-       (0, xD.n)("frame") && (0, xD.h)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,UD.d)(performance.now())} ms`)
- ... (31 more removed lines; see GitHub link above)
+       clearKeptBanner(II) {
+         const JI = (0, ZI.e)(II),
+           iI = this.bannerPlacementByBloxdId.get(JI);
+         this.keptBloxdIds.has(JI) && void 0 !== iI && (console.log(`AD ${JI}: AdMob drops its kept ad, placementId=${iI}`), this.dropBanner(JI, iI))
+       }
+       isPlacementKept(II) {
+         for (const JI of this.keptBloxdIds)
+           if (this.bannerPlacementByBloxdId.get(JI) === II) return !0;
+         return !1
+       }
+       isPlacementUp(II) {
+         for (const JI of this.bannerPlacementByBloxdId.values())
+           if (JI === II) return !0;
+         return !1
+       }
+       dropKeptAdsOf(II, JI) {
+ ... (4 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L1203` → after: `L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/207.js#L316) · [Before (L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/207.js#L1203)

```diff
-   12050: (DD, JD, FD) => {
+   10042: (II, JI, iI) => {
```

#### 27. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L1205` → after: `L318-L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L318-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/207.js#L318-L319) · [Before (L1205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/207.js#L1205)

```diff
-       e: () => tD
+       d: () => mI,
+       h: () => rI
```

#### 28. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L1207-L1215` → after: `L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/207.js#L321) · [Before (L1207-L1215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/207.js#L1207-L1215)

```diff
-     var kD = FD(1564),
-       sD = FD(2484),
-       UD = FD(11342),
-       xD = FD(1837),
-       dD = FD(11348);
-     const uD = 2e3,
-       pD = 300,
-       zD = .25,
-       jD = ["keydown", "keyup", "pointermove", "pointerdown", "pointerup", "pointercancel", "touchstart", "touchmove", "wheel"];
+     let pI = null;
```

#### 29. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L1217-L1257` → after: `L323-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L323-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/207.js#L323-L324) · [Before (L1217-L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/207.js#L1217-L1257)

```diff
-     function tD() {
-       let DD = performance.now();
-       const JD = new Set,
-         FD = new Set,
-         tD = kD => {
-           DD = performance.now(), kD instanceof KeyboardEvent ? "keyup" === kD.type ? ("Meta" === kD.key && JD.clear(), JD.delete(kD.code)) : kD.metaKey || JD.add(kD.code) : "pointerdown" === kD.type ? FD.add(kD.pointerId) : "pointerup" !== kD.type && "pointercancel" !== kD.type  … [truncated]
-         },
-         eD = () => {
-           JD.clear(), FD.clear()
-         };
-       for (const kD of jD) window.addEventListener(kD, tD, {
-         capture: !0,
-         passive: !0
-       });
-       return window.addEventListener("blur", eD), {
-         pollMsUntilIdle: () => {
- ... (25 more removed lines; see GitHub link above)
+     function rI(II) {
+       pI = II
```

#### 30. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L1269-L1278` → after: `L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/207.js#L328) · [Before (L1269-L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/207.js#L1269-L1278)

```diff
-       var JD, FD;
-       if ((0, sD.B)(DD)) return !0;
-       const xD = null !== (JD = null === (FD = UD.siteUsedData[UD.siteUsed]) || void 0 === FD ? void 0 : FD.adConfig.showRewardedAds) && void 0 !== JD && JD;
-       for (const sD in DD) {
-         const JD = DD[sD];
-         if (null !== JD && void 0 !== JD && JD.items)
-           for (const DD in JD.items)
-             if ((0, kD.n)(JD.items[DD], xD)) return !1
-       }
-       return !0
+       return null !== pI && pI(II)
```

#### 31. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L1280-L1281` → after: `L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/207.js#L330) · [Before (L1280-L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/207.js#L1280-L1281)

```diff
-   },
-   12079: () => {}
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/208.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/208.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1)

#### 1. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/208.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/208.js#L4)

```diff
-   38229: (DD, JD, FD) => {
+   10049: (II, JI, iI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/208.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/208.js#L6-L7)

```diff
-       EverythingMenu: () => Cx,
-       preloadAchievementsBody: () => cx
+       AdsenseForGamesSdkAdaptor: () => mI
```

#### 3. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L9-L936` → after: `L8-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L8-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/208.js#L8-L30) · [Before (L9-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/208.js#L9-L936)

```diff
-     var kD = FD(66),
-       sD = FD(84),
-       UD = FD(1385),
-       xD = FD(1153),
-       dD = FD(4150),
-       uD = FD(105),
-       pD = FD(1447),
-       zD = FD(2711),
-       jD = FD(6690),
-       tD = FD(1819),
-       eD = FD(18),
-       yD = FD(1324),
-       hD = FD(1334),
-       rD = FD(1855),
-       GD = FD(414),
-       BD = FD(723),
- ... (912 more removed lines; see GitHub link above)
+     var pI = iI(1827),
+       rI = iI(1553);
+     class mI extends pI.e {
+       constructor() {
+         super(), this.name = "adsense"
+       }
+       static async setup() {
+         return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(II) {
+           window.adsbygoogle.push(II)
+         }, window.adConfig({
+           preloadAdBreaks: "on",
+           sound: "on",
+           onReady: () => {
+             console.log("adsense for games ready")
+           }
+         }), await (0, rI.d)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
+ ... (7 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L2369-L2451` → after: `L33-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L33-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/208.js#L33-L36) · [Before (L2369-L2451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/208.js#L2369-L2451)

```diff
-           ED(null)
-         }), JJ ? 15e3 : 4e3);
-         return () => {
-           clearTimeout(DD)
-         }
-       }), [KD, JJ]), (0, kD.useLayoutEffect)((() => {
-         if (!FD) return PD.current = null, void(lD.current = null);
-         var DD, JD;
-         if (BD) return PD.current = BD, void(null === (DD = HD.current) || void 0 === DD || null === (JD = DD.querySelector(".StoreDetailBackButton, .CosmeticShopDetailBackButton")) || void 0 === JD || JD.focus());
-         const kD = ND.current;
-         if (kD && PD.current) {
-           const DD = lD.current;
-           null !== DD && (kD.scrollTop = DD);
-           const JD = kD.querySelector(`[data-store-item="${PD.current}"]`);
-           if (JD) {
-             const FD = JD.getBoundingClientRect(),
- ... (67 more removed lines; see GitHub link above)
+           console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), iI = !0, II()
+         }), 3e3);
+         window.adBreak({
+           type: "video_start" === JI ? "start" : "next",
```

#### 5. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L2453-L3259` → after: `L38-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L38-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/208.js#L38-L40) · [Before (L2453-L3259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/208.js#L2453-L3259)

```diff
-           cosmetics: zD.recipientCosmetics,
-           gift: !0
-         } : {
-           name: uD && xD.getPlayerName() || null,
-           cosmetics: xD.getPlayerCosmetics(),
-           gift: !1
-         };
- 
-       function ZJ(DD, JD) {
-         (0, CD.reportAnalyticsClick)({
-           id: "store.purchase_done",
-           value: `${JD?"gift":"self"}:${DD}`
-         }), JD && (zD.recordGift(JD.name, DD), VJ(JD))
-       }
- 
-       function VJ(DD) {
- ... (791 more removed lines; see GitHub link above)
+           beforeAd: () => {
+             console.log("beforeAd called"), clearTimeout(pI), window.adStartSoPause(null, {
+               preventMovement: !0
```

#### 6. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L3268-L3274` → after: `L43-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/208.js#L43-L44) · [Before (L3268-L3274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/208.js#L3268-L3274)

```diff
-           onScroll: DD => {
-             const JD = VD.current,
-               {
-                 scrollLeft: FD,
-                 scrollTop: kD
-               } = DD.currentTarget;
-             cD || (null === JD || void 0 === JD ? void 0 : JD.left) === FD && JD.top === kD || ZD()
+           afterAd: () => {
+             console.log("afterAd called"), window.adCompleteSoResume()
```

#### 7. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L3276-L3407` → after: `L46-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/208.js#L46-L47) · [Before (L3276-L3407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/208.js#L3276-L3407)

```diff
-           children: (0, QD.jsxs)("div", {
-             className: "SeasonPassTrackRow",
-             children: [yD.tiers.map((DD => {
-               const JD = DD.tier,
-                 FD = function(DD, JD, FD) {
-                   if (DD <= JD) return "reached";
-                   return FD && DD === JD + 1 ? "earning" : "locked"
-                 }(JD, hD, SD),
-                 kD = "earning" === FD,
-                 UD = JD === yD.tierCount,
-                 dD = (0, QU.d)(JD, hD, yD.tierCount, SD, bD);
-               return (0, QD.jsx)(WU, {
-                 tierRewards: DD,
-                 final: UD,
-                 drawTiles: UD || JD >= ID.from && JD <= ID.to,
-                 nodeState: FD,
- ... (116 more removed lines; see GitHub link above)
+           adBreakDone: JI => {
+             console.log("adBreakDone called", JI), clearTimeout(pI), iI || (console.log("Haven't called onEnd yet, calling it from adBreakDone."), II())
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/209.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/209.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9)

#### 1. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L4-L12` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/209.js#L4-L6) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/209.js#L4-L12)

```diff
-   42121: (DD, JD, FD) => {
-     FD.d(JD, {
-       b: () => rD,
-       c: () => BD,
-       g: () => eD,
-       k: () => SD,
-       o: () => tD,
-       r: () => LD,
-       s: () => GD
+   10057: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       AditudeSdkAdaptor: () => EI
```

#### 2. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L14-L38` → after: `L8-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L8-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/209.js#L8-L41) · [Before (L14-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/209.js#L14-L38)

```diff
-     var kD = FD(38704),
-       sD = FD(4181),
-       UD = FD(4184),
-       xD = FD(11924),
-       dD = FD(1855),
-       uD = FD(41707),
-       pD = FD(66),
-       zD = FD(84),
-       jD = FD(1349);
- 
-     function tD() {
-       var DD;
-       return (0, dD.i)(sD.e, (0, sD.y)()), (0, jD.jsx)(jD.Fragment, {
-         children: null === (DD = (0, sD.y)()) || void 0 === DD ? void 0 : DD.content
-       })
-     }
- ... (9 more removed lines; see GitHub link above)
+     var pI = iI(1827),
+       rI = iI(1553);
+     const mI = {
+       video: "pb-slot-interstitial-video",
+       rewarded: "pb-slot-rewarded-video"
+     };
+     class EI extends pI.e {
+       constructor() {
+         super(), this.name = "aditude"
+       }
+       static async setup() {
+         return window.tude = window.tude || {
+           cmd: []
+         }, await (0, rI.d)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new EI
+       }
+       playVideoAd(II, JI) {
+ ... (18 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L40-L152` → after: `L43-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L43-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/209.js#L43-L48) · [Before (L40-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/209.js#L40-L152)

```diff
-         FD || (null === uD || void 0 === uD || null === (DD = uD.onClose) || void 0 === DD || DD.call(uD), (0, UD.q)())
-       }), [FD, uD]), (0, pD.useEffect)((() => FD ? (0, xD.h)(UD.x, UD.e) : void 0), [FD]), (0, jD.jsx)(kD.d, {
-         showing: FD,
-         globallyUniqueKey: "clientGameMenu",
-         children: null === uD || void 0 === uD ? void 0 : uD.content
-       })
-     }
-     const yD = new Map;
- 
-     function hD(DD) {
-       let JD = yD.get(DD);
-       return JD || (JD = new uD.c, yD.set(DD, JD)), JD
-     }
- 
-     function rD(DD) {
-       let {
- ... (97 more removed lines; see GitHub link above)
+         let rI = !1;
+         const EI = () => {
+             document.getElementById("GenericVideoWrapper").style.display = "none", rI = !0
+           },
+           gI = (II, JI) => {
+             console.error(`AD: Error while playing Aditude video ad: ${II}:`, JI), EI(), iI()
```

#### 4. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L154-L328` → after: `L50-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L50-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/209.js#L50-L78) · [Before (L154-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/209.js#L154-L328)

```diff
-         kD();
-         const sD = new ResizeObserver(kD);
-         return sD.observe(DD), JD && sD.observe(JD), FD && sD.observe(FD), () => {
-           sD.disconnect()
-         }
-       }), [DD, JD]), FD
-     }
-     const eD = `.InGameUi .${pD}`,
-       yD = [eD, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
-       hD = `.InGameUi .${zD}`,
-       rD = `${hD} .${dD.d}`,
-       GD = "cornerPushed",
-       BD = 1e3;
- 
-     function LD(DD, JD, FD) {
-       for (const kD of FD) JD.includes(kD) || DD.observe(kD);
- ... (159 more removed lines; see GitHub link above)
+         if (console.log(`AD: Requesting Aditude ${II} ad`), void 0 === (null === (pI = window.tude) || void 0 === pI ? void 0 : pI.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${II} ad playing`), void gI("Aditude ad lib not loaded", null);
+         document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
+           console.log("AD: Inside Aditude window.tude.cmd.push");
+           try {
+             window.tude.requestInstreamPlayer({
+               code: mI[II],
+               divId: "GenericVideoInner",
+               mode: "adOnly"
+             }).then((iI => {
+               console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), iI.on("playerClose", ((iI, pI) => {
+                 console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${II} ad`), EI(), JI()
+               })).on("adPrefetchError", ((II, JI) => {
+                 console.log("AD: Inside Aditude player.on adPrefetchError"), gI("Prefetch error", JI)
+               })).on("adError", ((II, JI) => {
+                 console.log("AD: Inside Aditude player.on adError"), gI("Generic error", JI)
+               }));
+ ... (13 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/210.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/210.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2)

#### 1. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L4-L284` → after: `L5-L1520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L5-L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/210.js#L5-L1520) · [Before (L4-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/210.js#L4-L284)

```diff
-   42121: (DD, JD, FD) => {
-     FD.d(JD, {
-       b: () => rD,
-       c: () => BD,
-       g: () => eD,
-       k: () => SD,
-       o: () => tD,
-       r: () => LD,
-       s: () => GD
-     });
-     var kD = FD(38704),
-       sD = FD(4181),
-       UD = FD(4184),
-       xD = FD(11924),
-       dD = FD(1855),
-       uD = FD(41707),
- ... (265 more removed lines; see GitHub link above)
+   10083: (II, JI, iI) => {
+     var pI = iI(10089);
+     JI.d = {
+       prefix: pI.prefix,
+       iconName: pI.iconName,
+       icon: [pI.width, pI.height, pI.aliases, pI.unicode, pI.svgPathData]
+     }, JI.e = JI.d, pI.prefix, pI.iconName, pI.width, pI.height, pI.aliases, pI.unicode, pI.svgPathData, pI.aliases
+   },
+   10093: (II, JI) => {
+     var iI = "alarm-clock",
+       pI = [9200],
+       rI = "f34e",
+       mI = "M504.4 132.5c-4.5 10.5-18.4 9.8-24.9 .4-27.8-40-66.1-72.2-111-92.6-10.4-4.7-13.7-18.3-4.1-24.6 15-9.9 33-15.7 52.3-15.7 52.6 0 95.2 42.6 95.2 95.2 0 13.2-2.7 25.8-7.6 37.3zm-471.9 .4c-6.5 9.4-20.5 10.1-24.9-.4-4.9-11.5-7.6-24.1-7.6-37.3 0-52.6 42.6-95.2 95.2-95.2 19.3 … [truncated]
+     JI.d = {
+       prefix: "fas",
+       iconName: iI,
+ ... (1500 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L286` → after: `L1522-L2997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R1522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L1522-L2997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/210.js#L1522-L2997) · [Before (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/210.js#L286)

```diff
-   66286: (DD, JD, FD) => {
+   10815: (II, JI) => {
+     Object.defineProperty(JI, "__esModule", {
+       value: !0
+     });
+     var iI = "icons",
+       pI = ["heart-music-camera-bolt"],
+       rI = "f86d",
+       mI = "M174.9 272c10.7 0 20.7 5.3 26.6 14.2l11.8 17.8 26.7 0c26.5 0 48 21.5 48 48l0 112c0 26.5-21.5 48-48 48L48 512c-26.5 0-48-21.5-48-48L0 352c0-26.5 21.5-48 48-48l26.7 0 11.8-17.8c5.9-8.9 15.9-14.2 26.6-14.2l61.7 0zm278.6-12c5.6-4.9 13.9-5.3 19.9-.9s8.3 12.4 5.3 19.3L440.3 … [truncated]
+     JI.definition = {
+       prefix: "fas",
+       iconName: iI,
+       icon: [512, 512, pI, rI, mI]
+     }, JI.faIcons = JI.definition, JI.prefix = "fas", JI.iconName = iI, JI.width = 512, JI.height = 512, JI.ligatures = pI, JI.unicode = rI, JI.svgPathData = mI, JI.aliases = pI
+   },
+   10853: (II, JI) => {
+     var iI = "image",
+ ... (1460 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L289-L469` → after: `L3000-L3008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R3000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L3000-L3008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/210.js#L3000-L3008) · [Before (L289-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/210.js#L289-L469)

```diff
-       h: () => xD,
-       k: () => dD,
-       o: () => pD,
-       r: () => jD,
-       s: () => tD,
-       w: () => zD
-     });
-     const kD = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
-       sD = [0, 1, 2, 0, 2, 3],
-       UD = [4, 5];
- 
-     function xD(DD, JD, FD, kD, sD) {
-       for (let xD = 0; xD < 6; xD++) UD.includes(xD) === sD && eD(DD, JD, FD, kD, xD)
-     }
- 
-     function dD(DD, JD, FD, kD) {
- ... (165 more removed lines; see GitHub link above)
+       i: () => mI
+     });
+     var pI = {
+         prefix: "fas",
+         iconName: "shirt",
+         icon: [640, 512, [128085, "t-shirt", "tshirt"], "f553", "M320.2 112c44.2 0 80-35.8 80-80l53.5 0c17 0 33.3 6.7 45.3 18.7L617.6 169.4c12.5 12.5 12.5 32.8 0 45.3l-50.7 50.7c-12.5 12.5-32.8 12.5-45.3 0l-41.4-41.4 0 224c0 35.3-28.7 64-64 64l-192 0c-35.3 0-64-28.7-64-64l0-224-4 … [truncated]
+       },
+       rI = pI,
+       mI = pI
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/211.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/211.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56)

#### 1. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L4-L12` → after: `L4-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L4-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/211.js#L4-L28) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/211.js#L4-L12)

```diff
-   42121: (DD, JD, FD) => {
-     FD.d(JD, {
-       b: () => rD,
-       c: () => BD,
-       g: () => eD,
-       k: () => SD,
-       o: () => tD,
-       r: () => LD,
-       s: () => GD
+   11681: (II, JI) => {
+     var iI = "youtube",
+       pI = [61802],
+       rI = "f167",
+       mI = "M549.7 124.1C543.5 100.4 524.9 81.8 501.4 75.5 458.9 64 288.1 64 288.1 64S117.3 64 74.7 75.5C51.2 81.8 32.7 100.4 26.4 124.1 15 167 15 256.4 15 256.4s0 89.4 11.4 132.3c6.3 23.6 24.8 41.5 48.3 47.8 42.6 11.5 213.4 11.5 213.4 11.5s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48. … [truncated]
+     JI.c = {
+       prefix: "fab",
+       iconName: iI,
+       icon: [576, 512, pI, rI, mI]
+     }, JI.d = JI.c
+   },
+   41673: (II, JI) => {
+     var iI = "anchor",
+       pI = [9875],
+       rI = "f13d",
+       mI = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
+ ... (9 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L14-L97` → after: `L30-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L30-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/211.js#L30-L141) · [Before (L14-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/211.js#L14-L97)

```diff
-     var kD = FD(38704),
-       sD = FD(4181),
-       UD = FD(4184),
-       xD = FD(11924),
-       dD = FD(1855),
-       uD = FD(41707),
-       pD = FD(66),
-       zD = FD(84),
-       jD = FD(1349);
- 
-     function tD() {
-       var DD;
-       return (0, dD.i)(sD.e, (0, sD.y)()), (0, jD.jsx)(jD.Fragment, {
-         children: null === (DD = (0, sD.y)()) || void 0 === DD ? void 0 : DD.content
-       })
-     }
- ... (68 more removed lines; see GitHub link above)
+     var iI = "bolt",
+       pI = [9889, "zap"],
+       rI = "f0e7",
+       mI = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
+     JI.definition = {
+       prefix: "fas",
+       iconName: iI,
+       icon: [448, 512, pI, rI, mI]
+     }, JI.faBolt = JI.definition, JI.prefix = "fas", JI.iconName = iI, JI.width = 448, JI.height = 512, JI.ligatures = pI, JI.unicode = rI, JI.svgPathData = mI, JI.aliases = pI
+   },
+   10335: (II, JI) => {
+     var iI = "circle",
+       pI = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
+       rI = "f111",
+       mI = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
+     JI.d = {
+ ... (96 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L99-L117` → after: `L143-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L143-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/211.js#L143-L252) · [Before (L99-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/211.js#L99-L117)

```diff
-     var kD = FD(6745),
-       sD = FD(6733);
- 
-     function UD(DD) {
-       let {
-         children: JD,
-         showing: FD,
-         globallyUniqueKey: UD,
-         alwaysMountChildren: xD = !1,
-         doGameplayStartStopOnShow: dD = !0,
-         keepsMovement: uD = !1
-       } = DD;
-       return (0, sD.b)(!0, FD, UD, uD), (0, kD.b)(dD, FD), FD || xD ? JD : null
-     }
-   },
-   11924: (DD, JD, FD) => {
- ... (3 more removed lines; see GitHub link above)
+     var iI = "plus",
+       pI = [10133, 61543, "add"],
+       rI = "M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z";
+     JI.definition = {
+       prefix: "fas",
+       iconName: iI,
+       icon: [448, 512, pI, "2b", rI]
+     }, JI.faPlus = JI.definition, JI.prefix = "fas", JI.iconName = iI, JI.width = 448, JI.height = 512, JI.ligatures = pI, JI.unicode = "2b", JI.svgPathData = rI, JI.aliases = pI
+   },
+   11270: (II, JI) => {
+     var iI = "snowflake",
+       pI = [10052, 10054],
+       rI = "f2dc",
+       mI = "M288.2 0c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 62.1-15-15c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l49 49 0 70.6-61.2-35.3-17.9-66.9c-3.4-12.8-16.6-20.4-29.4-17S95.3 98 98.7 110.8l5.5 20.5-53.7-31C35.2 91.5 15.6 96.7 6.8 112s-3.6 34.9 11.7 43.7l53.7 31-20.5 5.5c-12.8  … [truncated]
+     JI.b = {
+       prefix: "fas",
+ ... (94 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L119-L290` → after: `L254-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L254-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/211.js#L254-L281) · [Before (L119-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/211.js#L119-L290)

```diff
-     let kD = null;
-     const sD = function(DD) {
-         const JD = {
-           cycle: DD,
-           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
-         };
-         return kD = JD, () => {
-           kD === JD && (kD = null)
-         }
-       },
-       UD = () => {
-         var DD;
-         return null !== (DD = kD) && void 0 !== DD && DD.canCycle() ? kD.cycle : null
-       }
-   },
-   68860: (DD, JD, FD) => {
- ... (156 more removed lines; see GitHub link above)
+     var iI = "wifi",
+       pI = ["wifi-3", "wifi-strong"],
+       rI = "f1eb",
+       mI = "M288 96c-90.9 0-173.2 36-233.7 94.6-12.7 12.3-33 12-45.2-.7s-12-33 .7-45.2C81.7 74.9 179.9 32 288 32S494.3 74.9 566.3 144.7c12.7 12.3 13 32.6 .7 45.2s-32.6 13-45.2 .7C461.2 132 378.9 96 288 96zM240 432a48 48 0 1 1 96 0 48 48 0 1 1 -96 0zM168 326.2c-11.7 13.3-31.9 14.5 … [truncated]
+     JI.definition = {
+       prefix: "fas",
+       iconName: iI,
+       icon: [576, 512, pI, rI, mI]
+     }, JI.faWifi = JI.definition, JI.prefix = "fas", JI.iconName = iI, JI.width = 576, JI.height = 512, JI.ligatures = pI, JI.unicode = rI, JI.svgPathData = mI, JI.aliases = pI
+   },
+   11542: (II, JI) => {
+     var iI = "wrench",
+       pI = [128295],
+       rI = "f0ad",
+       mI = "M509.4 98.6c7.6-7.6 20.3-5.7 24.1 4.3 6.8 17.7 10.5 37 10.5 57.1 0 88.4-71.6 160-160 160-17.5 0-34.4-2.8-50.2-8L146.9 498.9c-28.1 28.1-73.7 28.1-101.8 0s-28.1-73.7 0-101.8L232 210.2c-5.2-15.8-8-32.6-8-50.2 0-88.4 71.6-160 160-160 20.1 0 39.4 3.7 57.1 10.5 10 3.8 11.8  … [truncated]
+     JI.e = {
+ ... (12 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/212.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/212.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02)

#### 1. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/212.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/212.js#L4)

```diff
-   11990: (DD, JD, FD) => {
+   12360: (II, JI, iI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L6` → after: `L6-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/212.js#L6-L11) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/212.js#L6)

```diff
-       e: () => xD
+       c: () => XI,
+       e: () => DI,
+       h: () => LI,
+       k: () => PI,
+       m: () => eI,
+       p: () => kI
```

#### 3. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L8-L10` → after: `L13-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L13-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/212.js#L13-L21) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/212.js#L8-L10)

```diff
-     var kD = FD(11994),
-       sD = FD(723),
-       UD = FD(791);
+     iI(66);
+     var pI = iI(1427),
+       rI = iI.n(pI),
+       mI = iI(813),
+       EI = iI(3371),
+       gI = iI(1566),
+       wI = iI(5093),
+       MI = iI(12363),
+       uI = iI(1453);
```

#### 4. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L13-L20` → after: `L24-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L24-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/212.js#L24-L31) · [Before (L13-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/212.js#L13-L20)

```diff
-       var JD, FD;
-       if ((0, sD.B)(DD)) return !0;
-       const xD = null !== (JD = null === (FD = UD.siteUsedData[UD.siteUsed]) || void 0 === FD ? void 0 : FD.adConfig.showRewardedAds) && void 0 !== JD && JD;
-       for (const sD in DD) {
-         const JD = DD[sD];
-         if (null !== JD && void 0 !== JD && JD.items)
-           for (const DD in JD.items)
-             if ((0, kD.n)(JD.items[DD], xD)) return !1
+       return (0, MI.u)(II, mI.l, MI.d, MI.h, MI.i)
+     }
+ 
+     function kI(II) {
+       const JI = [];
+       for (let pI = 0; pI < mI.l; pI++) {
+         var iI;
+         JI.push(null !== (iI = II[pI]) && void 0 !== iI ? iI : null)
```

#### 5. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L22` → after: `L33-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L33-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/212.js#L33-L130) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/212.js#L22)

```diff
-       return !0
+       return JI
+     }
+ 
+     function eI(II) {
+       return II.findIndex((II => null !== II))
+     }
+ 
+     function PI(II) {
+       let {
+         closed: JI,
+         closedDrawing: iI,
+         closedHighlight: pI,
+         pad: mI = !1
+       } = II;
+       return rI()("EmoteWheelOverlay EmoteWheelOverlayInPlace", {
+         EmoteWheelOverlayPad: mI,
+ ... (82 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L25-L29` → after: `L133-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L133-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/212.js#L133-L329) · [Before (L25-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/212.js#L25-L29)

```diff
-   66120: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       getClientGameLeaderboardKey: () => kD.q,
-       getClientGameMapKey: () => kD.u,
-       shopIsEmpty: () => sD.e
+   12358: (II, JI, iI) => {
+     iI.d(JI, {
+       e: () => AI,
+       g: () => CI,
+       i: () => FI
+     });
+     var pI = iI(66),
+       rI = iI(7064),
+       mI = iI(1481),
+       EI = iI(2002),
+       gI = iI(19),
+       wI = iI(6454),
+       MI = iI(3371),
+       uI = iI(813),
+       xI = iI(2679),
+       kI = iI(2734),
+ ... (181 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L31-L32` → after: `L331-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L331-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/212.js#L331-L334) · [Before (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/212.js#L31-L32)

```diff
-     var kD = FD(4181),
-       sD = FD(11990)
+     var pI = iI(2658);
+     const rI = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
+       mI = II => "string" === typeof II.icon && "" !== II.icon && "string" === typeof II.keycode && rI.test(II.keycode),
+       EI = II => "Space" === II ? "_" : pI.g[II]
```

#### 8. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L34` → after: `L336-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L336-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/212.js#L336-L367) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/212.js#L34)

```diff
-   11994: (DD, JD, FD) => {
+   12370: (II, JI, iI) => {
+     iI.d(JI, {
+       b: () => rI
+     });
+     var pI = iI(12);
+ 
+     function rI() {
+       return !pI.d.get("isTouchScreen") && null !== document.pointerLockElement
+     }
+   },
+   12401: (II, JI, iI) => {
+     iI.d(JI, {
+       b: () => xI,
+       f: () => DI,
+       i: () => PI,
+       k: () => qI,
+ ... (16 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L36` → after: `L369-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L369-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/212.js#L369-L383) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/212.js#L36)

```diff
-       return !DD.hidden && (JD || !DD.isRewardedAd)
+       let {
+         lowPriority: iI = !1
+       } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const pI = II.map((II => {
+         const JI = new Image;
+         return iI && (JI.fetchPriority = "low"), JI.src = II, JI.decode().catch((() => {}))
+       }));
+       return new Promise((II => {
+         const iI = setTimeout((() => {
+           II("timed out")
+         }), JI);
+         Promise.all(pI).then((() => {
+           clearTimeout(iI), II("decoded")
+         }))
+       }))
```

#### 10. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L40` → after: `L387-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L387-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/212.js#L387-L406) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/212.js#L40)

```diff
-       return "object" === typeof DD ? DD.option : DD
+       let JI = 0,
+         iI = 0;
+       const pI = () => {
+         JI++, JI > kI ? II() : iI = requestAnimationFrame(pI)
+       };
+       return iI = requestAnimationFrame(pI), () => {
+         cancelAnimationFrame(iI)
+       }
+     }
+ 
+     function LI(II) {
+       let JI = () => {};
+       const iI = () => {
+         JI = (0, MI.b)((JI => {
+           JI.timeRemaining() < eI ? iI() : II()
+         }))
+ ... (4 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L44-L48` → after: `L410-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L410-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/212.js#L410-L420) · [Before (L44-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/212.js#L44-L48)

```diff
-       var FD;
-       if ("dropdown" === (null === (FD = DD.userInput) || void 0 === FD ? void 0 : FD.type) && "object" === typeof DD.userInput.dropdownOptions[0]) {
-         for (const FD of DD.userInput.dropdownOptions)
-           if (sD(FD) === JD) return "object" === typeof FD ? FD.cost : DD.cost;
-         console.error("Didn't find matching option for dropdown item. Item:", DD, "input:", JD)
+       let iI = () => {},
+         pI = null;
+       const rI = () => {
+         iI = II((() => {
+           const II = (0, uI.f)();
+           null !== II ? (pI = II, JI(II)) : iI = (0, uI.s)(rI)
+         }))
+       };
+       return rI(), () => {
+         var II;
+         iI(), null === (II = pI) || void 0 === II || II()
```

#### 12. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L53-L56` → after: `L424-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L424-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/212.js#L424-L511) · [Before (L53-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/212.js#L53-L56)

```diff
-     function xD(DD, JD, FD) {
-       var kD;
-       const sD = null !== (kD = FD.excludedPlayers) && void 0 !== kD ? kD : [JD];
-       return DD.filter((DD => !sD.includes(DD)))
+     function HI(II, JI) {
+       return XI((JI => function(II, JI) {
+         let iI, pI = !1,
+           rI = () => {};
+         const mI = () => {
+           if (pI) return;
+           const EI = II.pollMsUntilIdle();
+           EI > 0 ? iI = setTimeout(mI, EI) : rI = (0, MI.b)((iI => {
+             pI || (iI.timeRemaining() < eI || II.pollMsUntilIdle() > 0 ? mI() : JI())
+           }))
+         };
+         return mI(), () => {
+           pI = !0, clearTimeout(iI), rI()
+         }
+       }(II, JI)), JI)
+     }
+ ... (72 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L62-L64` → after: `L1073-L1349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R1073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L1073-L1349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/212.js#L1073-L1349) · [Before (L62-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/212.js#L62-L64)

```diff
-       n: () => kD
-     })
-   }
+       n: () => mI,
+       o: () => pI,
+       r: () => MI
+     });
+     const pI = "controllerQuickChatWheelOpen",
+       rI = "controllerQuickChatWheelAim",
+       mI = "controllerQuickChatWheelCommit",
+       EI = "controllerQuickChatWheelClose";
+     let gI = !1;
+     const wI = () => gI,
+       MI = II => {
+         gI = II
+       }
+   },
+   12410: (II, JI, iI) => {
+     iI.d(JI, {
+ ... (261 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/213.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/213.js` (55 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723)

#### 1. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L4-L18` → after: `L4-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L4-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/213.js#L4-L34) · [Before (L4-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/213.js#L4-L18)

```diff
-   45774: (DD, JD, FD) => {
-     var kD = {
-       "./cape_cow_cream.png": 31336,
-       "./cape_cow_normal.png": 31343,
-       "./cape_creator_level1.png": 31348,
-       "./cape_creator_level2.png": 31352,
-       "./cape_creator_level3.png": 31361,
-       "./cape_gift.png": 31369,
-       "./cape_none.png": 31376,
-       "./cape_pig.png": 31382,
-       "./cape_sheep.png": 31387,
-       "./cape_super.png": 31393,
-       "./cape_super_inverted.png": 31397,
-       "./cape_youtuber.png": 31402
-     };
+   38584: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       EverythingMenu: () => FE,
+       preloadAchievementsBody: () => CE
+     });
+     var pI = iI(66),
+       rI = iI(88),
+       mI = iI(1481),
+       EI = iI(1220),
+       gI = iI(4376),
+       wI = iI(114),
+       MI = iI(1566),
+       uI = iI(2679),
+       xI = iI(6986),
+       kI = iI(1939),
+       eI = iI(12),
+ ... (15 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L21-L22` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/213.js#L37) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/213.js#L21-L22)

```diff
-       var JD = UD(DD);
-       return FD(JD)
+       return Object.keys(II).some((II => II.startsWith("__reactFiber$")))
```

#### 3. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L26-L30` → after: `L42-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L42-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/213.js#L42-L43) · [Before (L26-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/213.js#L26-L30)

```diff
-       if (!FD.o(kD, DD)) {
-         var JD = new Error("Cannot find module '" + DD + "'");
-         throw JD.code = "MODULE_NOT_FOUND", JD
-       }
-       return kD[DD]
+       var JI;
+       return (null !== (JI = II.textContent) && void 0 !== JI ? JI : "").replace(/\s+/g, " ").trim()
```

#### 4. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L32-L61` → after: `L45-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L45-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/213.js#L45-L55) · [Before (L32-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/213.js#L32-L61)

```diff
-     sD.keys = function() {
-       return Object.keys(kD)
-     }, sD.resolve = UD, DD.exports = sD, sD.id = 45774
-   },
-   45764: (DD, JD, FD) => {
-     function kD(DD) {
-       return void 0 === DD ? void 0 : [DD[0], DD[1], DD[2]]
-     }
- 
-     function sD(DD) {
-       const JD = DD.particles;
-       return {
-         opts: {
-           texture: JD.texture,
-           capacity: JD.capacity,
-           minLifeTime: JD.minLifeTime,
- ... (14 more removed lines; see GitHub link above)
+ 
+     function WI(II) {
+       for (const JI of function(II) {
+           const JI = new Set;
+           for (const iI of II.querySelectorAll(".SegmentedToggleOption, [data-pad-tab]")) JI.add(iI);
+           for (const iI of [II, ...II.querySelectorAll(VI)])
+             for (const II of iI.children) JI.add(II);
+           return [...JI]
+         }(II))
+         if (!AI(JI) || !JI.matches(VI) && FI.test(bI(JI))) return JI;
+       return null
```

#### 5. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L63-L198` → after: `L57-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L57-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/213.js#L57-L67) · [Before (L63-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/213.js#L63-L198)

```diff
-     FD.d(JD, {
-       b: () => sD
-     })
-   },
-   45762: (DD, JD, FD) => {
-     FD.d(JD, {
-       e: () => uD,
-       f: () => zD,
-       j: () => pD,
-       n: () => tD
-     });
-     var kD = FD(132),
-       sD = FD(2428),
-       UD = FD(4716);
-     const xD = {
-         hat: {
- ... (120 more removed lines; see GitHub link above)
+ 
+     function GI(II) {
+       return II.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
+     }
+     const jI = new Set(["STYLE", "SCRIPT", "TITLE"]);
+ 
+     function oI(II) {
+       const JI = document.createTreeWalker(II, NodeFilter.SHOW_TEXT, {
+         acceptNode: II => {
+           var JI, iI;
+           return jI.has(null !== (JI = null === (iI = II.parentElement) || void 0 === iI ? void 0 : iI.tagName.toUpperCase()) && void 0 !== JI ? JI : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
```

#### 6. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L200-L214` → after: `L69-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/213.js#L69-L70) · [Before (L200-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/213.js#L200-L214)

```diff
-       },
-       dD = ["hat", "head"];
-     class uD {
-       constructor() {
-         let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
-         this.random = DD, this.pose = {
-           pos: [0, 0, 0],
-           yaw: 0,
-           mode: "flying",
-           seated: !1,
-           moving: !1,
-           clip: void 0
-         }, this.Tr = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
-       }
-       step(DD) {
+       });
+       for (let mI = JI.nextNode(); null !== mI; mI = JI.nextNode()) {
```

#### 7. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L216-L227` → after: `L72-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L72-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/213.js#L72-L75) · [Before (L216-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/213.js#L216-L227)

```diff
-         const {
-           feet: FD,
-           heading: kD,
-           tuning: sD
-         } = DD, UD = Math.min(Math.max(DD.dt, 0), .1), {
-           pose: xD,
-           Tr: dD,
-           target: uD
-         } = this;
-         if (this.started && UD > 0) {
-           const DD = Math.hypot(FD[0] - this.lastFeet[0], FD[1] - this.lastFeet[1], FD[2] - this.lastFeet[2]);
-           this.speed += (DD / UD - this.speed) * Math.min(UD / .15, 1)
+         const II = (null !== (iI = mI.textContent) && void 0 !== iI ? iI : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
+         if ("" !== II) {
+           var pI, rI;
+           return (null !== (pI = null === (rI = II.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === rI ? void 0 : rI[0]) && void 0 !== pI ? pI : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
```

#### 8. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L276` → after: `L82-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L82-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/213.js#L82-L83) · [Before (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/213.js#L276)

```diff
-       return DD.bobAmplitude * Math.sin(2 * Math.PI * DD.bobHz * JD)
+       const iI = GI(JI).slice(0, 40) || "blank";
+       return `${(GI(II.toLowerCase())||"none").slice(0,Math.max(23,nI.mb-1-iI.length))}:${iI}`.slice(0, nI.mb)
```

#### 9. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L279-L285` → after: `L97-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L97-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/213.js#L97-L117) · [Before (L279-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/213.js#L279-L285)

```diff
-     function zD(DD, JD) {
-       let FD = UD.f;
-       for (const UD of dD) {
-         const dD = DD[UD];
-         if (void 0 === dD) continue;
-         const uD = (0, kD.b)(xD[UD], dD);
-         void 0 !== uD && uD > FD && !jD((0, kD.b)(sD.h[UD], dD), JD) && (FD = uD)
+     function lI(II) {
+       let {
+         setApplySettingsCallback: JI
+       } = II;
+       const {
+         clientEscMenuOptions: iI
+       } = (0, eI.o)(["clientEscMenuOptions"]), [rI, mI] = (0, pI.useState)(!1), [EI, gI] = (0, pI.useState)(!1), [wI, MI] = (0, pI.useState)(6400), [uI, xI] = (0, pI.useState)(3600), [kI, PI] = (0, pI.useState)(!1), [DI, LI] = (0, pI.useState)(!1);
+ 
+       function XI(II) {
+         const JI = "screenshot" === II ? gI : mI;
+         JI(!0);
+         const iI = kI ? "normals" : DI ? "depth" : null;
+         RI.devTools.downloadScene(II, {
+           width: wI,
+           height: uI,
+           colouring: iI
+ ... (5 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L287` → after: `L119-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L119-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/213.js#L119-L400) · [Before (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/213.js#L287)

```diff
-       return (FD - UD.f) / 64
+       return (0, UI.jsxs)("div", {
+         className: "DeveloperToolsCategory",
+         children: [(0, UI.jsxs)("div", {
+           className: "SettingBox",
+           children: [(0, UI.jsx)("div", {
+             className: "SettingLabel",
+             children: "Console logs"
+           }), (0, UI.jsx)(TI.g, {
+             onClick: QI.d,
+             children: "Open Console"
+           })]
+         }), (0, UI.jsx)(YI.e, {
+           label: "Disable Ambient Occlusion",
+           checked: iI.disableAmbientOcclusion,
+           onClick: II => {
+             eI.d.setClientEscMenuOptions({
+ ... (266 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L291-L296` → after: `L404-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L404-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/213.js#L404-L416) · [Before (L291-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/213.js#L291-L296)

```diff
-       var FD;
-       const kD = null !== (FD = null === DD || void 0 === DD ? void 0 : DD.attachments) && void 0 !== FD ? FD : [];
-       return kD.length > 0 && kD.every((DD => {
-         var FD, kD;
-         return null !== (FD = null === (kD = DD.hideOnArmourPartsEquip) || void 0 === kD ? void 0 : kD.some(JD)) && void 0 !== FD && FD
-       }))
+       return (0, qI.isDiscordClient)() ? "auth:discordActivityDeleteAccountLossWarning" : II ? "auth:deleteAccountLossWarning" : JI ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"
+     }
+     async function lJ(II) {
+       try {
+         const {
+           accountCreatedAt: JI
+         } = await (0, SJ.i)(wJ.e.getPlayerProfile(II, {
+           lowerCaseName: II.getPlayerName().toLowerCase()
+         }), 5e3, "The player's profile got no answer in 5 s");
+         return null !== JI && Date.now() - JI >= 7 * MJ.i
+       } catch (JI) {
+         return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", JI), !0
+       }
```

#### 12. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L299-L301` → after: `L423-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L423-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/213.js#L423-L472) · [Before (L299-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/213.js#L299-L301)

```diff
-     function tD(DD, JD, FD, kD, sD) {
-       const [UD, xD, dD] = FD;
-       DD[0] = JD[0] + UD * sD + dD * kD, DD[1] = JD[1] + xD, DD[2] = JD[2] - UD * kD + dD * sD
+     function Ii() {
+       const {
+         t: II
+       } = (0, MI.D)(), {
+         data: JI,
+         failed: iI
+       } = (0, VJ.h)(vJ.c, !0), pI = null === JI ? null : (0, vJ.f)(JI);
+       return (0, UI.jsxs)("div", {
+         className: "SettingBox BlockedAndIgnoredPlayers",
+         children: [(0, UI.jsx)("div", {
+           className: "AccountSettingsLabel",
+           children: II("settingsMenu:blockedAndIgnoredPlayers")
+         }), null === pI && !iI && (0, UI.jsx)(aI.d, {}), null === pI && iI && (0, UI.jsxs)("div", {
+           className: "BlockedAndIgnoredPlayersError",
+           children: [II("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, UI.jsx)(TI.g, {
+             className: "SmallTextLight",
+ ... (34 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L303-L311` → after: `L474-L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L474-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/213.js#L474-L734) · [Before (L303-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/213.js#L303-L311)

```diff
-   },
-   44204: (DD, JD, FD) => {
-     FD.d(JD, {
-       e: () => sD,
-       i: () => xD
-     });
-     var kD = FD(7582);
-     const sD = "particle-",
-       UD = new Set(kD.b);
+     const Ji = (0, pI.memo)((function(II) {
+       var JI;
+       let {
+         inGame: iI
+       } = II;
+       const {
+         t: rI,
+         selectedLanguage: EI
+       } = (0, MI.D)(), {
+         hideSocialLocationFrom: gI
+       } = (0, eI.o)(["hideSocialLocationFrom"]), uI = (0, ZJ.usePurchasesAllowed)(), xI = (0, jJ.g)();
+       (0, XJ.j)();
+       const kI = (0, vI.b)(),
+         {
+           userContext: DI,
+           isUserContextUpdating: LI
+ ... (245 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L314` → after: `L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/213.js#L737) · [Before (L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/213.js#L314)

```diff
-       return UD.has(DD)
+       return `${Math.round(100*II)}%`
```

#### 15. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L316-L329` → after: `L739-L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L739-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/213.js#L739-L805) · [Before (L316-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/213.js#L316-L329)

```diff
-   },
-   12082: (DD, JD, FD) => {
-     FD.d(JD, {
-       e: () => xD,
-       i: () => uD,
-       l: () => dD
-     });
-     FD(22);
-     var kD = FD(2705),
-       sD = FD(1825),
-       UD = FD(1812);
-     const xD = DD => {
-         var JD, FD;
-         return (0, UD.j)() && null !== (JD = null === (FD = (0, sD.g)()) || void 0 === FD ? void 0 : FD.getGlyphForNoaAction(DD)) && void 0 !== JD ? JD : null
+     const Ei = (0, pI.memo)((function() {
+       const {
+         t: II
+       } = (0, MI.D)(), {
+         soundVolume: JI,
+         musicVolume: iI,
+         clientEscMenuOptions: pI
+       } = (0, eI.o)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
+       return (0, UI.jsxs)("div", {
+         className: "SettingsMenuRightInner",
+         children: [(0, UI.jsxs)("div", {
+           className: "SettingBoxGroup",
+           children: [(0, UI.jsx)(YI.j, {
+             name: II("settingsMenu:musicVolume"),
+             min: 0,
+             max: 1,
+ ... (51 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L331-L360` → after: `L807-L816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L807-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/213.js#L807-L816) · [Before (L331-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/213.js#L331-L360)

```diff
-       dD = "controllerGlyph:",
-       uD = DD => DD.startsWith(dD);
-     UD.d, kD.e, kD.d
-   },
-   45759: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       openCharacterPreview: () => TJ
-     });
-     var kD = FD(44858),
-       sD = FD(3278),
-       UD = FD(702),
-       xD = FD(41788),
-       dD = FD(2432),
-       uD = FD(41799),
-       pD = FD(43101),
-       zD = FD(43382),
- ... (14 more removed lines; see GitHub link above)
+       ei = {
+         remindersOn: {
+           label: "dailyDrop:settingReminders",
+           reportAs: "reminders"
+         },
+         hidden: {
+           label: "dailyDrop:settingHide",
+           reportAs: "hidden"
+         }
+       };
```

#### 17. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L362-L391` → after: `L818-L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L818-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/213.js#L818-L850) · [Before (L362-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/213.js#L362-L391)

```diff
-     function fD() {
-       return Promise.all([FD.e(335), FD.e(403), FD.e(0)]).then((() => FD(66175)))
-     }
-     var nD = FD(44955),
-       qD = FD(45762),
-       ID = FD(45764),
-       cD = FD(45240);
-     var CD = FD(5913),
-       ZD = FD(45123);
-     const VD = [0, 1, 0];
-     class bD {
-       constructor(DD) {
-         this.node = DD, this.nodesByName = new Map, this.rests = new Map, this.clips = new Map;
-         for (const JD of DD.getChildTransformNodes()) this.nodesByName.set(JD.name, JD), this.rests.set(JD.name, (0, ZD.f)(JD))
-       }
-       play(DD, JD) {
- ... (14 more removed lines; see GitHub link above)
+     function Pi(II) {
+       let {
+         setting: JI,
+         value: iI
+       } = II;
+       const {
+         t: rI
+       } = (0, MI.D)(), mI = (0, aJ.b)(), [EI, gI] = (0, pI.useState)(null), [wI, uI] = (0, pI.useState)(!1), [xI, kI] = (0, pI.useState)(null);
+       return (0, pI.useEffect)((() => {
+         "remindersOn" === JI && (0, xi.h)().then((II => {
+           mI.current && kI((() => II))
+         }), (II => {
+           console.error("Couldn't tell whether this device can take push notifications:", II)
+         }))
+       }), [JI, mI]), (0, UI.jsx)(YI.e, {
+         className: nJ()({
+ ... (17 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L393-L394` → after: `L852-L1225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L852-L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/213.js#L852-L1225) · [Before (L393-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/213.js#L393-L394)

```diff
-         return JD
-       }
+       })
+     }
+     const Di = (0, pI.memo)((function() {
+       const {
+         t: II
+       } = (0, MI.D)(), {
+         clientEscMenuOptions: JI
+       } = (0, eI.o)(["clientEscMenuOptions"]), {
+         userContext: iI
+       } = (0, mI.b)(), pI = iI.dailyDrop;
+       return (0, UI.jsxs)("div", {
+         className: "SettingsMenuRightInner",
+         children: [wI.featureFlags.useSocialFeatures && (0, UI.jsx)(YI.i, {
+           label: II("notificationSettings:friendRequests"),
+           options: gi.d.map((JI => ({
+             value: JI,
+ ... (358 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L398-L399` → after: `L1229-L1445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R1229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L1229-L1445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/213.js#L1229-L1445) · [Before (L398-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/213.js#L398-L399)

```diff
-       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-       return new tD.g(DD[0] * JD, DD[1] * JD, DD[2] * JD)
+       let {
+         onSent: JI
+       } = II;
+       const {
+         t: iI
+       } = (0, MI.D)(), {
+         gameState: rI
+       } = (0, eI.o)(["gameState"]), mI = (0, Ui.m)(), [EI] = (0, pI.useState)(Bi.i), {
+         opened: gI
+       } = EI, [wI, uI] = (0, pI.useState)(gI.kind), [xI, kI] = (0, pI.useState)(gI.categories), [PI, DI] = (0, pI.useState)(gI.severities), [LI, XI] = (0, pI.useState)(gI.text), [HI, qI] = (0, pI.useState)(gI.game), [hI, ZI] = (0, pI.useState)([]), [KI, yI] = (0, pI.useState)(!1) … [truncated]
+       VI.current = {
+         kind: wI,
+         categories: xI,
+         severities: PI,
+         text: LI,
+         game: HI
+ ... (201 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L401-L403` → after: `L1447-L1566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R1447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L1447-L1566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/213.js#L1447-L1566) · [Before (L401-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/213.js#L401-L403)

```diff
-     class iD {
-       constructor(DD, JD) {
-         this.OF = DD, this.scale = JD, this.petNodes = new Map, this.particleTextures = new Map, this.petName = "pet_none", this.shownPet = null, this.petIsolated = !1, this.auraSeq = 0, this.aura = null, this.auraName = "aura_none", this.auraTuning = null, this.auraDrawn = Promi … [truncated]
+ 
+     function Ep() {
+       return Promise.all([iI.e(110), iI.e(187), iI.e(186), iI.e(140), iI.e(195)]).then((() => iI(45142))).then((II => ({
+         default: II.ShaderPackCategory
+       })), (II => (console.error("Failed to load the shader pack settings", II), {
+         default: gp
+       })))
+     }
+ 
+     function gp() {
+       const {
+         t: II
+       } = (0, MI.D)();
+       return (0, UI.jsx)("div", {
+         className: "SettingsMenuRightInner",
+         children: II("shaderPack:tabLoadFailed")
+ ... (104 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L405` → after: `L1568-L1807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R1568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L1568-L1807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/213.js#L1568-L1807) · [Before (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/213.js#L405)

```diff
-       async setPet(DD) {
+     }));
+ 
+     function Pp(II) {
+       return II ? "general" : "account"
+     }
+     const Dp = new Map,
+       Lp = [2, 2],
+       Xp = (0, pI.memo)((function(II) {
+         let {
+           show: JI
+         } = II;
+         const {
+           gameState: iI,
+           openSettingsCategory: rI
+         } = (0, eI.o)(["gameState", "openSettingsCategory"]), {
+           userContext: nI
+ ... (224 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L407-L414` → after: `L1809-L1812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R1809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L1809-L1812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/213.js#L1809-L1812) · [Before (L407-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/213.js#L407-L414)

```diff
-         this.petName = DD, null === (JD = this.shownPet) || void 0 === JD || JD.node.pI(!1), this.shownPet = null;
-         const FD = (0, nD.i)(DD);
-         if (!FD) return;
-         let kD;
-         try {
-           kD = await this.petNode(FD.model)
-         } catch {
-           return
+         return {
+           name: II === BI.NULL_USER_CONTEXT ? "" : II.getPlayerName(),
+           ranks: II.getPlayerRanks(),
+           nameColour: null !== (JI = II.getPlayerCosmetics().nameColour) && void 0 !== JI ? JI : Sp.e
```

#### 23. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L416-L465` → after: `L1814-L1815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R1814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L1814-L1815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/213.js#L1814-L1815) · [Before (L416-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/213.js#L416-L465)

```diff
-         this.petName === DD && (kD.node.pI(!0), this.shownPet = kD)
-       }
-       setAura(DD) {
-         const JD = (0, nD.f)(DD);
-         return DD === this.auraName && JD === this.auraTuning || (this.auraName = DD, this.auraTuning = JD, this.auraDrawn = this.showAura(DD, JD)), this.auraDrawn
-       }
-       async showAura(DD, JD) {
-         var FD, kD, sD;
-         const UD = ++this.auraSeq;
-         if (null === (FD = this.aura) || void 0 === FD || FD.dispose(!1), this.aura = null, !JD) return;
-         const xD = await async function() {
-           return (await fD()).createSceneParticleSystem
-         }().catch((JD => (console.error(`Couldn't load the preview's particles for ${DD}:`, JD), null)));
-         if (!xD || UD !== this.auraSeq) return;
-         const {
-           scale: dD
- ... (34 more removed lines; see GitHub link above)
+       }), [II]), MI = II.getPlayerCosmetics(), uI = JSON.stringify(MI);
+       (0, pI.useEffect)((() => {
```

#### 24. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L467-L512` → after: `L1817-L2082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R1817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L1817-L2082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/213.js#L1817-L2082) · [Before (L467-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/213.js#L467-L512)

```diff
-         if (!this.shownPet) return;
-         const FD = (0, nD.i)(this.petName),
-           {
-             scale: kD
-           } = this;
-         if (this.petIsolated) return void this.writeIsolatedPose(this.shownPet, FD);
-         const [sD, UD, xD] = FD.followOffset, {
-           node: dD
-         } = this.shownPet;
-         dD.position.set(sD * kD, (UD + (0, qD.j)(FD, DD) - 1) * kD, xD * kD), dD.rotation.y = FD.yawOffset, dD.ij.JQ(FD.scale * kD), null !== (JD = FD.clips) && void 0 !== JD && JD.fly && this.shownPet.play(FD.clips.fly, DD)
-       }
-       isolatePet() {
-         this.petIsolated = !0
-       }
-       writeIsolatedPose(DD, JD) {
-         var FD, kD, sD;
- ... (30 more removed lines; see GitHub link above)
+         null !== (II = JI.current) && void 0 !== II && II.isReady() && JI.current.setAllCosmetics(MI)
+       }), [uI]);
+       const xI = (0, UI.jsx)("div", {
+         className: "PauseMenuCharacterFallback",
+         children: (0, UI.jsx)(ap.b, {
+           cosmetics: MI
+         })
+       });
+       return iI || EI ? (0, UI.jsx)("div", {
+         className: "PauseMenuCharacter",
+         children: xI
+       }) : (0, UI.jsx)("div", {
+         className: "PauseMenuCharacter",
+         children: (0, UI.jsx)(Tp.d, {
+           ref: JI,
+           owner: "pauseMenu",
+ ... (250 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L519-L530` → after: `L2086-L2112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R2086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L2086-L2112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/213.js#L2086-L2112) · [Before (L519-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/213.js#L519-L530)

```diff
-       const JD = [],
-         FD = [],
-         kD = [],
-         sD = [],
-         UD = void 0 !== DD.width ? DD.width : void 0 !== DD.size ? DD.size : 1,
-         xD = void 0 !== DD.height ? DD.height : void 0 !== DD.size ? DD.size : 1,
-         dD = 0 === DD.sideOrientation ? 0 : DD.sideOrientation || KD.c.DEFAULTSIDE,
-         uD = UD / 2,
-         pD = xD / 2;
-       FD.push(-uD, -pD, 0), kD.push(0, 0, -1), sD.push(0, ED.c ? 1 : 0), FD.push(uD, -pD, 0), kD.push(0, 0, -1), sD.push(1, ED.c ? 1 : 0), FD.push(uD, pD, 0), kD.push(0, 0, -1), sD.push(1, ED.c ? 0 : 1), FD.push(-uD, pD, 0), kD.push(0, 0, -1), sD.push(0, ED.c ? 0 : 1), JD.push(0) … [truncated]
-       const zD = new KD.c;
-       return zD.indices = JD, zD.positions = FD, zD.normals = kD, zD.uvs = sD, zD
+       let {
+         icon: JI,
+         name: iI,
+         padKey: pI,
+         className: rI,
+         analyticsClick: mI,
+         onClick: EI,
+         children: gI
+       } = II;
+       return (0, UI.jsxs)(TI.V, {
+         className: nJ()("PauseMenuIconButton", rI),
+         title: iI,
+         analyticsClick: mI,
+         showPress: !0,
+         touchPressOn: "pointerup",
+         padKey: pI,
+ ... (11 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L534-L538` → after: `L2116-L2137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R2116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L2116-L2137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/213.js#L2116-L2137) · [Before (L534-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/213.js#L534-L538)

```diff
-       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-         FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const kD = new mD.b(DD, FD);
-       JD.sideOrientation = mD.b._GetDefaultSideOrientation(JD.sideOrientation), kD._originalBuilderSideOrientation = JD.sideOrientation;
-       return YD(JD).applyToMesh(kD, JD.updatable), JD.sourcePlane && (kD.translate(JD.sourcePlane.normal, -JD.sourcePlane.d), kD.setDirection(JD.sourcePlane.normal.scale(-1))), kD
+       let {
+         page: JI,
+         labelled: iI = !1,
+         ...pI
+       } = II;
+       return iI ? (0, UI.jsxs)(Lr, {
+         page: JI,
+         icon: pI.icon,
+         className: pI.className,
+         title: pI.name,
+         analyticsClick: pI.analyticsClick,
+         children: [pI.name && (0, UI.jsx)("span", {
+           className: "PauseMenuIconName",
+           children: pI.name
+         }), pI.children]
+       }) : (0, UI.jsx)(Xr, {
+ ... (6 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L541-L577` → after: `L2306-L2361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R2306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L2306-L2361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/213.js#L2306-L2361) · [Before (L541-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/213.js#L541-L577)

```diff
-     ND || (ND = !0, KD.c.CreatePlane = YD, mD.b.CreatePlane = (DD, JD, FD, kD, sD) => MD(DD, {
-       size: JD,
-       width: JD,
-       height: JD,
-       sideOrientation: sD,
-       updatable: kD
-     }, FD));
-     var aD = FD(45748),
-       RD = FD(45737),
-       HD = FD(41240),
-       oD = FD(41260),
-       gD = FD(41337);
-     FD(1447), FD(1495), FD(2852), FD(1801), FD(439);
-     new WeakMap;
-     FD(45349), FD(45750);
-     FD(44925), FD(1508), FD(2719), FD(5916), FD(2686), FD(12082);
- ... (21 more removed lines; see GitHub link above)
+     (0, qJ.s)(cr.prefetchBillingOfferings);
+     const zr = (0, pI.memo)((function(II) {
+       var JI;
+       let {
+         show: iI
+       } = II;
+       const {
+         t: rI
+       } = (0, MI.D)(), {
+         userContext: EI
+       } = (0, mI.b)(), gI = (0, ZJ.usePurchasesAllowed)(), wI = EI !== BI.NULL_USER_CONTEXT, uI = (0, br.l)(EI, iI), [xI, kI] = (0, hr.e)(), {
+         page: DI,
+         urlMode: LI,
+         goTo: XI
+       } = (0, Wr.f)(), HI = function(II) {
+         return "superRank" === II.kind ? "superRank" : "pack" === II.kind ? II.pack : null
+ ... (40 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L580-L599` → after: `L2456-L2463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R2456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L2456-L2463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/213.js#L2456-L2463) · [Before (L580-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/213.js#L580-L599)

```diff
-       update(DD, JD) {
-         if (0 === this.heightPx) return;
-         const FD = -this.scale,
-           kD = 2.2 + JD,
-           sD = kD * this.scale + FD,
-           UD = DD.position,
-           xD = Math.hypot(UD.x, UD.y - sD, UD.z) / this.scale,
-           dD = 2 * xD * Math.tan(DD.fov / 2) * DD.vG().getAspectRatio(DD),
-           uD = Math.min(function(DD) {
-             let JD = 0;
-             return DD > 5 && (JD = .12 * Math.min(DD - 5, 15), DD > 20 && (JD += .01 * (DD - 20))), 1.4 + JD
-           }(xD), .9 * dD / (vD * this.widthPx)),
-           pD = uD * vD * this.heightPx;
-         this.plane.position.set(0, FD + (kD + .5 * pD - .05) * this.scale, 0);
-         const zD = uD * vD * this.scale;
-         this.plane.ij.set(zD * this.widthPx, zD * this.heightPx, 1)
- ... (4 more removed lines; see GitHub link above)
+ 
+       function NJ(II) {
+         (0, br.h)({
+           name: II.name,
+           cosmetics: II.cosmetics
+         }), XI(Ur), WI((JI => {
+           var iI;
+           return {
```

#### 29. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L601-L626` → after: `L2465-L2467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R2465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L2465-L2467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/213.js#L2465-L2467) · [Before (L601-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/213.js#L601-L626)

```diff
-             ranks: DD.ranks,
-             colour: DD.nameColour,
-             mesh: !0
-           }, JD, gD.s);
-         if (null === FD) return this.heightPx = 0, void this.plane.pI(!1);
-         this.texture.scaleTo(Math.ceil(2 * FD.width), Math.ceil(2 * FD.height)), JD.scale(2, 2), FD.draw(JD), this.texture.update(), this.widthPx = FD.width, this.heightPx = FD.height, this.plane.pI(!0)
-       }
-     }
-     var lD = FD(132),
-       OD = FD(4716);
-     const QD = 2.2 - .05;
-     class XD {
-       constructor(DD, JD, FD) {
-         this.camera = DD, this.scale = JD, this.pitch = FD, this.worn = new Map, this.fits = !1, this.nametagRise = 0, this.applied = 0
-       }
-       get rise() {
- ... (10 more removed lines; see GitHub link above)
+             seq: (null !== (iI = null === JI || void 0 === JI ? void 0 : JI.seq) && void 0 !== iI ? iI : 0) + 1
+           }
+         }))
```

#### 30. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L628-L634` → after: `L2469-L2486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R2469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L2469-L2486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/213.js#L2469-L2486) · [Before (L628-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/213.js#L628-L634)

```diff
-       raise() {
-         let DD = 0;
-         for (const [FD, kD] of this.worn) {
-           var JD;
-           DD = Math.max(DD, null !== (JD = (0, lD.b)(OD.c[FD], kD)) && void 0 !== JD ? JD : 0)
-         }
-         this.nametagRise = this.fits ? Math.max(0, DD / 64 + .1 - QD) : 0, this.raiseTo(this.nametagRise * this.scale)
+       async function AJ(II) {
+         var JI, iI;
+         if (QI.current) return;
+         VI(null), jI(null);
+         const pI = "gift" === mJ ? {
+           name: (0, Vr.j)(uI.recipient),
+           cosmetics: uI.recipientCosmetics
+         } : null;
+         if (pI && !pI.name) return void zI();
+         const rI = "superRank" === II ? (0, xJ.s)(Date.now()).id : (0, Kr.e)(II),
+           mI = (0, qJ.f)();
+         QI.current = !0;
+         const EI = await (0, Nr.g)(rI, null !== (JI = null === pI || void 0 === pI ? void 0 : pI.name) && void 0 !== JI ? JI : null, iJ.h, mI);
+         if (QI.current = !1, !EI) return;
+         NI(II);
+         const gI = await nr.premiumCurrencyWalletStore.purchase(rI, null !== (iI = null === pI || void 0 === pI ? void 0 : pI.name) && void 0 !== iI ? iI : null, EI, mI);
+ ... (2 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L636-L640` → after: `L2488-L2536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R2488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L2488-L2536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/213.js#L2488-L2536) · [Before (L636-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/213.js#L636-L640)

```diff
-       raiseTo(DD) {
-         const {
-           fov: JD
-         } = this.camera, FD = this.pitch, kD = DD => Math.cos(FD) + Math.sin(FD) * Math.tan(FD - Math.PI / 2 + DD), sD = (DD - this.applied) / (kD(JD / 2) - kD(-JD / 2));
-         this.camera.radius += sD, this.camera.target.y -= sD * kD(-JD / 2), this.applied = DD
+       const VJ = nJ()("Store", {
+         StoreGift: "gift" === mJ,
+         StorePortrait: HJ,
+         StoreCompact: hJ
+       });
+       let bJ = null;
+       if ("pack" === DI.kind) {
+         const II = DI.pack,
+           JI = EJ.packs.find((JI => JI.pack === II)),
+           iI = "error" === uI.recipient.status ? uI.recipient.error : null,
+           pI = null !== AI && void 0 !== AI ? AI : iI;
+         bJ = (0, UI.jsx)(SI.e, {
+           ref: TI,
+           className: "CosmeticShopContainer",
+           children: (0, UI.jsx)(Fr.c, {
+             pack: II,
+ ... (33 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L643-L662` → after: `L2743-L2749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R2743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L2743-L2749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/213.js#L2743-L2749) · [Before (L643-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/213.js#L643-L662)

```diff
-     var wD = FD(45653);
-     const WD = (AD = 4, DJ = wD.o, AD / (8 * DJ));
-     var AD, DJ;
-     class JJ {
-       constructor(DD, JD) {
-         this.animator = DD, this.attachments = JD, this.walk = null, this.cycle = 0, this.shown = !1
-       }
-       set(DD) {
-         DD !== this.walk && (this.release(), this.walk = DD, this.cycle = 0)
-       }
-       write(DD) {
-         const {
-           walk: JD,
-           animator: FD
-         } = this;
-         null !== JD && (FD.isAnimationPlaying(uD.f.Emote) ? this.release() : (this.cycle = (this.cycle + DD * WD) % 1, JD.bodyPose(FD).apply(FD, JD.clipTime(this.cycle), 1, !0), this.attachments.writeWalk(JD, this.cycle, 1), this.shown = !0))
- ... (4 more removed lines; see GitHub link above)
+     var ym = iI(5573);
+ 
+     function cm(II) {
+       let {
+         show: JI
+       } = II;
+       return JI ? (0, UI.jsx)(nm, {}) : null
```

#### 33. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L664-L677` → after: `L2751-L2961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R2751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L2751-L2961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/213.js#L2751-L2961) · [Before (L664-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/213.js#L664-L677)

```diff
-     var FJ = FD(45255),
-       kJ = FD(45660),
-       sJ = (FD(45672), FD(43745), FD(45679), FD(4706)),
-       UJ = FD(41205),
-       xJ = FD(45769);
-     let dJ, uJ, pJ, zJ, jJ, tJ, eJ, yJ, hJ, rJ, GJ, BJ, LJ, SJ;
-     const fJ = 8.33,
-       nJ = document.createElement("canvas");
-     async function qJ() {
-       await new Promise((DD => {
-         setTimeout((() => {
-           DD()
-         }), 100)
-       }))
+ 
+     function nm() {
+       const {
+         t: II
+       } = (0, MI.D)(), {
+         followsLeader: JI,
+         partyInformation: iI
+       } = (0, Jm.n)(), {
+         loading: rI,
+         friends: mI,
+         requests: EI,
+         invites: gI,
+         sameNetwork: wI
+       } = (0, im.l)(), {
+         hideSocialLocationFrom: uI
+       } = (0, eI.o)(["hideSocialLocationFrom"]), xI = hm.l && (0, FJ.m)(uI), [kI, PI] = (0, pI.useState)(qm.j);
+ ... (195 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L679-L680` → after: `L2963-L2970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R2963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L2963-L2970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/213.js#L2963-L2970) · [Before (L679-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/213.js#L679-L680)

```diff
-     nJ.classList.add("CharCustomisationPreviewCanvas");
-     const IJ = {};
+     var Cm = iI(5251),
+       Fm = iI(3269),
+       Nm = iI(5405),
+       Am = iI(39323),
+       Vm = iI(39331),
+       bm = iI(1222),
+       Wm = iI(5220),
+       Gm = iI(39326);
```

#### 35. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L682-L691` → after: `L2972-L3146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R2972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L2972-L3146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/213.js#L2972-L3146) · [Before (L682-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/213.js#L682-L691)

```diff
-     function cJ(DD, JD) {
-       if (!zJ) return;
-       const xD = (0, sD.e)();
-       if (xD.iK(!1), kD.e.Player.meshApi.updatePlayerCosmetic(xD.pY, eJ, DD, JD, !0), BJ.wear(DD, JD), "cape" === DD)
-         if (JD === UD.f) jJ.pI(!1);
-         else {
-           jJ.pI(!0);
-           jJ.material.diffuseTexture = new rD.c(FD(45774)(`./cape_${JD}.png`), jJ.pW(), {
-             invertY: !1,
-             samplingMode: rD.c.NEAREST_NEAREST_MIPLINEAR
+     function jm(II) {
+       let {
+         view: JI,
+         claiming: iI
+       } = II;
+       const {
+         t: pI
+       } = (0, MI.D)(), {
+         userContext: rI
+       } = (0, mI.b)(), {
+         config: EI,
+         state: gI,
+         tier: wI,
+         xpIntoTier: uI,
+         xpForNextTier: xI,
+         placeholder: kI
+ ... (159 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L694` → after: `L3214-L3392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R3214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L3214-L3392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/213.js#L3214-L3392) · [Before (L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/213.js#L694)

```diff
-       "walk" !== DD ? "pet" === DD ? IJ.pet = rJ.setPet(JD) : "aura" === DD ? IJ.aura = rJ.setAura(JD) : IJ[DD] = hJ.update(DD, JD) : SJ.set((0, FJ.d)(JD))
+       });
+       const AI = XI > 0 ? LI / XI : 1;
+       return (0, UI.jsxs)("div", {
+         className: nJ()("SeasonPassTrack", {
+           SeasonPassTrackHyperLocked: !HI.hasHyperRank
+         }),
+         style: uI ? Qm.d : void 0,
+         children: [(0, UI.jsxs)("div", {
+           className: "SeasonPassTrackLabels",
+           children: [(0, UI.jsxs)("div", {
+             className: nJ()("SeasonPassTrackLabel SeasonPassTrackLabelHyper", {
+               SeasonPassTrackLabelWithUpsell: !HI.hasHyperRank || ZI
+             }),
+             ref: eI,
+             children: [(0, UI.jsx)(fm.e, {
+               track: "hyper",
+ ... (163 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L698-L699` → after: `L3396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R3396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L3396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/213.js#L3396) · [Before (L698-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/213.js#L698-L699)

```diff
-       const [FD, kD] = (0, UJ.h)(DD, JD, window.devicePixelRatio);
-       dJ.setSize(Math.max(FD, Math.floor(DD)), Math.max(kD, Math.floor(JD)))
+       return II ? null : "claimed" === JI ? "bolt" : "padlock"
```

#### 38. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L701-L726` → after: `L3398-L3425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R3398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L3398-L3425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/213.js#L3398-L3425) · [Before (L701-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/213.js#L701-L726)

```diff
-     let ZJ = 0;
-     class VJ {
-       constructor(DD, JD) {
-         var FD;
-         this.framing = JD, this.ready = LJ, this.dev = {
-           canvas: () => nJ,
-           captureFrame: DD => (0, xJ.e)((() => this.closed ? null : nJ), (DD => {
-             const JD = pJ.onAfterRenderObservable.addOnce(DD);
-             return () => {
-               pJ.onAfterRenderObservable.remove(JD)
-             }
-           }), DD),
-           isolateHead(DD) {
-             const JD = tJ.getNodeNames(eJ);
-             for (let FD = 0; FD < JD.length; FD++) "HeadMesh" !== JD[FD] && "__root__" !== JD[FD] && "TorsoNode" !== JD[FD] && tJ.setNodeEnabled(eJ, FD, !1);
-             if (DD) {
- ... (10 more removed lines; see GitHub link above)
+ 
+     function iE(II) {
+       let {
+         tier: JI,
+         track: iI,
+         reward: pI,
+         tileState: rI,
+         claiming: mI,
+         ownedSuperGems: EI,
+         hyperMark: gI,
+         final: wI,
+         onClaim: uI
+       } = II;
+       const {
+         t: xI
+       } = (0, MI.D)();
+ ... (12 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L728-L729` → after: `L3427-L3434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R3427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L3427-L3434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/213.js#L3427-L3434) · [Before (L728-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/213.js#L728-L729)

```diff
-           drawAt() {
-             console.warn("drawAt: the wasm client's character preview only")
+           claiming: mI,
+           hyperMark: gI,
+           ownedSuperGems: EI,
+           onPreview: () => {
+             (0, sm.n)(pI, {
+               tier: JI,
+               track: iI
+             })
```

#### 40. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L731-L771` → after: `L3436-L3543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R3436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L3436-L3543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/213.js#L3436-L3543) · [Before (L731-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/213.js#L731-L771)

```diff
-           isolatePet() {
-             const DD = tJ.getNodeNames(eJ).length;
-             for (let JD = 0; JD < DD; JD++) tJ.setNodeEnabled(eJ, JD, !1);
-             jJ.pI(!1), cJ("aura", "aura_none"), GJ.set(null), rJ.isolatePet()
-           }
-         }, this.closed = !1, this.resetCamera(), null === (FD = GJ) || void 0 === FD || FD.set(null);
-         const kD = DD.getBoundingClientRect();
-         CJ(kD.width, kD.height), ZJ++, dJ.stopRenderLoop(), dJ.runRenderLoop((() => {
-           var DD, JD, FD, kD, sD;
-           const UD = dJ.getDeltaTime();
-           null === (DD = SJ) || void 0 === DD || DD.write(UD), null === (JD = yJ) || void 0 === JD || JD.render(UD);
-           const xD = performance.now() / 1e3;
-           null === (FD = hJ) || void 0 === FD || FD.writePoses(xD), null === (kD = rJ) || void 0 === kD || kD.writePose(xD), null === (sD = GJ) || void 0 === sD || sD.update(uJ, BJ.rise), pJ.render()
-         }))
-       }
-       isReady() {
- ... (25 more removed lines; see GitHub link above)
+           children: wI && (0, UI.jsx)("span", {
+             className: "SeasonPassTrackFinalRibbon",
+             children: xI("seasonPass:finalReward")
+           })
+         })
+       }) : (0, UI.jsx)("div", {
+         className: `SeasonPassTrackSlot SeasonPassTrackSlot-${iI}`
+       })
+     }
+     var pE = iI(5422),
+       rE = iI(39388),
+       mE = iI(39403);
+ 
+     function EE(II) {
+       let {
+         show: JI
+ ... (92 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L773` → after: `L3545-L3692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R3545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L3545-L3692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/213.js#L3545-L3692) · [Before (L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/213.js#L773)

```diff
-           })), await qJ())
+           }(II)
+         }), []),
+         {
+           keys: XI,
+           shownKey: HI
+         } = (0, Qm.e)(!xI && !mI);
+       return (0, UI.jsxs)("div", {
+         className: nJ()("SeasonPassScreenLoaded", {
+           SeasonPassScreenLoadedGifting: xI,
+           SeasonPassScreenPlaceholder: iI.placeholder
+         }),
+         children: [(0, UI.jsx)(jm, {
+           view: iI,
+           claiming: eI
+         }), JI && null !== uI && (0, UI.jsx)(Ap.c, {
+           tabs: [{
+ ... (132 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L775-L776` → after: `L3694-L3722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R3694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L3694-L3722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/213.js#L3694-L3722) · [Before (L775-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/213.js#L775-L776)

```diff
-         IJ[DD] && (await IJ[DD], await qJ()), await pJ.whenReadyAsync(), await new Promise((DD => {
-           pJ.onAfterRenderObservable.addOnce((() => {
+       }), [SI]), (0, LE.c)("EverythingMenuShown", jI), (0, LE.c)("EverythingMenuCoversPage", SI);
+       const aI = (0, pI.useRef)(null),
+         OI = jI && yI;
+       (0, DE.g)(aI, OI && ZI, ".PauseMenuLeave", "leave"), (0, DE.g)(aI, OI, ".EverythingMenuBody", "menu");
+       const YI = null !== hI && !VI,
+         [RI, QI] = (0, pI.useState)(null),
+         [lI, vI] = (0, pI.useState)(null),
+         zI = (0, pI.useMemo)((() => ({
+           page: RI,
+           tabs: lI,
+           body: WI
+         })), [RI, lI]),
+         [BI, IJ] = (0, pI.useState)(0),
+         JJ = BI > 0;
+       (0, DE.g)(aI, OI && YI, JJ ? ".MenuPageLeaveOnTabs" : ".MenuPageLeaveInBar", "pageLeave");
+       const iJ = (0, UI.jsx)("div", {
+ ... (13 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L778-L792` → after: `L3724-L3728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R3724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L3724-L3728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/213.js#L3724-L3728) · [Before (L778-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/213.js#L778-L792)

```diff
-           }))
-         }))
-       }
-       setOrbit(DD) {
-         bJ(DD)
-       }
-       resetCamera() {
-         uJ.inertialAlphaOffset = 0, uJ.inertialBetaOffset = 0, uJ.inertialRadiusOffset = 0, this.setZoom(null), BJ.setFits("player" === this.framing), bJ(sJ.c[this.framing])
-       }
-       setZoom(DD) {
-         var JD, FD;
-         uJ.lowerRadiusLimit = null !== (JD = null === DD || void 0 === DD ? void 0 : DD.min) && void 0 !== JD ? JD : null, uJ.upperRadiusLimit = null !== (FD = null === DD || void 0 === DD ? void 0 : DD.max) && void 0 !== FD ? FD : null, null !== DD && bJ({
-           yaw: uJ.alpha,
-           pitch: uJ.beta,
-           radius: DD.radius
+           } else PI.b.back()
+         },
+         children: (0, UI.jsx)(TI.l, {
+           className: "EverythingMenuCloseButton",
+           padBack: null === FI
```

#### 44. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L794-L798` → after: `L3730-L3887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R3730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L3730-L3887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/213.js#L3730-L3887) · [Before (L794-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/213.js#L794-L798)

```diff
-       }
-       resize(DD, JD) {
-         CJ(DD, JD)
-       }
-       close() {
+       });
+       return (0, UI.jsx)(qp.e, {
+         showing: KI,
+         globallyUniqueKey: op.b,
+         alwaysMountChildren: !0,
+         keepsMovement: VI,
+         doGameplayStartStopOnShow: yI && hI !== XI.r.WORLD_CODE,
+         children: (0, UI.jsx)(Zp.d, {
+           className: nJ()("EverythingMenuContainer", {
+             EverythingMenuOverLoadingScreen: xI,
+             EverythingMenuWorldTouchControl: "touchControls" === kI
+           }),
+           show: jI,
+           children: (0, UI.jsx)(hp.c, {
+             close: () => {
+               PI.b.back()
+ ... (142 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L800` → after: `L3889-L3891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R3889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L3889-L3891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/213.js#L3889-L3891) · [Before (L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/213.js#L800)

```diff
-         this.closed || (this.closed = !0, ZJ--, 0 === ZJ && (dJ.stopRenderLoop(), null === (DD = GJ) || void 0 === DD || DD.set(null)))
+         const II = null !== (mI = iI[EI]) && void 0 !== mI ? mI : null,
+           pI = null === II ? void 0 : JI(II.name);
+         void 0 !== pI && (rI[EI] = pI | XI(II) << 16)
```

#### 46. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L805-L812` → after: `L3898-L3909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R3898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L3898-L3909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/213.js#L3898-L3909) · [Before (L805-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/213.js#L805-L812)

```diff
-       let {
-         yaw: JD,
-         pitch: FD,
-         radius: kD,
-         target: sD
-       } = DD;
-       BJ.orbit((() => {
-         uJ.alpha = JD, uJ.beta = FD, kD && (uJ.radius = kD), sD && uJ.target.set(sD[0], sD[1], sD[2])
+       return II.some((II => II >>> 16 > 0))
+     }
+ 
+     function LI(II) {
+       return rI.s.some((JI => {
+         var iI, pI;
+         const rI = II[JI],
+           gI = void 0 === rI || null === (iI = (0, mI.k)(JI, rI)) || void 0 === iI ? void 0 : iI.attachments;
+         return null !== (pI = null === gI || void 0 === gI ? void 0 : gI.some((II => {
+           var JI;
+           return void 0 !== II.animation || void 0 !== (0, EI.c)(null !== (JI = II.texture) && void 0 !== JI ? JI : II.modelGlb)
+         }))) && void 0 !== pI && pI
```

#### 47. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L816-L841` → after: `L3913-L3917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R3913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L3913-L3917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/213.js#L3913-L3917) · [Before (L816-L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/213.js#L816-L841)

```diff
-     function TJ(DD, JD) {
-       return DD.appendChild(nJ), dJ || function() {
-         dJ = new pD.d(nJ, !0, {
-           preserveDrawingBuffer: !0
-         });
-         const DD = (0, sD.e)();
-         dJ.YH = DD.Kj.engine.YH, pJ = new zD.d(dJ), pJ.clearColor = new yD.f(0, 0, 0, 0), pJ.ambientColor = new yD.d(1, 1, 1), uJ = new jD.d("Qt", 0, 0, 1, tD.g.Zero(), pJ), uJ.attachControl(nJ, !0), uJ.panningSensibility = 0, BJ = new XD(uJ, fJ, sJ.c.player.pitch), LJ = (0, kD.n … [truncated]
-           zJ = JD.meshApi, jJ = JD.capeMesh, tJ = DD.Kj.iH, eJ = (0, kD.h)("Player", fJ, !0, !0), tJ.setPosition(eJ, 0, -fJ, 0);
-           const FD = tJ.getNamedNode(eJ, "BodyMesh");
-           tJ.attachTransformNode(jJ, eJ, FD), tJ.set(eJ, "aOpacity", 1), tJ.G9(eJ, "aOpacity", 1), hJ = new BD.b(pJ, tJ, eJ), rJ = new iD(pJ, fJ), GJ = new PD(pJ, fJ), yJ = new GD.e, yJ.ot = DD, yJ.thinInstMgr = tJ, yJ.ZH = eJ, yJ.WH = tJ.vY(eJ, 0), yJ.modelLifeformType = "Player … [truncated]
-           const sD = jJ.zW().boundingBox;
-           jJ.position.y = ((24 - sD.maximum.y + sD.minimum.y) / 2 - 1 / 32) / fJ, jJ.position.z = -1 / fJ, jJ.rotationQuaternion = null;
-           const UD = Math.PI / 18,
-             xD = sD.maximum.y / fJ;
-           jJ.rotation.x = UD;
-           const dD = Math.cos(UD),
- ... (10 more removed lines; see GitHub link above)
+     function XI(II) {
+       var JI, iI;
+       const pI = null === II || void 0 === II || null === (JI = II.attributes) || void 0 === JI || null === (iI = JI.customAttributes) || void 0 === iI ? void 0 : iI.enchantmentTier,
+         rI = "string" === typeof pI ? /^Tier ([1-5])$/.exec(pI) : null;
+       return null === rI ? 0 : Number(rI[1])
```

#### 48. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L844-L852` → after: `L3920-L3922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R3920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L3920-L3922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/213.js#L3920-L3922) · [Before (L844-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/213.js#L844-L852)

```diff
-   41240: (DD, JD, FD) => {
-     function kD(DD, JD, FD) {
-       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(DD, JD).getContext("2d", FD);
-       const kD = document.createElement("canvas");
-       return kD.width = DD, kD.height = JD, kD.getContext("2d", FD)
-     }
- 
-     function sD(DD, JD) {
-       return DD.getContext("2d", JD)
+   12250: (II, JI, iI) => {
+     function pI(II) {
+       return !(!II.lobbyLeaderboardInfo && !II.lobbyManage)
```

#### 49. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L855-L856` → after: `L3925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R3925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L3925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/213.js#L3925) · [Before (L855-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/213.js#L855-L856)

```diff
-       c: () => sD,
-       f: () => kD
+       b: () => pI
```

#### 50. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L859-L876` → after: `L3928-L3943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R3928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L3928-L3943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/213.js#L3928-L3943) · [Before (L859-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/213.js#L859-L876)

```diff
-   45769: (DD, JD, FD) => {
-     function kD(DD, JD, FD) {
-       return new Promise((kD => {
-         const sD = setTimeout((() => {
-             UD(), kD(null)
-           }), FD),
-           UD = JD((() => {
-             clearTimeout(sD);
-             const JD = DD();
-             kD(null === JD ? null : function(DD) {
-               if (0 === DD.width || 0 === DD.height) return null;
-               const JD = document.createElement("canvas");
-               JD.width = DD.width, JD.height = DD.height;
-               const FD = JD.getContext("2d");
-               return FD ? (FD.drawImage(DD, 0, 0), JD) : null
-             }(JD))
- ... (2 more removed lines; see GitHub link above)
+   39158: (II, JI, iI) => {
+     iI.d(JI, {
+       d: () => gI
+     });
+     var pI = iI(792),
+       rI = iI(2734),
+       mI = iI(4376),
+       EI = iI(4317);
+ 
+     function gI() {
+       const {
+         requestedGameNameWithVariation: II,
+         gameNameWithVariation: JI,
+         lobbyName: iI
+       } = (0, rI.n)("connectedGame"), gI = (0, EI.d)(II, iI, !1), wI = (0, mI.m)("customVariationTitle") || (0, pI.u)(JI || II || "");
+       return null !== gI && wI ? `${gI} ${wI}` : gI
```

#### 51. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L879-L880` → after: `L3948-L3960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R3948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L3948-L3960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/213.js#L3948-L3960) · [Before (L879-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/213.js#L879-L880)

```diff
-       e: () => kD
-     })
+       c: () => rI
+     });
+     var pI = iI(66);
+ 
+     function rI(II, JI) {
+       (0, pI.useLayoutEffect)((() => {
+         if (!JI) return;
+         const iI = document.documentElement.classList;
+         return iI.add(II), () => {
+           iI.remove(II)
+         }
+       }), [II, JI])
+     }
```

#### 52. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L882` → after: `L3962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R3962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L3962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/213.js#L3962) · [Before (L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/213.js#L882)

```diff
-   41205: (DD, JD, FD) => {
+   39151: (II, JI, iI) => {
```

#### 53. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L884-L885` → after: `L3964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R3964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L3964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/213.js#L3964) · [Before (L884-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/213.js#L884-L885)

```diff
-       d: () => kD,
-       h: () => UD
+       c: () => mI
```

#### 54. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L887-L888` → after: `L3966-L3967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R3966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L3966-L3967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/213.js#L3966-L3967) · [Before (L887-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/213.js#L887-L888)

```diff
-     const kD = 4e5,
-       sD = 2;
+     var pI = iI(139);
+     const rI = JSON.parse('{"cherry_ponytail":{"frameMs":142.85714285714286,"frames":11,"glow":false,"rows":16},"infernal_attachables":{"frameMs":50,"frames":12,"glow":true,"rows":16},"infernal_wings":{"frameMs":50,"frames":12,"glow":true,"rows":16},"rin_attachables":{"frameMs":5 … [truncated]
```

#### 55. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L890-L893` → after: `L3969-L3970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R3969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L3969-L3970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/213.js#L3969-L3970) · [Before (L890-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/213.js#L890-L893)

```diff
-     function UD(DD, JD, FD) {
-       let [UD, xD] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [DD, JD], dD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : kD, uD = Math.min(Number.isFinite(FD) && FD > 0 ? FD : 1, sD);
-       const pD = Math.max(0, UD, DD) * Math.max(0, xD, JD) * uD * uD;
-       return pD > dD && (uD *= Math.sqrt(dD / pD)), [Math.max(1, Math.floor(Math.max(0, DD) * uD)), Math.max(1, Math.floor(Math.max(0, JD) * uD))]
+     function mI(II) {
+       return (0, pI.b)(rI, II)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/214.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/214.js` (48 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352)

#### 1. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/214.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/214.js#L4)

```diff
-   44955: (DD, JD, FD) => {
+   42458: (II, JI, iI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L8` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/214.js#L8-L12) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/214.js#L8)

```diff
-       i: () => dD
+       i: () => eI,
+       l: () => hI,
+       p: () => kI,
+       s: () => qI,
+       v: () => XI
```

#### 3. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L10-L14` → after: `L14-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/214.js#L14-L22) · [Before (L10-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/214.js#L10-L14)

```diff
-     var kD = FD(132);
-     const sD = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2]," … [truncated]
-     let UD = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brow … [truncated]
-       xD = sD;
-     new Map, new Map, new Map;
+     var pI = iI(39038),
+       rI = iI(4411),
+       mI = iI(4420),
+       EI = iI(12267),
+       gI = iI(2002),
+       wI = iI(6727),
+       MI = iI(66),
+       uI = iI(88),
+       xI = iI(1453);
```

#### 4. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L16` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/214.js#L24) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/214.js#L16)

```diff
-     function dD(DD) {
+     function kI() {
```

#### 5. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L18` → after: `L26-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L26-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/214.js#L26-L28) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/214.js#L18)

```diff
-       return null !== (JD = (0, kD.b)(UD, DD)) && void 0 !== JD ? JD : null
+       return (0, gI.h)(rI.d, (0, rI.C)()), (0, xI.jsx)(xI.Fragment, {
+         children: null === (II = (0, rI.C)()) || void 0 === II ? void 0 : II.content
+       })
```

#### 6. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L23-L58` → after: `L33-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L33-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/214.js#L33-L45) · [Before (L23-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/214.js#L23-L58)

```diff
-       return null !== (JD = (0, kD.b)(xD, DD)) && void 0 !== JD ? JD : null
-     }
- 
-     function pD(DD, JD) {
-       const FD = DD[JD];
-       return void 0 === FD || null === ("pet" === JD ? dD(FD) : uD(FD)) ? null : FD
-     }
-   },
-   38585: (DD, JD, FD) => {
-     FD.d(JD, {
-       b: () => UD,
-       d: () => sD
-     });
-     var kD = FD(18);
- 
-     function sD(DD, JD) {
- ... (20 more removed lines; see GitHub link above)
+       let {
+         show: iI
+       } = II;
+       (0, gI.h)(rI.d, (0, rI.C)());
+       const wI = null === (JI = (0, rI.C)()) || void 0 === JI ? void 0 : JI.menu;
+       return (0, MI.useEffect)((() => {
+         var II;
+         iI || (null === wI || void 0 === wI || null === (II = wI.onClose) || void 0 === II || II.call(wI), (0, mI.q)())
+       }), [iI, wI]), (0, MI.useEffect)((() => iI ? (0, EI.g)(mI.y, mI.g) : void 0), [iI]), (0, xI.jsx)(pI.e, {
+         showing: iI,
+         globallyUniqueKey: "clientGameMenu",
+         children: null === wI || void 0 === wI ? void 0 : wI.content
+       })
```

#### 7. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L62` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/214.js#L50-L51) · [Before (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/214.js#L62)

```diff
-       DD !== UD && (UD = DD, kD.h.zj(sD, DD))
+       let JI = PI.get(II);
+       return JI || (JI = new wI.d, PI.set(II, JI)), JI
```

#### 8. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L3503-L3658` → after: `L55-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L55-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/214.js#L55-L63) · [Before (L3503-L3658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/214.js#L3503-L3658)

```diff
-       return {
-         [`${DD} Banner`]: {
-           positions: [{
-             block: `${DD} Banner`,
-             x: 0,
-             y: 0,
-             z: 0
-           }, {
-             block: `_${DD} Banner Flag|meta|rot1|bot`,
-             x: 0,
-             y: 1,
-             z: 0
-           }]
-         },
-         [`${DD} Banner|meta|rot2|bot`]: {
-           positions: [{
- ... (140 more removed lines; see GitHub link above)
+       let {
+         placement: JI = "bottom"
+       } = II;
+       const iI = (0, MI.useRef)(null);
+       return (0, MI.useLayoutEffect)((() => DI(JI).claim(iI.current)), [JI]), (0, xI.jsx)("div", {
+         ref: iI,
+         id: `clientGameHud-${JI}`,
+         style: {
+           display: "contents"
```

#### 9. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L3660` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/214.js#L65) · [Before (L3660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/214.js#L3660)

```diff
-       }
+       })
```

#### 10. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L3664-L3758` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/214.js#L69) · [Before (L3664-L3758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/214.js#L3664-L3758)

```diff
-       const JD = (0, UD.jc)(DD);
-       return {
-         [JD]: {
-           positions: [{
-             block: JD,
-             x: 0,
-             y: 0,
-             z: 0
-           }, {
-             block: `_${JD} Top Left`,
-             x: 0,
-             y: 1,
-             z: 0
-           }, {
-             block: `_${JD} Top Right`,
-             x: -1,
- ... (79 more removed lines; see GitHub link above)
+       return (0, wI.g)(DI(II))
```

#### 11. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L3762-L3837` → after: `L73-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L73-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/214.js#L73-L78) · [Before (L3762-L3837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/214.js#L3762-L3837)

```diff
-       const JD = `_${DD} Back`,
-         FD = `_${DD} Dish`;
-       return {
-         [DD]: {
-           positions: [{
-             block: DD,
-             x: 0,
-             y: 0,
-             z: 0
-           }, {
-             block: JD,
-             x: 0,
-             y: 0,
-             z: -1
-           }, {
-             block: FD,
- ... (60 more removed lines; see GitHub link above)
+       let {
+         children: JI,
+         placement: iI = "bottom"
+       } = II;
+       const pI = XI(iI);
+       return pI ? (0, uI.createPortal)(JI, pI) : null
```

#### 12. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L3840-L3866` → after: `L82-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L82-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/214.js#L82-L92) · [Before (L3840-L3866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/214.js#L3840-L3866)

```diff
-     function jD(DD) {
-       const JD = `Small ${DD} Pod`;
-       return {
-         [JD]: {
-           positions: [{
-             block: JD,
-             x: 0,
-             y: 0,
-             z: 0
-           }, {
-             block: `_Small ${DD} Pod Mid`,
-             x: 0,
-             y: 1,
-             z: 0
-           }, {
-             block: `_Small ${DD} Pod Top`,
- ... (11 more removed lines; see GitHub link above)
+     function hI() {
+       const II = (0, wI.g)(qI);
+       return (0, xI.jsx)("div", {
+         className: "ClientGameTopCentre",
+         style: null === II ? void 0 : {
+           "--top-hud-floor": `${II}px`
+         },
+         children: (0, xI.jsx)(LI, {
+           placement: "topCentre"
+         })
+       })
```

#### 13. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L3886` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/214.js#L95) · [Before (L3886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/214.js#L3886)

```diff
-   45434: (DD, JD, FD) => {
+   39038: (II, JI, iI) => {
```

#### 14. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L3888-L3889` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/214.js#L97) · [Before (L3888-L3889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/214.js#L3888-L3889)

```diff
-       b: () => uD,
-       d: () => dD
+       e: () => mI
```

#### 15. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L3891-L3900` → after: `L99-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/214.js#L99-L100) · [Before (L3891-L3900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/214.js#L3891-L3900)

```diff
-     var kD = FD(12684),
-       sD = FD(12730),
-       UD = FD(12733);
-     const xD = sD.k.map((DD => {
-       let {
-         dx: JD,
-         dz: FD
-       } = DD;
-       return [JD, 0, FD]
-     }));
+     var pI = iI(7082),
+       rI = iI(7064);
```

#### 16. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L3903-L3962` → after: `L103-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L103-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/214.js#L103-L111) · [Before (L3903-L3962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/214.js#L3903-L3962)

```diff
-       const JD = kD.h[DD];
-       return !!JD && DD !== kD.d && !JD.model && !JD.st && !1 !== JD.solid && !JD.Cr
-     }
-     class uD {
-       constructor(DD) {
-         this.model = DD, this.reshapeOffsets = [...xD, [0, -1, 0]]
-       }
-       handles(DD) {
-         const JD = kD.h[DD];
-         return (null === JD || void 0 === JD ? void 0 : JD.model) === this.model && void 0 !== JD.attachedTop
-       }
-       affects(DD) {
-         return this.handles(DD) || dD(DD) || (0, UD.w)(kD.h[DD])
-       }
-       shape(DD, JD, FD, xD, uD) {
-         let pD = this.handles(DD(JD, FD + 1, xD)) ? sD.f : 0;
- ... (44 more removed lines; see GitHub link above)
+       let {
+         children: JI,
+         showing: iI,
+         globallyUniqueKey: mI,
+         alwaysMountChildren: EI = !1,
+         doGameplayStartStopOnShow: gI = !0,
+         keepsMovement: wI = !1
+       } = II;
+       return (0, rI.e)(!0, iI, mI, wI), (0, pI.b)(gI, iI), iI || EI ? JI : null
```

#### 17. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L3968` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/214.js#L114) · [Before (L3968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/214.js#L3968)

```diff
-   45427: (DD, JD, FD) => {
+   12267: (II, JI, iI) => {
```

#### 18. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L3972` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/214.js#L117) · [Before (L3972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/214.js#L3972)

```diff
-       f: () => qD
+       g: () => rI
```

#### 19. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L3974-L4076` → after: `L119-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L119-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/214.js#L119-L126) · [Before (L3974-L4076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/214.js#L3974-L4076)

```diff
-     var kD = FD(12684),
-       sD = FD(12723),
-       UD = FD(45434);
-     const xD = (0, kD.i)("Noticeboard"),
-       dD = (0, kD.i)("Standing Noticeboard|meta|rot4|lrud");
- 
-     function uD(DD) {
-       return xD <= DD && DD <= dD
-     }
-     const pD = new Uint8Array(dD - xD + 1);
-     for (let ID = xD; ID <= dD; ID++) pD[ID - xD] = (0, sD.p)(kD.h[ID].meta.metaStr);
-     const zD = 64,
-       jD = zD * zD,
-       [tD, eD, yD, hD] = [0, 1, 2, 3];
- 
-     function rD(DD) {
- ... (87 more removed lines; see GitHub link above)
+     let pI = null;
+     const rI = function(II) {
+         const JI = {
+           cycle: II,
+           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
+         };
+         return pI = JI, () => {
+           pI === JI && (pI = null)
```

#### 20. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L4079-L4085` → after: `L133-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L133-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/214.js#L133-L140) · [Before (L4079-L4085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/214.js#L4079-L4085)

```diff
-       return yD ??= SD(DD, eD[0], eD[1], eD[2]), {
-         cells: zD,
-         topLeft: eD,
-         rect: yD,
-         textCell: fD(yD, JD)
-       }
-     }
+   },
+   67184: (II, JI, iI) => {
+     iI.d(JI, {
+       b: () => EI
+     });
+     var pI = iI(67191),
+       rI = iI(1453);
+     const mI = 1.5;
```

#### 21. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L4087-L4105` → after: `L142-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L142-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/214.js#L142-L167) · [Before (L4087-L4105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/214.js#L4087-L4105)

```diff
-     function qD(DD, JD, FD, xD, dD) {
-       if (null !== FD && uD(FD)) {
-         const {
-           rootName: DD,
-           rot: JD
-         } = kD.h[FD].meta;
-         if (sD.u[JD].some((DD => {
-             let [JD, FD, kD] = DD;
-             return JD === xD[0] && FD === xD[1] && kD === xD[2]
-           }))) return {
-           root: DD,
-           rot: JD
-         }
-       }
-       const [pD, zD] = sD.l[dD], jD = DD(JD[0] - pD, JD[1], JD[2] - zD);
-       return {
- ... (3 more removed lines; see GitHub link above)
+     function EI(II) {
+       let {
+         zoom: JI,
+         zoomInLabel: iI,
+         zoomOutLabel: EI
+       } = II;
+       return (0, rI.jsxs)("div", {
+         className: "ClientGameMapZoomControls",
+         children: [(0, rI.jsx)("button", {
+           type: "button",
+           "aria-label": iI,
+           disabled: JI.view.zoom >= pI.c,
+           onClick: () => {
+             JI.zoomBy(mI)
+           },
+           children: "+"
+ ... (10 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L4108-L4149` → after: `L170-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L170-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/214.js#L170-L188) · [Before (L4108-L4149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/214.js#L4108-L4149)

```diff
-   45419: (DD, JD, FD) => {
-     FD.d(JD, {
-       d: () => kD
-     });
-     const kD = {
-       Op: 1,
-       fluidDrag: -1,
-       fluidDragHorizontal: -1,
-       fluidDragVertical: -1,
-       gravityMultiplier: 2,
-       width: .5,
-       height: 1.8,
-       canRun: !0,
-       jumpMultiplier: 1,
-       upwardImpulseOnUse: 0,
-       canAutoStep: !0,
- ... (26 more removed lines; see GitHub link above)
+   67152: (II, JI, iI) => {
+     function pI(II, JI, iI) {
+       var pI;
+       const {
+         width: rI,
+         height: mI
+       } = iI, EI = null !== (pI = II.text) && void 0 !== pI ? pI : II, gI = (EI.x / 100 - .5) * rI, wI = (EI.y / 100 - .5) * mI, MI = rI / 2 - JI.x;
+       if (null !== II.text && Math.abs(gI) <= MI && wI >= JI.top - mI / 2 && wI <= mI / 2 - JI.bottom) return {
+         x: EI.x,
+         y: EI.y
+       };
+       const uI = Math.min(0 === gI ? 1 / 0 : MI / Math.abs(gI), wI > 0 ? (mI / 2 - JI.bottom) / wI : wI < 0 ? (JI.top - mI / 2) / wI : 1 / 0);
+       return !Number.isFinite(uI) || uI < 0 ? {
+         x: 50,
+         y: 50
+       } : {
+ ... (3 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L4152` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/214.js#L194) · [Before (L4152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/214.js#L4152)

```diff
-   45415: (DD, JD, FD) => {
+   67191: (II, JI, iI) => {
```

#### 24. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L4154` → after: `L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/214.js#L196) · [Before (L4154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/214.js#L4154)

```diff
-       e: () => oD,
+       c: () => rI,
```

#### 25. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L4157-L4158` → after: `L199-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L199-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/214.js#L199-L201) · [Before (L4157-L4158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/214.js#L4157-L4158)

```diff
-       n: () => QD,
-       r: () => ND
+       m: () => uI,
+       p: () => kI,
+       q: () => xI
```

#### 26. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L4165-L4247` → after: `L204-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L204-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/214.js#L204-L206) · [Before (L4165-L4247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/214.js#L4165-L4247)

```diff
-         Op: .25,
-         fluidDrag: 2,
-         fluidDragHorizontal: 0,
-         fluidDragVertical: 2,
-         gravityMultiplier: 2,
-         width: .5,
-         height: 1.2,
-         canRun: !1,
-         jumpMultiplier: 0,
-         canAutoStep: !1,
-         canAutoStepByBlock: Object.fromEntries(xD.Hc.map((DD => [DD, !0]))),
-         pose: "sitting",
-         effect: {
-           name: "Boating",
-           icon: "Boating"
-         },
- ... (67 more removed lines; see GitHub link above)
+         zoom: 1,
+         x: 0,
+         y: 0
```

#### 27. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L4250-L4252` → after: `L210-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L210-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/214.js#L210-L213) · [Before (L4250-L4252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/214.js#L4250-L4252)

```diff
-         ...pD,
-         gripStrength: 5,
-         turnRate: 2.2
+         x0: 0,
+         y0: 0,
+         x1: 1,
+         y1: 1
```

#### 28. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L4254-L4275` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/214.js#L215) · [Before (L4254-L4275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/214.js#L4254-L4275)

```diff
-       tD = {
-         Op: 3,
-         gravityMultiplier: 4,
-         jumpMultiplier: 3,
-         speedMultiplier: 10,
-         fluidSpeedMultiplier: .04,
-         riderOffset: [0, .25, -.2],
-         effect: {
-           name: "Driving",
-           icon: "Off Roader"
-         },
-         horizontalBounciness: .3,
-         verticalBounciness: .4,
-         steering: jD,
-         minVerticalSpeedToBounce: 2,
-         verticalImpactCameraShake: {
- ... (6 more removed lines; see GitHub link above)
+       EI = .45;
```

#### 29. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L4277-L4291` → after: `L217-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/214.js#L217-L218) · [Before (L4277-L4291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/214.js#L4277-L4291)

```diff
-     function eD(DD, JD) {
-       return {
-         ...tD,
-         speedMultiplier: JD,
-         fluidSpeedMultiplier: .02,
-         effect: {
-           name: "Driving",
-           icon: DD
-         },
-         horizontalBounciness: 0,
-         steering: {
-           ...jD,
-           turnRate: 1.65
-         }
-       }
+     function gI(II, JI, iI) {
+       return Math.min(iI, Math.max(JI, II))
```

#### 30. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L4356` → after: `L221-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L221-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/214.js#L221-L223) · [Before (L4356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/214.js#L4356)

```diff
-     function hD(DD) {
+     function wI(II, JI, iI) {
+       const pI = Math.min(1, iI * JI / II),
+         rI = Math.min(1, II / (iI * JI));
```

#### 31. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L4358-L4365` → after: `L225-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L225-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/214.js#L225-L228) · [Before (L4358-L4365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/214.js#L4358-L4365)

```diff
-         model: "cameraDirection",
-         maxSpeed: DD,
-         minSpeed: .5,
-         pitchAcceleration: .0125,
-         friction: 0,
-         impulseDecayTicks: 100,
-         biasMagnitude: 1.5,
-         excessVelocityBleedPerTick: .5
+         x0: (1 - pI) / 2,
+         y0: (1 - rI) / 2,
+         x1: (1 + pI) / 2,
+         y1: (1 + rI) / 2
```

#### 32. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L4435` → after: `L232-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L232-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/214.js#L232-L240) · [Before (L4435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/214.js#L4435)

```diff
-     function SD(DD) {
+     function MI(II, JI, iI, pI) {
+       const rI = JI * (pI - iI);
+       if (rI <= 1) return .5 - JI * (iI + pI) / 2;
+       const mI = EI * Math.min(1, rI - 1);
+       return gI(II, 1 - JI * pI - mI, mI - JI * iI)
+     }
+ 
+     function uI(II, JI) {
+       const iI = gI(II.zoom, 1, rI);
```

#### 33. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L4437-L4441` → after: `L242-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L242-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/214.js#L242-L244) · [Before (L4437-L4441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/214.js#L4437-L4441)

```diff
-         effect: {
-           name: "Floating",
-           icon: `${DD} Balloon`,
-           duration: 16e3
-         }
+         zoom: iI,
+         x: MI(II.x, iI, JI.x0, JI.x1),
+         y: MI(II.y, iI, JI.y0, JI.y1)
```

#### 34. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L4444-L4537` → after: `L247-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L247-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/214.js#L247-L256) · [Before (L4444-L4537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/214.js#L4444-L4537)

```diff
-     const fD = {
-       [kD.u.ROTATION_1]: {
-         fixedHeading: 0
-       },
-       [kD.u.ROTATION_2]: {
-         fixedHeading: Math.PI / 2
-       },
-       [kD.u.ROTATION_3]: {
-         fixedHeading: Math.PI
-       },
-       [kD.u.ROTATION_4]: {
-         fixedHeading: -Math.PI / 2
-       }
-     };
-     var nD = function(DD) {
-       return DD[DD.Unset = 0] = "Unset", DD[DD.Off = 1] = "Off", DD[DD.On = 2] = "On", DD
- ... (78 more removed lines; see GitHub link above)
+ 
+     function xI(II, JI, iI, pI) {
+       let EI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : mI;
+       const wI = gI(II.zoom * JI, 1, rI),
+         MI = wI / II.zoom;
+       return uI({
+         zoom: wI,
+         x: iI - (iI - II.x) * MI,
+         y: pI - (pI - II.y) * MI
+       }, EI)
```

#### 35. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L4540-L4544` → after: `L259-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L259-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/214.js#L259-L265) · [Before (L4540-L4544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/214.js#L4540-L4544)

```diff
-     function ID(DD) {
-       return (0, xD.Oc)(DD) ? null : (0, xD.ab)(sD.k, (JD => {
-         var FD;
-         return null !== (FD = DD[(0, sD.e)(JD)]) && void 0 !== FD ? FD : 1
-       }), Float64Array)
+     function kI(II, JI, iI) {
+       let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : mI;
+       return uI({
+         zoom: II.zoom,
+         x: II.x + JI,
+         y: II.y + iI
+       }, pI)
```

#### 36. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L4548-L4551` → after: `L277-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L277-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/214.js#L277-L286) · [Before (L4548-L4551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/214.js#L4548-L4551)

```diff
-       return (0, xD.Oc)(DD) ? null : (0, xD.ab)(sD.k, (JD => {
-         const FD = DD[(0, sD.e)(JD)];
-         return void 0 === FD ? nD.Unset : FD ? nD.On : nD.Off
-       }), Uint8Array)
+       let {
+         icon: JI
+       } = II;
+       const iI = (0, pI.useCallback)((II => {
+         null === II || void 0 === II || II.replaceChildren((0, rI.e)(JI))
+       }), [JI]);
+       return (0, mI.jsx)("span", {
+         className: "SkyblockMapIconSlot",
+         ref: iI
+       })
```

#### 37. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L4554-L4609` → after: `L313-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L313-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/214.js#L313-L397) · [Before (L4554-L4609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/214.js#L4554-L4609)

```diff
-       [kD.s.DEFAULT]: new qD(UD.d, {}),
-       [kD.s.BOAT]: new qD(dD, uD),
-       [kD.s.GLIDER]: new qD(rD, GD),
-       [kD.s.BALLOON]: new qD(BD, LD),
-       [kD.s.SLEEPING]: new qD({
-         canRun: !1,
-         jumpMultiplier: 0,
-         speedMultiplier: 0,
-         pose: "sleeping",
-         effect: {
-           name: "Sleeping",
-           icon: "Red Bed"
-         },
-         movementForceMultiplier: 0,
-         disableBaseMovement: !0
-       }, fD),
- ... (40 more removed lines; see GitHub link above)
+       ashen_fort: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAUElEQVR4nGNgIAP8R6PR2RCBzRu2/kemQbirvQ/GRlUIwyAFIJyUkIFbobyUHhjjVAiSgCmM1p9HWCFI0YKYD/gVgjDMapAibAphQYENkwYAeH1pEdiBhHAAAAAASUVORK5CYII=",
+       auction: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAR0lEQVR4nGNgoAD8h2K84P+kApf/vw4qEFT8H6SoJsr8/5quIMKKg62VwIrxmfx/apEbWBKkCOQMbArhimB8YhThBUQpIggAQqYxE90Y9BMAAAAASUVORK5CYII=",
+       bank: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAR0lEQVR4nGNgIBP8R8NYwX8w+OoOwbfFcSr+/+ugAhi/X8zz/0gVD1aFCNNui6Ow0RWDBWGmIbPJVwhzFwgjs7G6EwcmDQAAuONyKxIgH/AAAAAASUVORK5CYII=",
+       carrot: DI,
+       castle: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAVUlEQVR4nGNgoAD8R8I4wf+pRW7/n2nrgzEDDsX/YQrxmfr/yIHdYAkQDWNP6uvDUAxXAMIgBSCcm5mJqRAkAVIUbK0ExgQV1kSZgzEuhXDPYMGkAQC0sV3YpEV43gAAAABJRU5ErkJggg==",
+       cinderfall: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATUlEQVR4nGNgoAD8h2K84P//N/5gjE/x/78dLHCFIDYuxWDJxqys/362tjgVwhXBFOJS/P+yCROKImNNbbAYhkJ000AKQRir9TgwaQAA9pxTDDdv+r4AAAAASUVORK5CYII=",
+       combat_1: LI,
+       cow: gI,
+       craft: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPklEQVR4nGNgIAH8JxIz/L+2JA2Mp6VZYGUzwBSCBPFhBphCYq0GKy7w0kARwCGGIgjHhBTiNxHdLTjECAMAZEReU1MzQpcAAAAASUVORK5CYII=",
+       dungeons: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQUlEQVR4nGNgIBP8R8NYwf++KbPhOKewHKtiuAJ5KT0wBinEphis6L+1AVwhiA0Sw6oQpgiGKVdIjBvBinFg0gAAOOVdfOFyr7kAAAAASUVORK5CYII=",
+       emberwatch: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATElEQVR4nGNgoAD8h2L8Cv6/8f//t4PlPy4N/48c2A2WACm6bMIEZk/q68NQDFYIwyAFIJybmYnbVJCJ+BTBFRIyjSSFcJ8TE0Q4AQDqiVfWwMcDkgAAAABJRU5ErkJggg==",
+       enemy: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAU0lEQVR4nGNgIBP8R8NYwf///W3/n3r4wjEDFsUYikB4s4o2hmKwhDY3L1wRiI1ToQgLK1whiI1TIQjnCYqBMUgRNoVgxSAJmCIQjdfnxAQPXgAAraZYPXKBMfkAAAAASUVORK5CYII=",
+       farm: iI(29878),
+       farming_1: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAR0lEQVR4nGNgoAD8h2K84P+nbP//87SU8Cr+D1J0w1H///9LXjgV/4cpQsbYFIMlPjw+hILxKqyJMv8fbK1EuUKwYhyYNAAAbaVgzAUMTa8AAAAASUVORK5CYII=",
+       fishing: pI,
+       fishing_1: pI,
+ ... (69 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L4634-L4655` → after: `L400-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L400-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/214.js#L400-L402) · [Before (L4634-L4655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/214.js#L4634-L4655)

```diff
-     function KD(DD, JD, FD) {
-       return {
-         meshItemName: `INTERNAL_MESH_${DD}`,
-         physicsState: {
-           type: kD.s.CAR,
-           tier: JD
-         },
-         validBlockIds: "solidBlocks",
-         meshSize: 4,
-         placeSound: null,
-         seats: [{
-           role: "driver",
-           localOffset: [0, .25, -.2]
-         }],
-         settings: {
-           effect: {
- ... (6 more removed lines; see GitHub link above)
+     function ZI(II, JI) {
+       const iI = document.createElement("img");
+       return iI.className = JI, iI.src = II, iI.alt = "", iI.draggable = !1, iI
```

#### 39. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L4866-L4872` → after: `L405-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L405-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/214.js#L405-L406) · [Before (L4866-L4872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/214.js#L4866-L4872)

```diff
-     function aD(DD, JD) {
-       const FD = DD.validBlockIds;
-       if (Array.isArray(FD)) return FD.includes(JD) || JD === TD && FD.includes(ZD);
-       if (JD === bD) return !1;
-       if ("solidBlocks" === FD) return !0 !== sD.h[JD].st;
-       if ("solidBlocksOrFluid" === FD) return !0;
-       throw new Error(`Unsupported validBlockIds for ${JD}: ${JSON.stringify(FD)}`)
+     function KI(II) {
+       return Object.hasOwn(hI, II) || II.startsWith("npc_")
```

#### 40. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L4998` → after: `L411-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L411-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/214.js#L411-L416) · [Before (L4998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/214.js#L4998)

```diff
-       return null === DD || void 0 === DD ? null : null !== (JD = HD[DD]) && void 0 !== JD ? JD : null
+       const iI = null !== (JI = hI[II]) && void 0 !== JI ? JI : II.startsWith("npc_") ? EI : PI;
+       if ("portal" !== II) return ZI(iI, "SkyblockMapIcon");
+       const pI = document.createElement("span");
+       pI.className = "SkyblockMapIcon Portal";
+       const rI = document.createElement("span");
+       return rI.className = "SkyblockMapIconTint", rI.style.maskImage = rI.style.webkitMaskImage = `url("${xI}")`, pI.append(ZI(iI, "SkyblockMapIconLayer"), rI, ZI(xI, "SkyblockMapIconLayer SkyblockMapIconShade")), pI
```

#### 41. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L5000-L5038` → after: `L418-L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L418-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/214.js#L418-L424) · [Before (L5000-L5038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/214.js#L5000-L5038)

```diff
-     const gD = {
-         meshAttachment: {
-           size: 3,
-           offset: [0, .72, .3],
-           rotation: [-Math.PI / 2, Math.PI, Math.PI]
-         }
-       },
-       vD = {
-         "Wood Hang Glider": {
-           ...gD,
-           physicsState: {
-             type: kD.s.GLIDER,
-             tier: kD.o.WOOD
-           }
-         },
-         "Iron Hang Glider": {
- ... (23 more removed lines; see GitHub link above)
+   },
+   67250: (II, JI, iI) => {
+     iI.d(JI, {
+       c: () => mI
+     });
+     var pI = iI(5767),
+       rI = iI(1566);
```

#### 42. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L5040-L5043` → after: `L426-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L426-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/214.js#L426-L437) · [Before (L5040-L5043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/214.js#L5040-L5043)

```diff
-     function OD(DD) {
-       return DD === kD.s.DEFAULT || function(DD) {
-         return PD.has(DD) || lD.has(DD)
-       }(DD)
+     function mI(II, JI, iI) {
+       const {
+         t: mI
+       } = (0, rI.D)();
+       (0, pI.c)(15e3, iI);
+       const EI = Math.ceil((JI - Date.now()) / 6e4);
+       return EI <= 0 ? mI(II.rotatesSoon) : EI < 60 ? mI(II.rotatesMinutes, {
+         minutes: String(EI)
+       }) : mI(II.rotatesHours, {
+         hours: String(Math.floor(EI / 60)),
+         minutes: String(EI % 60)
+       })
```

#### 43. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L5046-L5047` → after: `L446-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L446-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/214.js#L446-L447) · [Before (L5046-L5047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/214.js#L5046-L5047)

```diff
-     function QD(DD) {
-       return !OD(DD) && DD !== kD.s.SLEEPING
+     function rI(II, JI) {
+       II.playSound(JI, (0, pI.f)("rpgHandleSmallLeather"), 1, 1), II.playSound(JI, "chestOpen", .6, 1)
```

#### 44. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L5050` → after: `L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/214.js#L450) · [Before (L5050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/214.js#L5050)

```diff
-   45439: (DD, JD, FD) => {
+   67199: (II, JI, iI) => {
```

#### 45. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L5052-L5055` → after: `L452-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L452-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/214.js#L452-L533) · [Before (L5052-L5055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/214.js#L5052-L5055)

```diff
-       e: () => UD,
-       h: () => xD,
-       k: () => sD,
-       o: () => dD
+       b: () => gI
+     });
+     var pI = iI(66),
+       rI = iI(67191);
+     const mI = 4,
+       EI = .0015;
+ 
+     function gI(II, JI, iI, gI) {
+       const [wI, MI] = (0, pI.useState)(rI.g);
+       (0, pI.useEffect)((() => {
+         MI(rI.g)
+       }), [iI]), (0, pI.useEffect)((() => {
+         const iI = II.current;
+         if (!JI || !iI) return;
+         const pI = () => (0, rI.k)(iI.clientWidth, iI.clientHeight, gI),
+           wI = II => {
+ ... (66 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L5057-L5059` → after: `L535-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L535-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/214.js#L535-L715) · [Before (L5057-L5059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/214.js#L5057-L5059)

```diff
-     var kD = FD(430);
-     const sD = ["Snowball", "Snowball Launcher", "Pebble", "Reinforced Pebble", "Ball", "Reinforced Ball", "Mango", "Moonstone Orb", ...FD(719).n.map((DD => `${DD} Spawn Orb`)), "Fireball", "RPG", "Obby RPG", "Super RPG", "Grenade Launcher", "Iceball", "Bouncy Bomb", "Coconut", " … [truncated]
-       UD = ["Obby RPG"];
+     const pI = [{
+       threshold: 10n ** 180n,
+       suffix: "NoQig"
+     }, {
+       threshold: 10n ** 177n,
+       suffix: "OcQig"
+     }, {
+       threshold: 10n ** 174n,
+       suffix: "SpQig"
+     }, {
+       threshold: 10n ** 171n,
+       suffix: "SQig"
+     }, {
+       threshold: 10n ** 168n,
+       suffix: "QiQig"
+     }, {
+ ... (165 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L5062-L5068` → after: `L718-L753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L718-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/214.js#L718-L753) · [Before (L5062-L5068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/214.js#L5062-L5068)

```diff
-       const JD = DD.indexOf("|");
-       return -1 === JD ? {
-         item: DD,
-         clientPredictedThrower: null
-       } : {
-         item: DD.slice(0, JD),
-         clientPredictedThrower: DD.slice(JD + 1)
+       let JI, iI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
+       if ("number" === typeof II) {
+         if (!Number.isFinite(II)) return "0";
+         if (Math.abs(II) < 100) {
+           const JI = II < 0 ? "-" : "",
+             iI = Math.abs(II);
+           return iI >= 10 ? `${JI}${iI.toFixed(1).replace(/\.0$/,"")}` : `${JI}${iI.toFixed(2).replace(/\.?0+$/,"")}`
+         }
+         JI = BigInt(Math.floor(II))
+       } else JI = II;
+       const rI = JI < 0n ? -JI : JI,
+         mI = JI < 0n ? "-" : "",
+         EI = rI.toString();
+       if (EI.length <= iI) return `${mI}${EI}`;
+       const gI = 3 * Math.floor((EI.length - 1) / 3);
+       if (gI < 3) return `${mI}${EI}`;
+ ... (20 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L5071` → after: `L777-L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L777-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/214.js#L777-L806) · [Before (L5071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/214.js#L5071)

```diff
-     const dD = [...sD, "Arrow", "Arrow of Speed", "Arrow of Slowness", "Arrow of Poison", "Arrow of Weakness", "Arrow of Knockback", "Arrow of Strength", "Arrow of Defense", "Arrow of Invisibility", "Arrow of Jumping", "Arrow of Milk", "Arrow of Instant Damage", "Arrow of Regener … [truncated]
+   },
+   22139: II => {
+     II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAFT2lUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4KPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iWE1QIENvcmUgNS41LjAiPgog … [truncated]
+   },
+   24282: II => {
+     II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAABgWlDQ1BzUkdCIElFQzYxOTY2LTIuMQAAKJF1kc8rRFEUxz9miMYIsbCweGlYDflREymLmRgKizHKYPPmmTejZsbrvZFkq2wVJTZ+LfgL2CprpYiUbFkTG/ScZ6Zmkjm3c8/nfu89p3vPBVc0rWWsym7IZHNmJBxUZmKzSvUzNbTSyCAeVbOMiamRKGXt444K … [truncated]
+   },
+   26608: II => {
+     II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGtJREFUGJVjYKAC+A/FDAwMDAxMuBR9fr6D4esduAasCv9/fr6D4cX7yyiC6Ar/f36+g4GBgYFBQlAXp0K4InTTGBgYGBjRrYOZxPTVg4FbBUUNROHXO6iYgYHhv3eYEHafImMXfz6siggCADC+M1RlDaxOAAAAAElFTkSuQmCC"
+   },
+   28169: II => {
+     II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAE9JREFUGJVjYCASMKLx/+OSR1b4/z9PMqqqL3OxGcbwHxl3MXj9/8+T/B+LLQgNNVHm/6E24FT4f2qRG9xUXAqRFTHgUoiuCNnNWD1COQAAFWcvZJ927BwAAAAASUVORK5CYII="
+   },
+   29856: II => {
+     II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAH1JREFUGJVjYKAC+A/FDAwMDAxMuBSdyDdkWLzBGKYBq8L/J+wNGR4se4IiiK7w/wl7QwYGBgYGBS0ZnArhih5cQzUNWeH/E/mGcAUKWjIMtwuZGGIDzjIwMDAwwgkGBob/UIfDQWzAWQbvMCHGraveYXoCGbv482HxJxEAAJssJtLE … [truncated]
+   },
+ ... (14 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/215.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/215.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17)

#### 1. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/215.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/215.js#L2)

```diff
- export const ids = [215, 293];
+ export const ids = [215];
```

#### 2. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L4-L5` → after: `L4-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L4-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/215.js#L4-L118) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/215.js#L4-L5)

```diff
-   41665: (DD, JD, FD) => {
-     FD.d(JD, {
+   42458: (II, JI, iI) => {
+     iI.d(JI, {
+       d: () => LI,
+       f: () => HI,
+       i: () => eI,
+       l: () => hI,
+       p: () => kI,
+       s: () => qI,
+       v: () => XI
+     });
+     var pI = iI(39038),
+       rI = iI(4411),
+       mI = iI(4420),
+       EI = iI(12267),
+       gI = iI(2002),
+       wI = iI(6727),
+ ... (99 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L8-L151` → after: `L121-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L121-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/215.js#L121-L272) · [Before (L8-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/215.js#L8-L151)

```diff
-       l: () => hD
-     });
-     var kD = FD(1319),
-       sD = FD.n(kD),
-       UD = FD(4316),
-       xD = FD(12639),
-       dD = FD(41676),
-       uD = FD(1447),
-       pD = FD(12636),
-       zD = FD(41669),
-       jD = FD(1349);
- 
-     function tD(DD) {
-       let {
-         achievementKey: JD,
-         unlockedAt: FD
- ... (128 more removed lines; see GitHub link above)
+       l: () => LI,
+       n: () => wI,
+       p: () => MI,
+       q: () => uI,
+       s: () => xI,
+       u: () => qI,
+       v: () => hI,
+       x: () => ZI
+     });
+     var pI = iI(66),
+       rI = iI(5109),
+       mI = iI(4523),
+       EI = iI(19),
+       gI = iI(6708);
+     const wI = 8,
+       MI = "InGameHeaderContainer",
+ ... (136 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L153` → after: `L274-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L274-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/215.js#L274-L275) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/215.js#L153)

```diff
-           count: JD.inGames.toLocaleString(zD)
+           cycle: II,
+           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
```

#### 5. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L155-L158` → after: `L277-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L277-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/215.js#L277-L283) · [Before (L155-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/215.js#L155-L158)

```diff
-         hD = null === JD.inGameScope ? uD(eD ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", DD) : uD(eD ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
-           ...DD,
-           game: (0, xD.u)(uD, JD.inGameScope)
-         })
+         return pI = JI, () => {
+           pI === JI && (pI = null)
+         }
+       },
+       mI = () => {
+         var II;
+         return null !== (II = pI) && void 0 !== II && II.canCycle() ? pI.cycle : null
```

#### 6. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L160-L184` → after: `L285-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L285-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/215.js#L285-L289) · [Before (L160-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/215.js#L160-L184)

```diff
-       return (0, dD.jsxs)("div", {
-         className: "PlayerProfileAchievementsClaim",
-         children: [tD > 0 && (0, dD.jsx)(sD.q, {
-           className: "PlayerProfileAchievementsClaimButton",
-           disabled: jD.claiming,
-           onClick: () => {
-             jD.send((() => FD(JD.keys)))
-           },
-           children: [1 === tD ? uD("achievements:profileClaimOne") : uD("achievements:profileClaimMany", {
-             count: tD.toLocaleString(zD)
-           }), ...null === yD ? [] : [yD]].join(" \xb7 ")
-         }), jD.failed && (0, dD.jsx)("span", {
-           className: "PlayerProfileAchievementsNote",
-           children: uD("achievements:claimFailed")
-         }), null !== hD && (0, dD.jsx)("span", {
-           className: "PlayerProfileAchievementsNote",
- ... (9 more removed lines; see GitHub link above)
+   },
+   66766: (II, JI, iI) => {
+     iI.d(JI, {
+       b: () => wI,
+       c: () => EI,
```

#### 7. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L186-L204` → after: `L291-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L291-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/215.js#L291-L368) · [Before (L186-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/215.js#L186-L204)

```diff
-       j: () => pD,
-       m: () => xD,
-       n: () => dD
-     });
-     var kD = FD(12639),
-       sD = FD(4323),
-       UD = FD(4316);
- 
-     function xD(DD) {
-       return DD.achRecent.length > 0 || DD.achSets.some((DD => DD.achUnlocked > 0))
-     }
- 
-     function dD(DD, JD) {
-       var FD;
-       return JD || (null !== (FD = DD.achXp) && void 0 !== FD ? FD : 0) > 0 || xD(DD)
-     }
- ... (3 more removed lines; see GitHub link above)
+       k: () => MI,
+       l: () => xI,
+       p: () => kI,
+       q: () => uI
+     });
+     const pI = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
+       rI = [0, 1, 2, 0, 2, 3],
+       mI = [4, 5];
+ 
+     function EI(II, JI, iI, pI, rI) {
+       for (let EI = 0; EI < 6; EI++) mI.includes(EI) === rI && eI(II, JI, iI, pI, EI)
+     }
+ 
+     function gI(II, JI, iI, pI) {
+       for (let rI = 0; rI < 6; rI++) eI(II, JI, iI, pI, rI)
+     }
+ ... (62 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L207-L287` → after: `L371-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L371-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/215.js#L371-L395) · [Before (L207-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/215.js#L207-L287)

```diff
-       let dD = 0;
-       for (const kD of DD) {
-         const DD = JD.getDefinition(kD);
-         DD && (JD.isClaimableIn(kD, []) ? (FD.push(kD), dD += (0, sD.Q)(DD)) : xD.push((0, UD.j)(kD).scope))
-       }
-       if (0 === FD.length && 0 === xD.length) return null;
-       const uD = new Set(xD);
-       return {
-         keys: FD,
-         xp: dD,
-         inGames: xD.length,
-         inGameScope: 1 === uD.size ? [...uD][0] : null
-       }
-     }
- 
-     function pD(DD) {
- ... (65 more removed lines; see GitHub link above)
+       for (const [EI, wI, MI, uI, xI, kI] of JI) gI(rI, mI, [uI + .5, xI + .5, kI + .5], [EI, wI, MI]);
+       return II.createGameMesh({
+         positions: rI,
+         indices: mI
+       }, iI, pI)
+     }
+ 
+     function eI(II, JI, iI, mI, EI) {
+       let [gI, wI, MI] = iI, [uI, xI, kI] = mI;
+       const eI = II.length / 3;
+       for (let rI = 4 * EI; rI < 4 * EI + 4; rI++) II.push(pI[3 * rI] * uI / 2 + gI, pI[3 * rI + 1] * xI / 2 + wI, pI[3 * rI + 2] * kI / 2 + MI);
+       for (const pI of rI) JI.push(eI + pI)
+     }
+   },
+   66913: (II, JI, iI) => {
+     iI.d(JI, {
+ ... (9 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L289-L546` → after: `L397-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L397-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/215.js#L397-L432) · [Before (L289-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/215.js#L289-L546)

```diff
-       return (0, yD.jsxs)("div", {
-         className: "PlayerAchievementsCabinet",
-         children: [(0, yD.jsx)(tD.c, {
-           children: dD("achievements:playerAchievements", {
-             name: JD
-           })
-         }), rD && (0, yD.jsx)("div", {
-           className: "PlayerAchievementsCabinetLevel",
-           children: (0, yD.jsx)(xD.e, {
-             level: rD.level
-           })
-         }), "loading" === FD.status && (0, yD.jsx)("div", {
-           className: "PlayerAchievementsCabinetLoading"
-         }), ("failed" === FD.status || eD && !rD) && (0, yD.jsx)("div", {
-           className: "PlayerAchievementsCabinetNote",
-           children: dD("achievements:loadFailed")
- ... (242 more removed lines; see GitHub link above)
+ 
+     function gI(II, JI, iI, gI, wI, MI) {
+       let [uI, xI, kI] = gI;
+       const eI = (uI + .5 - iI[0]) ** 2 + (xI - iI[1]) ** 2 + (kI + .5 - iI[2]) ** 2;
+       let PI = null;
+       eI <= MI ** 2 && (mI[0] = uI + .5, mI[1] = xI + wI, mI[2] = kI + .5, PI = JI.projectWorldPosToViewport(mI));
+       const DI = null !== PI && PI.x > -rI && PI.x < 100 + rI && PI.y > -rI && PI.y < 100 + rI;
+       return (0, pI.g)(II, !DI), DI ? (EI.x = PI.x, EI.y = PI.y, EI.distSq = eI, EI) : null
+     }
+   },
+   66908: (II, JI, iI) => {
+     iI.d(JI, {
+       c: () => EI,
+       g: () => mI
+     });
+     const pI = new WeakMap;
+ ... (20 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/216.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/216.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc)

#### 1. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L4-L10` → after: `L4-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L4-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/216.js#L4-L19) · [Before (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/216.js#L4-L10)

```diff
-   12263: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       default: () => KJ
-     });
-     var kD = FD(1952),
-       sD = FD(18),
-       UD = FD(6969),
+   42458: (II, JI, iI) => {
+     iI.d(JI, {
+       d: () => LI,
+       f: () => HI,
+       i: () => eI,
+       l: () => hI,
+       p: () => kI,
+       s: () => qI,
+       v: () => XI
+     });
+     var pI = iI(39038),
+       rI = iI(4411),
+       mI = iI(4420),
+       EI = iI(12267),
+       gI = iI(2002),
+       wI = iI(6727),
```

#### 2. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L12-L49` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/216.js#L21-L22) · [Before (L12-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/216.js#L12-L49)

```diff
-       dD = FD(1855);
-     var uD = FD(2711),
-       pD = FD(1942),
-       zD = FD(1748),
-       jD = FD(1447),
-       tD = FD(12268),
-       eD = FD(12274),
-       yD = FD(12279),
-       hD = FD(3095),
-       rD = FD(708),
-       GD = FD(1393),
-       BD = FD(1442),
-       LD = FD(22),
-       SD = FD(1490),
-       fD = FD(2481),
-       nD = FD(105),
- ... (22 more removed lines; see GitHub link above)
+       uI = iI(88),
+       xI = iI(1453);
```

#### 3. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L52-L80` → after: `L25-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L25-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/216.js#L25-L87) · [Before (L52-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/216.js#L52-L80)

```diff
-       (0, xD.useEffect)((() => {
-         vD.f.skipPlayWait()
-       }), [])
-     }
- 
-     function OD(DD) {
-       let {
-         onApply: JD,
-         onSkip: FD
-       } = DD;
-       const {
-         t: kD
-       } = (0, jD.I)();
-       return lD(), (0, PD.jsx)(oD.g, {
-         icon: "download",
-         title: "customTexturePack:downloadTitle",
- ... (13 more removed lines; see GitHub link above)
+       var II;
+       return (0, gI.h)(rI.d, (0, rI.C)()), (0, xI.jsx)(xI.Fragment, {
+         children: null === (II = (0, rI.C)()) || void 0 === II ? void 0 : II.content
+       })
+     }
+ 
+     function eI(II) {
+       var JI;
+       let {
+         show: iI
+       } = II;
+       (0, gI.h)(rI.d, (0, rI.C)());
+       const wI = null === (JI = (0, rI.C)()) || void 0 === JI ? void 0 : JI.menu;
+       return (0, MI.useEffect)((() => {
+         var II;
+         iI || (null === wI || void 0 === wI || null === (II = wI.onClose) || void 0 === II || II.call(wI), (0, mI.q)())
+ ... (47 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L82-L547` → after: `L89-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L89-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/216.js#L89-L90) · [Before (L82-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/216.js#L82-L547)

```diff
-         cancel: {
-           text: "customTexturePack:skip",
-           onClick: FD
-         }
-       })
-     }
- 
-     function QD(DD) {
-       let {
-         onRetry: JD,
-         onSkip: FD
-       } = DD;
-       return lD(), (0, PD.jsx)(oD.g, {
-         icon: "face-worried",
-         title: "customTexturePack:errorTitle",
-         subtitle: "customTexturePack:checkFailed",
- ... (450 more removed lines; see GitHub link above)
+         children: (0, xI.jsx)(LI, {
+           placement: "topCentre"
```

#### 5. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L597` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/216.js#L95) · [Before (L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/216.js#L597)

```diff
-   12279: (DD, JD, FD) => {
+   39038: (II, JI, iI) => {
```

#### 6. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L602-L682` → after: `L99-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L99-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/216.js#L99-L111) · [Before (L602-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/216.js#L602-L682)

```diff
-     var kD = FD(708),
-       sD = FD(870),
-       UD = FD(734),
-       xD = FD(1299),
-       dD = FD(409),
-       uD = FD(2711),
-       pD = FD(3109),
-       zD = FD(1927),
-       jD = FD(1748),
-       tD = FD(1393),
-       eD = FD(12274),
-       yD = FD(1942),
-       hD = FD(1968);
- 
-     function rD(DD, JD) {
-       const FD = !0 === JD.debugResult.gameRefused,
- ... (65 more removed lines; see GitHub link above)
+     var pI = iI(7082),
+       rI = iI(7064);
+ 
+     function mI(II) {
+       let {
+         children: JI,
+         showing: iI,
+         globallyUniqueKey: mI,
+         alwaysMountChildren: EI = !1,
+         doGameplayStartStopOnShow: gI = !0,
+         keepsMovement: wI = !1
+       } = II;
+       return (0, rI.e)(!0, iI, mI, wI), (0, pI.b)(gI, iI), iI || EI ? JI : null
```

#### 7. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L685` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/216.js#L114) · [Before (L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/216.js#L685)

```diff
-   12284: (DD, JD, FD) => {
+   12267: (II, JI, iI) => {
```

#### 8. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L688-L857` → after: `L117-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L117-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/216.js#L117-L126) · [Before (L688-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/216.js#L688-L857)

```diff
-       i: () => yD,
-       k: () => eD,
-       l: () => tD
-     });
-     const kD = {
-       reason: "matchNotKept"
-     };
-     const sD = "replays/m/",
-       UD = "A-Za-z0-9_",
-       xD = new RegExp(`^${sD.replace(/\//g,"\\/")}\\d{8}\\/[${UD}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
-     var dD = FD(708),
-       uD = FD(1927),
-       pD = FD(121),
-       zD = FD(1393),
-       jD = FD(12289);
- 
- ... (154 more removed lines; see GitHub link above)
+       g: () => rI
+     });
+     let pI = null;
+     const rI = function(II) {
+         const JI = {
+           cycle: II,
+           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
+         };
+         return pI = JI, () => {
+           pI === JI && (pI = null)
```

#### 9. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L860-L878` → after: `L129-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L129-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/216.js#L129-L132) · [Before (L860-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/216.js#L860-L878)

```diff
-       dD = new Set(Object.values(xD).filter((DD => "Error" === DD.type)).map((DD => DD.text)));
- 
-     function uD(DD) {
-       return DD instanceof Error && dD.has(DD.message) ? DD.message : void 0
-     }
- 
-     function pD(DD) {
-       kD.h.zj("hideBottomMessage", DD.text)
-     }
- 
-     function zD(DD) {
-       var JD;
-       const FD = null !== (JD = DD.timeoutMs) && void 0 !== JD ? JD : "Error" === DD.type ? sD : UD;
-       kD.h.zj("showBottomMessage", {
-         message: DD.text,
-         timeoutLength: FD,
- ... (3 more removed lines; see GitHub link above)
+       mI = () => {
+         var II;
+         return null !== (II = pI) && void 0 !== II && II.canCycle() ? pI.cycle : null
+       }
```

#### 10. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L880-L1010` → after: `L134-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L134-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/216.js#L134-L250) · [Before (L880-L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/216.js#L880-L1010)

```diff
-   12321: (DD, JD, FD) => {
-     FD.d(JD, {
-       d: () => uD,
-       e: () => xD,
-       i: () => dD,
-       k: () => UD
-     });
-     let kD = Promise.resolve(),
-       sD = !1;
- 
-     function UD(DD) {
-       kD = DD, sD = !1;
-       const JD = () => {
-         kD === DD && (sD = !1)
-       };
-       DD.then(JD, JD)
- ... (115 more removed lines; see GitHub link above)
+   69275: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       Smp2OnboardingUi: () => LI
+     });
+     var pI = iI(66),
+       rI = iI(1427),
+       mI = iI.n(rI),
+       EI = iI(66950),
+       gI = iI(19),
+       wI = iI(42458),
+       MI = iI(4096),
+       uI = iI(2821),
+       xI = iI(1639),
+       kI = iI(5438),
+       eI = iI(1429),
+       PI = iI(66948),
+ ... (101 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/217.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/217.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0)

#### 1. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L4-L5` → after: `L4-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L4-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/217.js#L4-L98) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/217.js#L4-L5)

```diff
-   12303: (DD, JD, FD) => {
-     FD.d(JD, {
+   42458: (II, JI, iI) => {
+     iI.d(JI, {
+       d: () => LI,
+       f: () => HI,
+       i: () => eI,
+       l: () => hI,
+       p: () => kI,
+       s: () => qI,
+       v: () => XI
+     });
+     var pI = iI(39038),
+       rI = iI(4411),
+       mI = iI(4420),
+       EI = iI(12267),
+       gI = iI(2002),
+       wI = iI(6727),
+ ... (79 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L9-L13` → after: `L297-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L297-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/217.js#L297-L309) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/217.js#L9-L13)

```diff
-     var kD = FD(861),
-       sD = FD(2176);
-     class UD {
-       constructor() {
-         this.marks = new Map, this.asks = new Map, this.fromTap = !1
+     let pI = null;
+     const rI = function(II) {
+         const JI = {
+           cycle: II,
+           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
+         };
+         return pI = JI, () => {
+           pI === JI && (pI = null)
+         }
+       },
+       mI = () => {
+         var II;
+         return null !== (II = pI) && void 0 !== II && II.canCycle() ? pI.cycle : null
```

#### 3. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L15-L24` → after: `L311-L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L311-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/217.js#L311-L399) · [Before (L15-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/217.js#L15-L24)

```diff
-       mark(DD) {
-         let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
-         this.marks.has(DD) || this.marks.set(DD, JD)
-       }
-       markAnswer(DD, JD) {
-         this.mark("ahead" === DD ? "phase_ahead_answered" : "phase_own_answered", JD.at);
-         const FD = "ahead" === DD ? "phase_ahead_arrived" : "phase_own_arrived";
-         void 0 === JD.askedAt || this.asks.has(FD) || this.asks.set(FD, {
-           sentAtMs: JD.askedAt,
-           readAtMs: JD.at
+   },
+   66827: (II, JI, iI) => {
+     iI.d(JI, {
+       b: () => rI
+     });
+     const pI = 1e3;
+ 
+     function rI(II, JI) {
+       const iI = performance.now() + II;
+       return 0 !== JI && Math.abs(iI - JI) < pI ? JI : iI
+     }
+   },
+   66832: (II, JI, iI) => {
+     iI.d(JI, {
+       e: () => EI
+     });
+ ... (73 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L26-L37` → after: `L401-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L401-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/217.js#L401-L606) · [Before (L26-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/217.js#L26-L37)

```diff
-       }
-       arrivals() {
-         return kD.S.flatMap((DD => {
-           const JD = this.asks.get(DD),
-             FD = void 0 === JD ? void 0 : (0, sD.c)(JD.sentAtMs, JD.readAtMs);
-           return void 0 === FD ? [] : [
-             [DD, FD]
-           ]
-         }))
-       }
-       marked() {
-         return kD.S.flatMap((DD => {
+       })
+     }
+ 
+     function HI(II) {
+       let {
+         waiting: JI,
+         waitingFor: iI,
+         startsAt: pI,
+         lead: rI
+       } = II;
+       const {
+         t: EI
+       } = (0, eI.D)(), wI = (0, uI.i)(JI ? 0 : pI);
+       return (0, DI.jsxs)(gI.d, {
+         level: 3,
+         surface: "hud",
+ ... (190 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L39-L124` → after: `L608-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L608-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/217.js#L608-L649) · [Before (L39-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/217.js#L39-L124)

```diff
-           const FD = null !== (JD = this.marks.get(DD)) && void 0 !== JD ? JD : xD.marks.get(DD);
-           return void 0 === FD ? [] : [
-             [DD, FD]
-           ]
-         }))
-       }
-     }
-     const xD = new UD;
- 
-     function dD(DD) {
-       xD.mark(DD)
-     }
-   },
-   12295: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       importClientLoad: () => eD,
- ... (70 more removed lines; see GitHub link above)
+           (() => {
+             const II = [rI.i, ...void 0 === MI ? [] : [MI]].map((II => document.querySelector(II))).filter((II => null !== II));
+             kI = (0, rI.u)(xI, kI, II)
+           })();
+           const iI = II.getBoundingClientRect(),
+             mI = gI(iI);
+           if (null === (JI = wI.current) || void 0 === JI || JI.call(wI, mI ? {
+               part: mI,
+               rect: iI
+             } : null), !mI) return void uI(null);
+           const eI = pI * (0, EI.getRemInPx)(),
+             PI = mI.getBoundingClientRect().top - parseFloat(getComputedStyle(mI).marginTop);
+           uI(Math.max(Math.ceil(eI), Math.ceil(iI.bottom + rI.n - PI)))
+         };
+         eI(), window.addEventListener("resize", eI);
+         const PI = setInterval(eI, rI.c);
+ ... (26 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/218.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/218.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b)

#### 1. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/218.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/218.js#L2)

```diff
- export const ids = [217, 218];
+ export const ids = [218];
```

#### 2. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/218.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/218.js#L4)

```diff
-   12303: (DD, JD, FD) => {
+   12340: (II, JI, iI) => {
```

#### 3. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/218.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/218.js#L6-L7)

```diff
-       c: () => UD,
-       g: () => dD
+       c: () => EI
```

#### 4. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L9-L46` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/218.js#L8-L10) · [Before (L9-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/218.js#L9-L46)

```diff
-     var kD = FD(861),
-       sD = FD(2176);
-     class UD {
-       constructor() {
-         this.marks = new Map, this.asks = new Map, this.fromTap = !1
-       }
-       mark(DD) {
-         let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
-         this.marks.has(DD) || this.marks.set(DD, JD)
-       }
-       markAnswer(DD, JD) {
-         this.mark("ahead" === DD ? "phase_ahead_answered" : "phase_own_answered", JD.at);
-         const FD = "ahead" === DD ? "phase_ahead_arrived" : "phase_own_arrived";
-         void 0 === JD.askedAt || this.asks.has(FD) || this.asks.set(FD, {
-           sentAtMs: JD.askedAt,
-           readAtMs: JD.at
- ... (22 more removed lines; see GitHub link above)
+     var pI = iI(12343),
+       rI = iI(784),
+       mI = iI(870);
```

#### 5. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L49` → after: `L13-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L13-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/218.js#L13-L22) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/218.js#L49)

```diff
-       xD.mark(DD)
+       var JI, iI;
+       if ((0, rI.G)(II)) return !0;
+       const EI = null !== (JI = null === (iI = mI.siteUsedData[mI.siteUsed]) || void 0 === iI ? void 0 : iI.adConfig.showRewardedAds) && void 0 !== JI && JI;
+       for (const rI in II) {
+         const JI = II[rI];
+         if (null !== JI && void 0 !== JI && JI.items)
+           for (const II in JI.items)
+             if ((0, pI.j)(JI.items[II], EI)) return !1
+       }
+       return !0
```

#### 6. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L52-L58` → after: `L25-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L25-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/218.js#L25-L29) · [Before (L52-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/218.js#L52-L58)

```diff
-   12315: (DD, JD, FD) => {
-     FD.d(JD, {
-       c: () => pD,
-       e: () => UD,
-       g: () => dD,
-       k: () => xD,
-       o: () => uD
+   66605: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       getClientGameLeaderboardKey: () => pI.t,
+       getClientGameMapKey: () => pI.v,
+       shopIsEmpty: () => rI.c
```

#### 7. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L60-L62` → after: `L31-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L31-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/218.js#L31-L34) · [Before (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/218.js#L60-L62)

```diff
-     let kD = null,
-       sD = 0;
- 
+     var pI = iI(4411),
+       rI = iI(12340)
+   },
+   12343: (II, JI, iI) => {
```

#### 8. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L64` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/218.js#L36) · [Before (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/218.js#L64)

```diff
-       return `${JD}\n${null!==DD&&void 0!==DD?DD:""}`
+       return !II.hidden && (JI || !II.isRewardedAd)
```

#### 9. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L68-L214` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/218.js#L40) · [Before (L68-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/218.js#L68-L214)

```diff
-       null === DD && sD++, kD = DD
-     }
- 
-     function dD() {
-       return sD
-     }
- 
-     function uD(DD) {
-       const JD = kD;
-       return kD = null, null !== JD && JD.key === DD ? JD.settled : null
-     }
- 
-     function pD(DD, JD, FD, kD) {
-       let sD = !1;
-       const UD = () => {
-         null !== JD && !sD && kD() && (sD = !0, JD())
- ... (131 more removed lines; see GitHub link above)
+       return "object" === typeof II ? II.option : II
```

#### 10. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L218-L223` → after: `L44-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L44-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/218.js#L44-L50) · [Before (L218-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/218.js#L218-L223)

```diff
-       return sD.d.errorWithCode(DD, kD.g.REQUEST_TO_MATCHMAKING, {
-         severity: "low",
-         ...void 0 !== JD && Number.isFinite(JD) ? {
-           retryAfterMs: JD
-         } : {}
-       })
+       var iI;
+       if ("dropdown" === (null === (iI = II.userInput) || void 0 === iI ? void 0 : iI.type) && "object" === typeof II.userInput.dropdownOptions[0]) {
+         for (const iI of II.userInput.dropdownOptions)
+           if (rI(iI) === JI) return "object" === typeof iI ? iI.cost : II.cost;
+         console.error("Didn't find matching option for dropdown item. Item:", II, "input:", JI)
+       }
+       return II.cost
```

#### 11. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L226-L230` → after: `L53-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L53-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/218.js#L53-L56) · [Before (L226-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/218.js#L226-L230)

```diff
-     function pD(DD) {
-       return sD.d.errorWithCode(String(DD), kD.g.REQUEST_TO_MATCHMAKING, {
-         error: DD,
-         severity: "medium"
-       })
+     function EI(II, JI, iI) {
+       var pI;
+       const rI = null !== (pI = iI.excludedPlayers) && void 0 !== pI ? pI : [JI];
+       return II.filter((II => !rI.includes(II)))
```

#### 12. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L232-L299` → after: `L58-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L58-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/218.js#L58-L63) · [Before (L232-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/218.js#L232-L299)

```diff
-     const zD = new WeakSet;
- 
-     function jD(DD) {
-       zD.add(DD)
-     }
-     class tD {
-       constructor(DD, JD) {
-         this.joinSignal = DD, this.onWaiting = JD, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, zD.has(DD) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
-       }
-       async waitToAskAgain(DD) {
-         let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-         if (this.joinSignal.aborted) return "left";
-         const FD = function(DD, JD) {
-             let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
-             const kD = Math.min(Math.max(DD * 2 ** JD, 2e3), 15e3);
-             return Math.round(kD * (.75 + .5 * FD()))
- ... (52 more removed lines; see GitHub link above)
+     iI.d(JI, {
+       d: () => mI,
+       f: () => rI,
+       g: () => EI,
+       j: () => pI
+     })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/219.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/219.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217)

#### 1. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L4` → after: `L4-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L4-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/219.js#L4-L335) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/219.js#L4)

```diff
-   12331: (DD, JD, FD) => {
+   46247: (II, JI, iI) => {
+     var pI = {
+       "./cape_cow_cream.png": 31724,
+       "./cape_cow_normal.png": 31733,
+       "./cape_creator_level1.png": 31742,
+       "./cape_creator_level2.png": 31749,
+       "./cape_creator_level3.png": 31758,
+       "./cape_gift.png": 31763,
+       "./cape_none.png": 31772,
+       "./cape_pig.png": 31780,
+       "./cape_sheep.png": 31782,
+       "./cape_super.png": 31784,
+       "./cape_super_inverted.png": 31791,
+       "./cape_youtuber.png": 31794
+     };
+ 
+ ... (316 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L6` → after: `L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/219.js#L337) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/219.js#L6)

```diff
-       pageBody: () => kD
+       openCharacterPreview: () => NJ
```

#### 3. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L8-L41` → after: `L339-L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L339-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/219.js#L339-L858) · [Before (L8-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/219.js#L8-L41)

```diff
-     const kD = {
-       whatIs: ["Protect your bed, destroy theirs. That's the whole idea of Bedwars, the team PvP strategy mode that's free to play online. Every team starts on its own floating island with a bed to protect. Collect resources, buy gear and team upgrades, then bridge across to the  … [truncated]
-       howToPlay: ["Play Bedwars Solos, Duos, Trios, 4v4, 4v4v4v4 or 1v1. Generators on your island drop Coal, Iron Bars and Diamond. Spend them at the Item Shop on blocks, weapons, armour and tools, or at the Upgrades shopkeeper on team upgrades like Protection, Damage, Feather F … [truncated]
-       features: ["Solos, Duos, Trios, 4v4v4v4 and 4v4", "Ranked Bedwars Lobby", "Team Upgrades: Protection, Damage, Feather Falling, Health Regeneration and Alarm", "Match Modifiers like Lucky Chaos, Weapon Roulette, Treasure Guardians and Specialists", "Dozens of Maps", "Leaderb … [truncated]
-       tips: ["Rush other teams' beds before they can upgrade their defences", "Split up attack and defence with your team", "Upgrade your gear in the shop before leaving your island", "Bridging backwards is faster than ez bridging", "Fight for the centre generators, because Diamo … [truncated]
-       similarGames: ["luckyBedwars", "skywars", "luckyTowers"],
-       faq: [{
-         question: "What is Bedwars?",
-         answer: "Bedwars is a team PvP strategy game where you protect your bed and destroy everyone else's. Bloxd's version adds team upgrades, match modifiers and a Ranked lobby."
-       }, {
-         question: "How do you win Bedwars?",
-         answer: "Be the last team standing. Destroy the other teams' beds so they can't respawn, then eliminate them before the arena shrinks."
-       }, {
-         question: "What happens after your bed is destroyed?",
-         answer: "You can't respawn. If you die after your bed is gone, you become a spectator."
-       }, {
- ... (18 more removed lines; see GitHub link above)
+     var pI = iI(45286),
+       rI = iI(3445),
+       mI = iI(756),
+       EI = iI(42152),
+       gI = iI(3371),
+       wI = iI(42159),
+       MI = iI(43428),
+       uI = iI(43726),
+       xI = iI(45233),
+       kI = iI(44021),
+       eI = iI(43910),
+       PI = iI(44014),
+       DI = iI(43918),
+       LI = iI(46182),
+       XI = iI(45254),
+       HI = iI(46142),
+ ... (504 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/220.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/220.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc)

#### 1. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L4-L32` → after: `L4-L5069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L4-L5069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/220.js#L4-L5069) · [Before (L4-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/220.js#L4-L32)

```diff
-   12335: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       pageBody: () => kD
-     });
-     const kD = {
-       whatIs: ["What if every sword, block and piece of armour came from a Lucky Block? Lucky Bedwars is the Bedwars mode where they do. Four teams of up to four players each get their own base and a bed to protect. Open Lucky Blocks for random weapons, armour, blocks and wild su … [truncated]
-       howToPlay: ["Before the match, your lobby votes on a map. You start with four Lucky Blocks. The first Basic Building and Basic Weapon blocks you open give you team wool and a weapon, so you're ready to go. Generators at your base and in the centre of the map keep the loot c … [truncated]
-       features: ["4 Teams of up to 4 Players", "Building, Weapon, Armour and Food Lucky Blocks in Basic, Rare and Super Rarities", "Evil Lucky Blocks with Nasty Surprises", "Wild Items: Lucky Bombs, Swap Orbs, Fireballs, Iceballs, Toxin Balls and Void Nets", "Random Events: Blood … [truncated]
-       tips: ["Open your four starting Lucky Blocks straight away to get wool and a weapon", "Chip in for the Bed Trap early. Evil Lucky Blocks around your bed can seal raiders in obsidian, poison them or send them home", "Save any Obsidian from Super Building blocks for your bed, … [truncated]
-       similarGames: ["bedwars", "luckyTowers", "skywars"],
-       faq: [{
-         question: "What is Bloxd Lucky Bedwars?",
-         answer: "It's Bedwars with a twist: all your gear comes from Lucky Blocks. Four teams of up to four players defend their beds and try to be the last team standing."
-       }, {
-         question: "How do you play Lucky Bedwars?",
-         answer: "Open Lucky Blocks for weapons, armour and blocks, protect your bed and break the other teams' beds. You respawn while your bed stands. Without it, one death makes you a spectator."
- ... (13 more removed lines; see GitHub link above)
+   45392: (II, JI, iI) => {
+     iI.d(JI, {
+       d: () => MI,
+       h: () => wI,
+       k: () => gI
+     });
+     var pI = iI(139);
+     const rI = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2]," … [truncated]
+     let mI = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brow … [truncated]
+       EI = rI;
+     new Map, new Map, new Map;
+ 
+     function gI(II) {
+       var JI;
+       return null !== (JI = (0, pI.b)(mI, II)) && void 0 !== JI ? JI : null
+     }
+ ... (5050 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/221.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/221.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928)

#### 1. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/221.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/221.js#L2)

```diff
- export const ids = [221];
+ export const ids = [221, 298];
```

#### 2. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L4` → after: `L4-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L4-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/221.js#L4-L235) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/221.js#L4)

```diff
-   12344: (DD, JD, FD) => {
+   42069: (II, JI, iI) => {
+     iI.d(JI, {
+       e: () => LI,
+       g: () => eI,
+       j: () => DI
+     });
+     var pI = iI(1427),
+       rI = iI.n(pI),
+       mI = iI(4566),
+       EI = iI(38357),
+       gI = iI(42073),
+       wI = iI(1566),
+       MI = iI(38350),
+       uI = iI(42071),
+       xI = iI(1453);
+ 
+ ... (216 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L6` → after: `L237-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L237-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/221.js#L237-L238) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/221.js#L6)

```diff
-       pageBody: () => kD
+       LegacyPlayerProfileAchievements: () => cI,
+       default: () => yI
```

#### 4. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L9-L40` → after: `L469-L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L469-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/221.js#L469-L547) · [Before (L9-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/221.js#L9-L40)

```diff
-       whatIs: ["In Bloxd Skywars, everyone starts on their own island in the sky. Only one player is still there at the end. Loot your chests for weapons, armour and blocks, bridge over to your rivals and knock them into the void. It's free-for-all PvP for up to 12 players, and t … [truncated]
-       howToPlay: ["Each match starts with you in a glass cage on your own island. The cage opens after about 3 seconds, and you can't use items while you're stuck inside. Once you're out, loot your island's chests quickly, because your gear is split between them. Then build a bri … [truncated]
-       features: ["Free-for-All Matches for Up to 12 Players", "Around 30 Kits, from Archer and Builder to Ghost, Sniper, Catapult and Salmon", "Killstreak Perks You Can Buy and Upgrade, like Bridger, Leech and Inferno", "Chests That Refill Every 2.5 Minutes", "A Compass That Trac … [truncated]
-       tips: ["Open every chest on your island before you leave, since your gear is spread across them", "Take your time bridging. One wrong step and you're in the void", "When the chests refill, try to get back to them before your rivals do", "Fight near the edges and use knockba … [truncated]
-       similarGames: ["bedwars", "luckyTowers", "skyIslands"],
-       faq: [{
-         question: "What is Bloxd Skywars?",
-         answer: "It's a PvP mode on Bloxd.io where every player starts on a floating island. You loot chests, bridge across to your rivals and try to be the last one standing."
-       }, {
-         question: "How do you win in Skywars?",
-         answer: "Be the last player alive. Knock everyone else out, or push them off their islands into the void. Winning gets you 20 Gold."
-       }, {
-         question: "Can I play Skywars in my browser?",
-         answer: "Yep. Bloxd.io Skywars runs right in your browser, so you can jump into a match without installing anything."
-       }, {
-         question: "What are the best Skywars kits?",
- ... (16 more removed lines; see GitHub link above)
+       blockMined: {
+         pattern: [18],
+         priority: 1,
+         minGapMs: 120
+       },
+       hitLanded: {
+         pattern: [20],
+         priority: 2,
+         minGapMs: 80
+       },
+       damageTaken: {
+         pattern: [45],
+         priority: 3,
+         minGapMs: 250
+       },
+       fishBite: {
+ ... (63 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/222.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/222.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783)

#### 1. `bundles/bloxd.io/chunks/js/222.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/222.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/222.js#L4)

```diff
-   12351: (DD, JD, FD) => {
+   12623: (II, JI, iI) => {
```
