# Changed — Bundle Modifications Report (Part 013 / 083)

- **Updated at**: `2026-12-17T00:52 JST`
- **Part**: `13 / 83` (**272** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 012](part-012.md) · [Part 014 →](part-014.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/273.js` (f5x29.8b65fa83 → kqlyxh.90a31328 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/273.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4)

#### 10. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L285-L527` → after: `L261-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L261-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/273.js#L261-L280) · [Before (L285-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/273.js#L285-L527)

```diff
-         function uD(DD, JD) {
-           return JD << 1 | DD
-         }
-         var pD = [{
-             bits: 21522,
-             formatInfo: {
-               errorCorrectionLevel: 1,
-               dataMask: 0
-             }
-           }, {
-             bits: 20773,
-             formatInfo: {
-               errorCorrectionLevel: 1,
-               dataMask: 1
-             }
-           }, {
- ... (227 more removed lines; see GitHub link above)
+       function pJ() {
+         var II;
+         let JI = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         if ("show" !== RI.current) return;
+         const iI = BI ? function() {
+           for (const II of XI.g.getLandings(XI.d))
+             if (cI(II)) return II;
+           return null
+         }() : null;
+         if (BI && null === iI && null === IJ.current && !JI) return nI(!0), void setTimeout((() => {
+           EJ.current(!0)
+         }));
+         const pI = null !== iI && void 0 !== iI ? iI : BI ? IJ.current : null,
+           rI = null === (II = OI.current) || void 0 === II ? void 0 : II.getBoundingClientRect();
+         null !== pI && void 0 !== rI ? (iJ(null === iI), ZI({
+           landing: pI,
+ ... (4 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L529-L601` → after: `L282-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L282-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/273.js#L282-L300) · [Before (L529-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/273.js#L529-L601)

```diff
-         function tD(DD) {
-           var JD = function(DD) {
-             var JD = DD.height,
-               FD = Math.floor((JD - 17) / 4);
-             if (FD <= 6) return xD.VERSIONS[FD - 1];
-             for (var kD = 0, sD = 5; sD >= 0; sD--)
-               for (var UD = JD - 9; UD >= JD - 11; UD--) kD = uD(DD.get(UD, sD), kD);
-             var pD = 0;
-             for (UD = 5; UD >= 0; UD--)
-               for (sD = JD - 9; sD >= JD - 11; sD--) pD = uD(DD.get(UD, sD), pD);
-             for (var zD, jD = 1 / 0, tD = 0, eD = xD.VERSIONS; tD < eD.length; tD++) {
-               var yD = eD[tD];
-               if (yD.infoBits === kD || yD.infoBits === pD) return yD;
-               var hD = dD(kD, yD.infoBits);
-               hD < jD && (zD = yD, jD = hD), (hD = dD(pD, yD.infoBits)) < jD && (zD = yD, jD = hD)
-             }
- ... (57 more removed lines; see GitHub link above)
+       function rJ() {
+         const II = YI.current;
+         "fly" === RI.current ? (0, PI.i)(iI) : "show" === RI.current && null !== II && performance.now() - II >= jI && pJ()
+       }
+       const mJ = (0, pI.useRef)(rJ);
+       mJ.current = rJ;
+       const EJ = (0, pI.useRef)(pJ);
+       EJ.current = pJ, (0, pI.useEffect)((() => {
+         const II = document.activeElement;
+         II instanceof HTMLElement && !II.matches("input, textarea, [contenteditable]") && II.blur();
+         const JI = II => {
+           (oI.has(II.key) || "Tab" === II.key) && (II.preventDefault(), II.stopImmediatePropagation(), oI.has(II.key) && !II.repeat && mJ.current())
+         };
+         return window.addEventListener("keydown", JI, {
+           capture: !0
+         }), () => {
+ ... (3 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L603-L609` → after: `L302-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L302-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/273.js#L302-L314) · [Before (L603-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/273.js#L603-L609)

```diff
-         JD.decode = function(DD) {
-           if (null == DD) return null;
-           var JD = tD(DD);
-           if (JD) return JD;
-           for (var FD = 0; FD < DD.width; FD++)
-             for (var kD = FD + 1; kD < DD.height; kD++) DD.get(FD, kD) !== DD.get(kD, FD) && (DD.set(FD, kD, !DD.get(FD, kD)), DD.set(kD, FD, !DD.get(kD, FD)));
-           return tD(DD)
+       }), []);
+       const [gJ, wJ] = (0, pI.useState)(!1);
+       (0, pI.useEffect)((() => {
+         let II = !0;
+         const JI = () => {
+             II && wJ(!0)
+           },
+           iI = setTimeout(JI, GI),
+           pI = OI.current;
+         pI && pI.decode().then(JI, JI);
+         for (const rI of NI.b) wI.soundManager.preload(rI);
+         return () => {
+           II = !1, clearTimeout(iI)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L611-L655` → after: `L316-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L316-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/273.js#L316-L335) · [Before (L611-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/273.js#L611-L655)

```diff
-       }, function(DD, JD, FD) {
-         Object.defineProperty(JD, "__esModule", {
-           value: !0
-         });
-         var kD, sD, UD = FD(7),
-           xD = FD(8);
- 
-         function dD(DD, JD) {
-           for (var FD = [], kD = "", sD = [10, 12, 14][JD], UD = DD.readBits(sD); UD >= 3;) {
-             if ((pD = DD.readBits(10)) >= 1e3) throw new Error("Invalid numeric value above 999");
-             var xD = Math.floor(pD / 100),
-               dD = Math.floor(pD / 10) % 10,
-               uD = pD % 10;
-             FD.push(48 + xD, 48 + dD, 48 + uD), kD += xD.toString() + dD.toString() + uD.toString(), UD -= 3
-           }
-           if (2 === UD) {
- ... (29 more removed lines; see GitHub link above)
+       }), []), (0, pI.useEffect)((() => {
+         gJ && vI && LI((II => "load" === II ? "show" : II))
+       }), [gJ, vI]), (0, pI.useEffect)((() => {
+         if ("show" === DI) {
+           YI.current = performance.now();
+           const II = [setTimeout((() => {
+             yI(QI.sting, .7)
+           }), fI), setTimeout((() => {
+             yI("exp_collect", .4)
+           }), tI), setTimeout((() => {
+             nI(!0)
+           }), TI), setTimeout((() => {
+             lI && yI("harp_pling", .35)
+           }), SI), setTimeout((() => {
+             BI && EJ.current()
+           }), VI), setTimeout((() => {
+ ... (4 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L658-L683` → after: `L338-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L338-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/273.js#L338-L343) · [Before (L658-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/273.js#L658-L683)

```diff
- 
-         function zD(DD, JD) {
-           for (var FD = [], kD = "", sD = [8, 16, 16][JD], UD = DD.readBits(sD), xD = 0; xD < UD; xD++) {
-             var dD = DD.readBits(8);
-             FD.push(dD)
-           }
-           try {
-             kD += decodeURIComponent(FD.map((function(DD) {
-               return "%" + ("0" + DD.toString(16)).substr(-2)
-             })).join(""))
-           } catch (uD) {}
-           return {
-             bytes: FD,
-             text: kD
-           }
-         }
- ... (10 more removed lines; see GitHub link above)
+         if ("exit" === DI) {
+           const II = setTimeout((() => {
+             (0, PI.i)(iI)
+           }), CI ? 0 : bI);
+           return () => {
+             clearTimeout(II)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L686-L725` → after: `L346-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L346-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/273.js#L346-L406) · [Before (L686-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/273.js#L686-L725)

```diff
-         JD.decode = function(DD, JD) {
-           for (var FD, xD, uD, tD, eD = new UD.BitStream(DD), yD = JD <= 9 ? 0 : JD <= 26 ? 1 : 2, hD = {
-               text: "",
-               bytes: [],
-               chunks: [],
-               version: JD
-             }; eD.available() >= 4;) {
-             var rD = eD.readBits(4);
-             if (rD === sD.Terminator) return hD;
-             if (rD === sD.ECI) 0 === eD.readBits(1) ? hD.chunks.push({
-               type: kD.ECI,
-               assignmentNumber: eD.readBits(7)
-             }) : 0 === eD.readBits(1) ? hD.chunks.push({
-               type: kD.ECI,
-               assignmentNumber: eD.readBits(14)
-             }) : 0 === eD.readBits(1) ? hD.chunks.push({
- ... (24 more removed lines; see GitHub link above)
+       }), [DI, QI, lI, iI, CI, BI]);
+       const MJ = iI.amount + iI.bonus;
+       return (0, HI.jsx)(MI.c, {
+         className: "GemsBoughtScreen",
+         close: rJ,
+         togglePointerLock: !0,
+         forcePointerUnlock: !0,
+         globallyUniqueKey: "gemsBought",
+         closeOnPressBackground: !1,
+         escDoesExit: !1,
+         children: (0, HI.jsxs)("div", {
+           className: mI()("GemsBought", `GemsBought_${DI}`, `GemsBought_tier${iI.tier}`, {
+             GemsBoughtBig: QI.big,
+             GemsBoughtOwnWallet: JJ
+           }),
+           style: {
+ ... (45 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L727-L732` → after: `L408-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L408-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/273.js#L408-L432) · [Before (L727-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/273.js#L727-L732)

```diff
-             } else if (rD === sD.Kanji) {
-               var SD = jD(eD, yD);
-               hD.text += SD.text, (tD = hD.bytes).push.apply(tD, SD.bytes), hD.chunks.push({
-                 type: kD.Kanji,
-                 bytes: SD.bytes,
-                 text: SD.text
+             })]
+           }), (0, HI.jsxs)("div", {
+             className: "GemsBoughtText",
+             children: [(0, HI.jsx)("div", {
+               className: "GemsBoughtTitle SmallTextBold",
+               children: rI("gemsBought:title")
+             }), (0, HI.jsxs)("div", {
+               className: "GemsBoughtAmount",
+               children: [(0, HI.jsx)("div", {
+                 className: "GemsBoughtAmountFlash"
+               }), (0, HI.jsx)(uI.f, {}), (0, HI.jsx)("span", {
+                 children: iI.amount.toLocaleString()
+               })]
+             }), (0, HI.jsx)("div", {
+               className: "GemsBoughtName SmallTextBold",
+               children: rI("gemsBought:superGems")
+ ... (9 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L734-L7836` → after: `L434-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L434-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/273.js#L434-L446) · [Before (L734-L7836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/273.js#L734-L7836)

```diff
-             }
-           }
-           if (0 === eD.available() || 0 === eD.readBits(eD.available())) return hD
-         }
-       }, function(DD, JD, FD) {
-         Object.defineProperty(JD, "__esModule", {
-           value: !0
-         });
-         var kD = function() {
-           function DD(DD) {
-             this.byteOffset = 0, this.bitOffset = 0, this.bytes = DD
-           }
-           return DD.prototype.readBits = function(DD) {
-             if (DD < 1 || DD > 32 || DD > this.available()) throw new Error("Cannot read " + DD.toString() + " bits");
-             var JD = 0;
-             if (this.bitOffset > 0) {
- ... (7087 more removed lines; see GitHub link above)
+             })]
+           }), BI && (KI || null !== hI) && (0, HI.jsxs)(HI.Fragment, {
+             children: [(0, HI.jsx)(qI, {
+               ref: IJ,
+               counting: JJ
+             }), (0, HI.jsx)(FI, {
+               flight: hI,
+               count: QI.walletGems,
+               total: MJ,
+               endAfterMs: JJ ? WI : void 0,
+               takeHeld: () => (0, PI.I)(iI),
+               onDone: () => {
+                 JJ ? LI("exit") : (0, PI.i)(iI)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L7838-L9416` → after: `L448-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L448-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/273.js#L448-L464) · [Before (L7838-L9416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/273.js#L7838-L9416)

```diff
-               var rD = uD.getCoefficient(0);
-               if (0 === rD) return null;
-               var GD = DD.inverse(rD);
-               return [uD.multiply(GD), xD.multiply(GD)]
-             }(UD, UD.buildMonomial(JD, 1), jD, JD);
-           if (null === tD) return null;
-           var eD = function(DD, JD) {
-             var FD = JD.degree();
-             if (1 === FD) return [JD.getCoefficient(1)];
-             for (var kD = new Array(FD), sD = 0, UD = 1; UD < DD.size && sD < FD; UD++) 0 === JD.evaluateAt(UD) && (kD[sD] = DD.inverse(UD), sD++);
-             return sD !== FD ? null : kD
-           }(UD, tD[0]);
-           if (null == eD) return null;
-           for (var yD = function(DD, JD, FD) {
-               for (var sD = FD.length, UD = new Array(sD), xD = 0; xD < sD; xD++) {
-                 for (var dD = DD.inverse(FD[xD]), uD = 1, pD = 0; pD < sD; pD++) xD !== pD && (uD = DD.multiply(uD, kD.addOrSubtractGF(1, DD.multiply(FD[pD], dD))));
- ... (1563 more removed lines; see GitHub link above)
+             })]
+           }), (0, HI.jsx)("button", {
+             type: "button",
+             className: "GemsBoughtTap",
+             "data-pad-default-focus": !0,
+             "aria-label": rI("gemsBought:tapToContinue"),
+             onClick: rJ
+           })]
+         })
+       })
+     }
+   },
+   38404: (II, JI, iI) => {
+     iI.d(JI, {
+       c: () => rI
+     });
+ ... (1 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L9418-L9500` → after: `L466-L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L466-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/273.js#L466-L588) · [Before (L9418-L9500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/273.js#L9418-L9500)

```diff
-         function sD(DD, JD, FD, kD) {
-           var sD = DD.x - JD.x + FD.x - kD.x,
-             UD = DD.y - JD.y + FD.y - kD.y;
-           if (0 === sD && 0 === UD) return {
-             a11: JD.x - DD.x,
-             a12: JD.y - DD.y,
-             a13: 0,
-             a21: FD.x - JD.x,
-             a22: FD.y - JD.y,
-             a23: 0,
-             a31: DD.x,
-             a32: DD.y,
-             a33: 1
-           };
-           var xD = JD.x - FD.x,
-             dD = kD.x - FD.x,
- ... (67 more removed lines; see GitHub link above)
+     function rI(II) {
+       return II === (0, pI.h)().pG ? (0, pI.h)().rG : II
+     }
+   },
+   38398: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       soundManager: () => FI,
+       soundVolumes: () => cI
+     });
+     var pI = iI(12961),
+       rI = iI(955),
+       mI = iI(7927),
+       EI = iI(12952),
+       gI = iI(38402),
+       wI = iI(38469),
+       MI = iI(38404),
+ ... (107 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L9510-L9601` → after: `L591-L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L591-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/273.js#L591-L656) · [Before (L9510-L9601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/273.js#L9510-L9601)

```diff
- 
-         function sD(DD) {
-           return DD.reduce((function(DD, JD) {
-             return DD + JD
-           }))
-         }
- 
-         function UD(DD, JD, FD, sD) {
-           var UD, xD, dD, uD, pD = [{
-               x: Math.floor(DD.x),
-               y: Math.floor(DD.y)
-             }],
-             zD = Math.abs(JD.y - DD.y) > Math.abs(JD.x - DD.x);
-           zD ? (UD = Math.floor(DD.y), xD = Math.floor(DD.x), dD = Math.floor(JD.y), uD = Math.floor(JD.x)) : (UD = Math.floor(DD.x), xD = Math.floor(DD.y), dD = Math.floor(JD.x), uD = Math.floor(JD.y));
-           for (var jD = Math.abs(dD - UD), tD = Math.abs(uD - xD), eD = Math.floor(-jD / 2), yD = UD < dD ? 1 : -1, hD = xD < uD ? 1 : -1, rD = !0, GD = UD, BD = xD; GD !== dD + yD; GD += yD) {
-             var LD = zD ? BD : GD,
- ... (76 more removed lines; see GitHub link above)
+         return pI
+       }
+       liveHowl() {
+         return this._unloaded ? null : this._howl
+       }
+       loaded() {
+         return "loaded" === this._howl.state()
+       }
+       unloadOnceIdle() {
+         (0, EI.h)(this._howl, (() => {
+           this._unloaded = !0
+         }))
+       }
+       setGlobalVolume(II) {
+         this._volumeMultiplier.setMultiplierType("globalVolume", II), this._howl.volume(II)
+       }
+ ... (50 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L9603-L9651` → after: `L658-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L658-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/273.js#L658-L682) · [Before (L9603-L9651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/273.js#L9603-L9651)

```diff
- 
-         function zD(DD, JD, FD, UD, dD) {
-           var pD, zD, jD;
-           try {
-             pD = function(DD, JD, FD, UD) {
-               var dD = (sD(xD(DD, FD, UD, 5)) / 7 + sD(xD(DD, JD, UD, 5)) / 7 + sD(xD(FD, DD, UD, 5)) / 7 + sD(xD(JD, DD, UD, 5)) / 7) / 4;
-               if (dD < 1) throw new Error("Invalid module size");
-               var uD = Math.round(kD(DD, JD) / dD),
-                 pD = Math.round(kD(DD, FD) / dD),
-                 zD = Math.floor((uD + pD) / 2) + 7;
-               switch (zD % 4) {
-                 case 0:
-                   zD++;
-                   break;
-                 case 2:
-                   zD--
- ... (33 more removed lines; see GitHub link above)
+         const HI = (0, kI.h)(),
+           qI = Array.isArray(EI) ? EI : HI.nC.wZ(EI),
+           hI = HI.nC.wZ(HI.rG);
+         if (!qI || xI().sqrDist(qI, hI) > gI * gI) return nI;
+         let KI;
+         if (!uI) {
+           if (!this.spatialVoices.admit({
+               group: yI.has(DI) ? null : (0, LI.l)(II),
+               loudness: (0, LI.h)(JI, xI().Ru(qI, hI), wI),
+               startMs: performance.now(),
+               getDurationMs: () => {
+                 var II, JI;
+                 return null !== (II = null === (JI = KI) || void 0 === JI ? void 0 : JI.getDurationMs()) && void 0 !== II ? II : 0
+               },
+               isAlive: () => {
+                 var II, JI;
+ ... (9 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L9653-L9661` → after: `L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/273.js#L684) · [Before (L9653-L9661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/273.js#L9653-L9661)

```diff
-             })).filter((function(DD) {
-               return !!DD
-             })).sort((function(DD, JD) {
-               return DD.score - JD.score
-             }));
-           return {
-             alignmentPattern: yD >= 15 && GD.length ? GD[0] : rD,
-             dimension: zD
-           }
+             })) return nI
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L9663-L9797` → after: `L686-L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L686-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/273.js#L686-L708) · [Before (L9663-L9797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/273.js#L9663-L9797)

```diff
-         JD.locate = function(DD) {
-           for (var JD = [], FD = [], UD = [], xD = [], dD = function(kD) {
-               for (var dD = 0, uD = !1, pD = [0, 0, 0, 0, 0], zD = function(JD) {
-                   var UD = DD.get(JD, kD);
-                   if (UD === uD) dD++;
-                   else {
-                     pD = [pD[1], pD[2], pD[3], pD[4], dD], dD = 1, uD = UD;
-                     var zD = sD(pD) / 7,
-                       jD = Math.abs(pD[0] - zD) < zD && Math.abs(pD[1] - zD) < zD && Math.abs(pD[2] - 3 * zD) < 3 * zD && Math.abs(pD[3] - zD) < zD && Math.abs(pD[4] - zD) < zD && !UD,
-                       tD = sD(pD.slice(-3)) / 3,
-                       eD = Math.abs(pD[2] - tD) < tD && Math.abs(pD[3] - tD) < tD && Math.abs(pD[4] - tD) < tD && UD;
-                     if (jD) {
-                       var yD = JD - pD[3] - pD[4],
-                         hD = yD - pD[2],
-                         rD = {
-                           startX: hD,
- ... (119 more removed lines; see GitHub link above)
+         return KI = XI.play(uI), KI.setRelativeVolume(JI), KI.setPannerAttr({
+           refDistance: wI
+         }), KI.setPosition([qI[0], qI[1] + rI.g.ue * rI.g.playerEyeToHeightRatio, qI[2]]), !uI && (0, ZI.g)() && (0, ZI.e)(DI, II, qI[0] - hI[0], qI[2] - hI[2]), KI
+       }
+       preload(II) {
+         const JI = (0, pI.q)(II) ? [II] : (0, pI.z)(II);
+         if (0 === JI.length) throw new Error(`Invalid sound name ${II} (no sound has it or starts with it)`);
+         for (const iI of JI) this.loadSound(this.stereoSounds, iI)
+       }
+       preloadAtIdle(II) {
+         let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qI.c;
+         const iI = II.filter((II => !this.idlePreloads.has(II)));
+         for (const rI of iI) this.idlePreloads.add(rI);
+         const pI = this.idlePreloadGeneration;
+         (0, HI.e)(iI, {
+           ...JI,
+ ... (7 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L9799-L9822` → after: `L710-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L710-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/273.js#L710-L719) · [Before (L9799-L9822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/273.js#L9799-L9822)

```diff
-           });
-           var LD = pD(DD, yD),
-             SD = pD(DD, hD),
-             fD = pD(DD, rD),
-             nD = zD(DD, UD, LD, SD, fD);
-           return nD && BD.push({
-             alignmentPattern: {
-               x: nD.alignmentPattern.x,
-               y: nD.alignmentPattern.y
-             },
-             bottomLeft: {
-               x: fD.x,
-               y: fD.y
-             },
-             topLeft: {
-               x: SD.x,
- ... (8 more removed lines; see GitHub link above)
+           }
+         })
+       }
+       loadSound(II, JI) {
+         const iI = II[JI];
+         if (iI) return iI;
+         const rI = this.makeSound(II, JI);
+         for (const EI of null !== (mI = (0, pI.u)(JI)) && void 0 !== mI ? mI : []) {
+           var mI;
+           II[EI] || this.makeSound(II, EI)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L9824-L9825` → after: `L721-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L721-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/273.js#L721-L735) · [Before (L9824-L9825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/273.js#L9824-L9825)

```diff
-       }]).default
-     }, DD.exports = JD()
+         return rI
+       }
+       makeSound(II, JI) {
+         (0, qI.f)(JI);
+         const iI = new CI(JI, DI.d.get("soundVolume"));
+         return II[JI] = iI, iI
+       }
+       freeSoundsAfterGame() {
+         (0, hI.d)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+       }
+       freeSounds() {
+         for (const II of [this.stereoSounds, this.spatialSounds])
+           for (const [JI, iI] of Object.entries(II)) !XI.b.has((0, pI.l)(JI)) && iI.loaded() && (iI.unloadOnceIdle(), delete II[JI])
+       }
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/274.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/274.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L4` → after: `L4-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L4-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/274.js#L4-L14) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/274.js#L4)

```diff
-   38112: (DD, JD, FD) => {
+   38404: (II, JI, iI) => {
+     iI.d(JI, {
+       c: () => rI
+     });
+     var pI = iI(3445);
+ 
+     function rI(II) {
+       return II === (0, pI.h)().pG ? (0, pI.h)().rG : II
+     }
+   },
+   38398: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L6` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/274.js#L16-L17) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/274.js#L6)

```diff
-       PRESET_SOURCES: () => kD
+       soundManager: () => FI,
+       soundVolumes: () => cI
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L9-L37` → after: `L48-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L48-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/274.js#L48-L277) · [Before (L9-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/274.js#L9-L37)

```diff
-       low: {
-         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
-         "common.wgsl": "// Helpers the light and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\n// T … [truncated]
-         "light.wgsl": "// Light and colour for terrain and models, which water builds on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's in its w … [truncated]
-         "pack.json": '{ "apiVersion": 5, "name": "Low Preset", "author": "Bloxd" }\n',
-         "pack.wgsl": "// Low: shade under cover, and deep water with bright crests, without\n// reflections, glints or foam. Ice is lit like other blocks, and there are no\n// clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOW … [truncated]
-         "water.wgsl": "// Water: one deep colour, turning towards CREST_TINT on the crests of a\n// swell, a cross swell and chop, which each move their own way. One read of\n// the engine's noise bends the swells, shifts them in patches and makes the\n// chop, so no crest runs s … [truncated]
-       },
-       high: {
-         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
-         "common.wgsl": "// Helpers the light, ice and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\ … [truncated]
-         "foam.wgsl": "// Shore foam: a band along the water's edge that laps in and out, with a\n// grain of bubbles, where water.wgsl finds a shore behind the water (with\n// SCENE_DEPTH).\n\n#ifdef SCENE_DEPTH\n// Foam on a top texel, by how far its centre is from the block sid … [truncated]
-         "ice.wgsl": "// Ice: a wide sheen from the sun and, with ICE_GLINTS, a few texels that\n// glint now and then. It's lit and graded like the rest of the pack, with its\n// own tint and face light. It's paler where it's brightest, by day and night.\n\n// The sheen, added be … [truncated]
-         "light.wgsl": "// Light and colour for terrain and models, which ice and water build on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's i … [truncated]
-         "pack.json": '{ "apiVersion": 5, "name": "High Preset", "author": "Bloxd" }\n',
-         "pack.wgsl": "// High: shade under cover, glinting water and ice, shore foam and 3D clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOWS                          // Real shadows, not shade under\n                        … [truncated]
- ... (13 more removed lines; see GitHub link above)
+       stop: () => nI,
+       fade: () => nI,
+       rate: () => nI,
+       stopsAtOnce: () => !1,
+       isAlive: () => !1,
+       getDurationMs: () => 0,
+       getVolume: () => 0,
+       getRelativeVolume: () => 0,
+       setRelativeVolume: () => nI,
+       setPannerAttr: () => nI,
+       setPosition: () => nI,
+       setMuffle: () => nI
+     };
+     class CI {
+       constructor(II, JI) {
+         this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new wI.g, this._volumeMultiplier.setMultiplierType("globalVolume", JI), this._howl = (0, gI.countDecodesAs)(new mI.Howl({
+ ... (214 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/275.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/275.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896)

#### 1. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/275.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/275.js#L2)

```diff
- export const ids = [275];
+ export const ids = [274, 275];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/275.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/275.js#L4)

```diff
-   38119: (DD, JD, FD) => {
+   42114: (II, JI, iI) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/275.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/275.js#L6-L7)

```diff
-       harnessPackFiles: () => xD,
-       harnessPresetPack: () => dD
+       GiftOpening: () => EJ
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L9-L14` → after: `L8-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L8-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/275.js#L8-L145) · [Before (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/275.js#L9-L14)

```diff
-     const kD = "fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    var out = bloxdDefaultSurface(surface);\n    out.colour = out.colour.bgr;\n    return out;\n}\n";
-     async function sD(DD) {
-       return [{
-         path: "pack.wgsl",
-         source: (await DD).default
-       }]
+     var pI = iI(66),
+       rI = iI(1427),
+       mI = iI.n(rI),
+       EI = iI(1566),
+       gI = iI(12),
+       wI = iI(2048),
+       MI = iI(4984),
+       uI = iI(7080),
+       xI = iI(2008),
+       kI = iI(1908),
+       eI = iI(4334),
+       PI = iI(4975),
+       DI = iI(4325),
+       LI = iI(1481),
+       XI = iI(6143),
+       HI = iI(1453);
+ ... (122 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L17-L43` → after: `L203-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L203-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/275.js#L203-L269) · [Before (L17-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/275.js#L17-L43)

```diff
-       water: () => sD(Promise.resolve().then((function() {
-         var DD = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
-         throw DD.code = "MODULE_NOT_FOUND", DD
-       }))),
-       sway: () => sD(Promise.resolve().then((function() {
-         var DD = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/sway/pack.wgsl?raw'");
-         throw DD.code = "MODULE_NOT_FOUND", DD
-       }))),
-       crack: () => sD(Promise.resolve().then((function() {
-         var DD = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/crack/pack.wgsl?raw'");
-         throw DD.code = "MODULE_NOT_FOUND", DD
-       }))),
-       vivid: () => sD(Promise.resolve().then((function() {
-         var DD = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/vivid/pack.wgsl?raw'");
-         throw DD.code = "MODULE_NOT_FOUND", DD
-       }))),
- ... (11 more removed lines; see GitHub link above)
+         1: "harp_pling",
+         2: "exp_levelup",
+         3: "trumpetFlare"
+       },
+       bI = {
+         wobble: "chestClose",
+         pop: "chestOpen",
+         sparkle: "exp_collect"
+       },
+       WI = {
+         wobble: .55,
+         pop: .8,
+         sparkle: .4,
+         sting: .7
+       };
+ 
+ ... (51 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L45-L46` → after: `L271-L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L271-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/275.js#L271-L407) · [Before (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/275.js#L45-L46)

```diff
-           path: "pack.wgsl",
-           source: DD.default
+           transform: "none"
+         }];
+         this.animate(this.parts.body, iI, {
+           duration: JI ? 200 : II.arriveMs,
+           fill: "none"
+         }), this.at(JI ? 200 : II.arriveMs, (() => {
+           this.setPhase("wait")
+         }))
+       }
+       tap() {
+         switch (this.phase) {
+           case "wait":
+             return void(this.options.reducedMotion ? this.openQuietly() : this.charge());
+           case "charge":
+             return this.clearTimers(), this.cancelAnimations(), void this.burst(this.options.timeline.burstAt);
+           case "reveal":
+ ... (121 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L48-L50` → after: `L409-L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L409-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/275.js#L409-L596) · [Before (L48-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/275.js#L48-L50)

```diff
-           path: "water.wgsl",
-           source: "#define WATER_CLOUDS\n"
-         }]
+           transform: "translate(0.35em, -2.2em) rotateZ(26deg) rotateX(24deg)",
+           offset: .55
+         }, {
+           transform: "translate(0.6em, -3.2em) rotateZ(40deg) rotateX(40deg)"
+         }], mI);
+         for (const MI of this.parts.lid.querySelectorAll(":scope > *")) this.animate(MI, [{
+           opacity: 1
+         }, {
+           opacity: 1,
+           offset: .55
+         }, {
+           opacity: 0
+         }], mI);
+         if (this.animate(this.parts.body, [{
+             transform: "scale(1.12, 0.84)"
+           }, {
+ ... (172 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L55-L67` → after: `L601-L1422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L601-L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/275.js#L601-L1422) · [Before (L55-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/275.js#L55-L67)

```diff
-       return "swizzle" === DD ? Promise.resolve([{
-         path: "surface.wgsl",
-         source: kD
-       }]) : UD[DD]()
-     }
-     async function dD() {
-       const [{
-         checkShaderPackPreset: DD
-       }, {
-         loadShaderPackPreset: JD,
-         toStoredPreset: kD
-       }] = await Promise.all([FD.e(276).then((() => FD(38128))), FD.e(181).then((() => FD(9509)))]);
-       return DD(new URLSearchParams(location.search)), kD(await JD("low"), null, "low")
+       const JI = SI[II];
+       return {
+         ...JI,
+         burstAt: JI.chargeMs + JI.hitStopMs
+       }
+     }
+     const dI = {
+       1: "#5ab8ff",
+       2: "#b673ff",
+       3: "#ffc83d"
+     };
+ 
+     function aI(II, JI, iI) {
+       const pI = document.createElement("canvas"),
+         rI = Math.ceil(II * JI);
+       pI.width = rI, pI.height = rI;
+ ... (806 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/276.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/276.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651)

#### 1. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/276.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/276.js#L2)

```diff
- export const ids = [276];
+ export const ids = [274, 276];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/276.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/276.js#L4)

```diff
-   38128: (DD, JD, FD) => {
+   42136: (II, JI, iI) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L6-L10` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/276.js#L6-L7) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/276.js#L6-L10)

```diff
-       RENDERER_STORAGE_KEY: () => uD,
-       checkShaderPackPreset: () => yD,
-       parseHarnessParams: () => zD,
-       parseShaderPack: () => rD,
-       sceneWithWorldParams: () => LD
+       openTeamRace: () => qJ,
+       showTeamRaceResult: () => hJ
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L12-L24` → after: `L9-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L9-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/276.js#L9-L38) · [Before (L12-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/276.js#L12-L24)

```diff
-     const kD = 72e4,
-       sD = {
-         dawn: 675,
-         sunrise: 697.5,
-         day: 0,
-         midday: 195,
-         afternoon: 195,
-         evening: 390,
-         sunset: 412.5,
-         dusk: 390,
-         night: 435,
-         midnight: 555
-       };
+     iI(4806), iI(39393), iI(39401);
+     var pI = iI(1427),
+       rI = iI.n(pI),
+       mI = iI(66),
+       EI = iI(1566),
+       gI = iI(1857),
+       wI = iI(38398),
+       MI = iI(4232),
+       uI = iI(1908),
+       xI = iI(3274),
+       kI = iI(2008),
+       eI = (iI(5314), iI(2771)),
+       PI = iI(4063),
+       DI = iI(4961),
+       LI = iI(2987),
+       XI = iI(2129),
+ ... (14 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L27-L33` → after: `L41-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L41-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/276.js#L41-L213) · [Before (L27-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/276.js#L27-L33)

```diff
-       if (null === DD) return null;
-       const JD = DD.trim().toLowerCase();
-       if (Object.hasOwn(sD, JD)) return sD[JD];
-       const FD = Number(JD);
-       if ("" === JD || !Number.isFinite(FD)) throw new Error(`Expected skyTime= as seconds from the start of day or one of ${Object.keys(sD).join(", ")}, got "${DD}"`);
-       const UD = kD / 1e3;
-       return (FD % UD + UD) % UD
+       return `TeamRaceTeam-${II}`
+     }
+ 
+     function VI(II) {
+       let {
+         team: JI
+       } = II;
+       const {
+         t: iI
+       } = (0, EI.D)();
+       return (0, FI.jsxs)("span", {
+         className: rI()("TeamRaceTeamName", AI(JI)),
+         children: [(0, FI.jsx)(CI.b, {
+           team: JI
+         }), " ", NI(iI, JI)]
+       })
+ ... (157 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L37-L43` → after: `L217-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L217-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/276.js#L217-L267) · [Before (L37-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/276.js#L37-L43)

```diff
-       const JD = DD.get("skyTimePerFrame");
-       if (null === JD) return null;
-       const FD = Number(JD);
-       if ("" === JD || !Number.isFinite(FD) || FD <= 0) throw new Error(`Expected skyTimePerFrame= in seconds, above 0, got "${JD}"`);
-       if (!DD.has("skyTime")) throw new Error("skyTimePerFrame= needs skyTime=, the time it starts from");
-       if (DD.has("sunDegreesPerFrame")) throw new Error("skyTimePerFrame= and sunDegreesPerFrame= both move the sky: use one");
-       return FD
+       var JI;
+       let {
+         prizes: iI,
+         piece: pI,
+         className: mI,
+         onOpen: gI
+       } = II;
+       const {
+         t: wI
+       } = (0, EI.D)(), {
+         pack: MI,
+         cut: xI
+       } = sI(iI, pI), kI = "gloves" === pI ? function(II) {
+         var JI, iI;
+         const pI = fI(II);
+         return null !== (JI = null !== (iI = null === pI ? null : (0, HI.e)(pI)) && void 0 !== iI ? iI : (0, HI.g)("hands", oI)) && void 0 !== JI ? JI : (0, yI.h)(jI)
+ ... (35 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L49` → after: `L271-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L271-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/276.js#L271-L293) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/276.js#L49)

```diff
-       return "babylon" !== DD
+       let {
+         prizes: JI,
+         piece: iI,
+         name: pI
+       } = II;
+       const rI = dI(JI, iI);
+       return (0, FI.jsx)("div", {
+         className: "TeamRaceArt TeamRaceHeroArt TeamRaceHeroWorn",
+         role: "img",
+         "aria-label": pI,
+         children: (0, FI.jsx)(KI.d, {
+           outfit: rI,
+           fallback: (0, FI.jsx)(TI, {
+             prizes: JI,
+             piece: iI,
+             className: "TeamRaceHeroWornFallback"
+ ... (7 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L53-L70` → after: `L297-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L297-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/276.js#L297-L340) · [Before (L53-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/276.js#L53-L70)

```diff
-       var JD, FD, kD, sD, dD, zD;
-       const yD = new URLSearchParams(DD);
-       if (yD.has("layers")) throw new Error("layers= is not supported: this build has no render-layer mask");
-       const hD = yD.get("renderer"),
-         GD = null !== hD && void 0 !== hD ? hD : "babylon";
-       if ("babylon" !== GD && "lite" !== GD) throw new Error(`Unknown renderer "${GD}" - use babylon or lite`);
-       const BD = null !== (JD = yD.get("backend")) && void 0 !== JD ? JD : pD(GD) ? "webgpu" : "webgl";
-       if ("webgl" !== BD && "webgpu" !== BD) throw new Error(`Unknown backend "${BD}" - use webgl or webgpu`);
-       if (pD(GD) && "webgpu" !== BD) throw new Error(`renderer=${GD} is WebGPU only: drop backend=${BD} or use backend=webgpu`);
-       if ("babylon" === GD && "webgl" !== BD) throw new Error(`Babylon draws only on WebGL: drop backend=${BD}, or use renderer=lite for WebGPU`);
-       const LD = {};
-       for (const [UD, xD] of yD)
-         if (UD.startsWith("ls.")) {
-           if (UD.slice(3) === uD) throw new Error(`ls.${uD} is not allowed: use renderer=babylon|lite`);
-           try {
-             LD[UD.slice(3)] = JSON.parse(xD)
- ... (2 more removed lines; see GitHub link above)
+       let {
+         prizes: JI,
+         piece: iI,
+         reveal: pI = !1,
+         onOpen: gI,
+         name: wI = "",
+         children: MI
+       } = II;
+       const {
+         t: uI
+       } = (0, EI.D)(), xI = (0, mI.useRef)(null);
+       return (0, nI.d)(xI), (0, FI.jsxs)("div", {
+         className: rI()("TeamRaceHero", {
+           TeamRaceHeroReveal: pI
+         }),
+         children: [(0, FI.jsx)("div", {
+ ... (28 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L72-L100` → after: `L342-L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L342-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/276.js#L342-L362) · [Before (L72-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/276.js#L72-L100)

```diff
-         } return {
-         OF: null !== (FD = yD.get("OF")) && void 0 !== FD ? FD : "smoke",
-         backend: BD,
-         renderer: GD,
-         width: SD(yD.get("w")),
-         height: SD(yD.get("h")),
-         EY: qD(yD.get("aa")),
-         freeRun: null !== (kD = qD(yD.get("freeRun"))) && void 0 !== kD && kD,
-         rigOverlay: null !== (sD = qD(yD.get("rigOverlay"))) && void 0 !== sD && sD,
-         meshWorkers: null !== (dD = SD(yD.get("meshWorkers"))) && void 0 !== dD ? dD : 1,
-         worldSeed: yD.get("worldSeed"),
-         worldCenter: fD(yD.get("worldCenter")),
-         worldDistance: nD(yD.get("worldDistance")),
-         storageOverrides: LD,
-         Ct: rD(yD),
-         packSeconds: tD(yD, "packSeconds", GD),
- ... (13 more removed lines; see GitHub link above)
+         }, JI)))
+       })
+     }
+ 
+     function QI(II) {
+       let {
+         team: JI
+       } = II;
+       const {
+         t: iI
+       } = (0, EI.D)();
+       return (0, FI.jsxs)("span", {
+         className: rI()("TeamRaceBadge", AI(JI)),
+         children: [(0, FI.jsx)(uI.d, {
+           name: "award"
+         }), iI("teamRace:profileBadge")]
+ ... (5 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L104-L109` → after: `L366-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L366-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/276.js#L366-L392) · [Before (L104-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/276.js#L104-L109)

```diff
-       const kD = DD.get(JD);
-       if (null === kD) return null;
-       if ("lite" !== FD) throw new Error(`${JD}= needs renderer=lite: shader packs run on Lite only`);
-       const sD = Number(kD);
-       if ("" === kD || !Number.isFinite(sD) || sD < 0) throw new Error(`Expected ${JD}= in seconds, 0 or more, got "${kD}"`);
-       return sD
+       return "gloves" === iI ? function(II, JI) {
+         return null === JI ? II("teamRace:skinGloves") : (0, ZI.h)(JI)
+       }(II, fI(JI)) : "boots" === iI ? function(II, JI) {
+         return null === JI ? II("teamRace:skinBoots") : (0, ZI.h)(JI)
+       }(II, JI.restPack) : function(II, JI) {
+         return null === JI ? II("teamRace:fullSkin") : (0, ZI.h)(JI)
+       }(II, JI.topPack)
+     }
+     const vI = "\0";
+ 
+     function zI(II) {
+       let {
+         labelKey: JI,
+         gems: iI,
+         options: pI
+       } = II;
+ ... (11 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L113-L115` → after: `L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/276.js#L396) · [Before (L113-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/276.js#L113-L115)

```diff
-       const FD = tD(DD, "packSecondsPerFrame", JD);
-       if (null !== FD && !DD.has("packSeconds")) throw new Error("packSecondsPerFrame= needs packSeconds=, the time it starts from");
-       return FD
+       return null !== JI && JI <= II.topPlaces ? "top" : null !== JI && JI <= II.prizePlaces ? "skin" : "rest"
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L119-L122` → after: `L400-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L400-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/276.js#L400-L449) · [Before (L119-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/276.js#L119-L122)

```diff
-       if (!DD.has("shaderPackPreset")) return;
-       if (null === (0, dD.g)(DD)) throw new Error(`Unknown shaderPackPreset "${DD.get("shaderPackPreset")}" - use ${dD.b.join(", ")}`);
-       const JD = hD(DD);
-       if (DD.has("shaderPackUrl") || void 0 !== JD) throw new Error("shaderPackPreset= runs its own pack: drop " + (void 0 === JD ? "shaderPackUrl=" : `variants=${JD.trim()}`))
+       let {
+         race: JI,
+         team: iI,
+         openPrize: pI
+       } = II;
+       const {
+         t: rI
+       } = (0, EI.D)(), mI = JI.prizes[iI], gI = NI(rI, iI), wI = null === JI.result && JI.own.team === iI && JI.own.superGems > 0 ? UI(BI(JI, JI.own.place)) : null, MI = [{
+         piece: "skin",
+         title: rI("teamRace:topPlayers", {
+           places: JI.prizePlaces,
+           team: gI
+         })
+       }, {
+         piece: "boots",
+         title: rI("teamRace:everyoneElse")
+ ... (34 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L126-L127` → after: `L453-L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L453-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/276.js#L453-L492) · [Before (L126-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/276.js#L126-L127)

```diff
-       var JD;
-       return (null !== (JD = DD.get("variants")) && void 0 !== JD ? JD : "").split(",").find((DD => DD.trim().startsWith("liteShaderPack")))
+       let {
+         prizes: JI,
+         piece: iI,
+         title: pI,
+         own: mI = !1,
+         className: gI,
+         onOpen: wI
+       } = II;
+       const {
+         t: MI
+       } = (0, EI.D)(), xI = lI(MI, JI, iI);
+       return (0, FI.jsxs)("button", {
+         type: "button",
+         className: rI()("TeamRaceTier", `TeamRaceTier-${iI}`, gI, {
+           TeamRaceTierOwn: mI
+         }),
+ ... (24 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L132-L150` → after: `L497-L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L497-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/276.js#L497-L596) · [Before (L132-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/276.js#L132-L150)

```diff
-       const FD = DD.get("shaderPackUrl"),
-         kD = null !== (JD = DD.get("shaderPackMode")) && void 0 !== JD ? JD : "strict";
-       if (null === FD) {
-         if (DD.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
-         return null
-       }
-       if ("lite" !== DD.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
-       if (! function(DD) {
-           return "strict" === DD || "allow" === DD
-         }(kD)) throw new Error(`Unknown shaderPackMode "${kD}" - use strict or allow`);
-       const sD = hD(DD);
-       if (void 0 !== sD) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${sD.trim()}`);
-       return {
-         url: FD,
-         mode: kD
-       }
- ... (3 more removed lines; see GitHub link above)
+       let {
+         race: iI,
+         close: pI
+       } = II;
+       (0, eI.usePurchasesAllowed)(), (0, DI.j)();
+       const rI = null !== (JI = iI.hyperBonus) && void 0 !== JI ? JI : null;
+       return null === rI || Date.now() >= iI.endsAtMs ? null : rI.subscribed ? (0, FI.jsx)("div", {
+         className: "TeamRaceHyperLine",
+         children: (0, FI.jsx)(zI, {
+           labelKey: "teamRace:hyperYours",
+           gems: rI.dailySuperGems
+         })
+       }) : (0, PI.j)() && (0, eI.subscriptionsSold)() ? (0, FI.jsx)(LI.c, {
+         className: "HyperRankOneOff TeamRaceHyperLine",
+         analyticsClick: {
+           id: "team_race.hyper_rank_subscribe"
+ ... (84 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L153-L167` → after: `L599-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L599-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/276.js#L599-L605) · [Before (L153-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/276.js#L153-L167)

```diff
-       var FD, kD, sD, UD;
-       const xD = JD.worldDistance;
-       if (null !== xD) {
-         if ("worldgen" !== DD.Rj.type) throw new Error(`worldDistance= needs a worldgen scene (groundTruth): ${DD.name}'s world is ${DD.Rj.type}`);
-         const [JD, FD] = xD, [kD, sD] = GD, [UD, dD] = BD;
-         if (JD < kD || JD > sD || FD < UD || FD > dD) throw new Error(`worldDistance=${JD},${FD} is outside the client's clamp (horizontal ${kD}-${sD}, vertical ${UD}-${dD})`)
-       }
-       return "worldgen" !== DD.Rj.type || null === JD.worldSeed && null === JD.worldCenter && null === xD ? DD : {
-         ...DD,
-         Rj: {
-           ...DD.Rj,
-           seed: null !== (FD = JD.worldSeed) && void 0 !== FD ? FD : DD.Rj.seed,
-           center: null !== (kD = JD.worldCenter) && void 0 !== kD ? kD : DD.Rj.center,
-           horizontalDistance: null !== (sD = null === xD || void 0 === xD ? void 0 : xD[0]) && void 0 !== sD ? sD : DD.Rj.horizontalDistance,
-           verticalDistance: null !== (UD = null === xD || void 0 === xD ? void 0 : xD[1]) && void 0 !== UD ? UD : DD.Rj.verticalDistance
+       const [iI, pI] = (0, mI.useState)(null);
+       return [null === iI ? null : (0, FI.jsx)(gJ, {
+         race: II,
+         team: iI.team,
+         piece: iI.piece,
+         back: () => {
+           pI(null)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L169` → after: `L607-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L607-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/276.js#L607-L612) · [Before (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/276.js#L169)

```diff
-       }
+       }), function(II) {
+         pI({
+           team: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JI,
+           piece: II
+         })
+       }]
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L173-L176` → after: `L616-L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L616-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/276.js#L616-L640) · [Before (L173-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/276.js#L173-L176)

```diff
-       if (null === DD) return null;
-       const JD = Number(DD);
-       if (!Number.isInteger(JD) || JD <= 0) throw new Error(`Expected a positive integer, got "${DD}"`);
-       return JD
+       let {
+         race: JI
+       } = II;
+       const {
+         t: iI
+       } = (0, EI.D)(), {
+         team: pI,
+         place: rI,
+         prizeCutoff: mI,
+         superGems: gI
+       } = JI.own, wI = NI(iI, pI);
+       if (null !== JI.result) return null;
+       if (gI > 0 && "rest" !== BI(JI, rI) || null === mI) return null;
+       const MI = Math.max(mI - gI + 1, 1);
+       return (0, FI.jsx)("span", {
+         className: "TeamRaceStanding",
+ ... (9 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L180-L183` → after: `L646-L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L646-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/276.js#L646-L745) · [Before (L180-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/276.js#L180-L183)

```diff
-       if (null === DD) return null;
-       const JD = DD.split(",").map(Number);
-       if (3 !== JD.length || JD.some((DD => !Number.isFinite(DD)))) throw new Error(`Expected x,y,z, got "${DD}"`);
-       return [JD[0], JD[1], JD[2]]
+       let {
+         race: JI,
+         team: iI,
+         row: pI,
+         rowKey: mI,
+         open: gI,
+         toggle: wI,
+         openPrize: MI,
+         rowRef: xI
+       } = II;
+       const {
+         t: kI
+       } = (0, EI.D)(), {
+         place: eI,
+         superGems: PI,
+         isOwn: DI,
+ ... (84 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L187-L190` → after: `L749-L835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L749-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/276.js#L749-L835) · [Before (L187-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/276.js#L187-L190)

```diff
-       if (null === DD) return null;
-       const JD = DD.split(",").map(Number);
-       if (2 !== JD.length || JD.some((DD => !Number.isInteger(DD) || DD <= 0))) throw new Error(`Expected worldDistance=horizontal,vertical in whole chunks, got "${DD}"`);
-       return [JD[0], JD[1]]
+       let {
+         race: JI,
+         teamState: iI,
+         share: pI,
+         lists: gI,
+         shown: wI,
+         openPrize: MI,
+         openKey: uI,
+         setOpenKey: xI,
+         scrollMemory: kI
+       } = II;
+       const {
+         t: eI
+       } = (0, EI.D)(), {
+         team: PI,
+         top: DI
+ ... (71 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L194` → after: `L839-L1562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L839-L1562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/276.js#L839-L1562) · [Before (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/276.js#L194)

```diff
-       return null === DD || "" === DD ? null : "0" !== DD && "false" !== DD
+       let {
+         race: JI,
+         lists: iI
+       } = II;
+       const {
+         t: pI
+       } = (0, EI.D)(), [gI, wI] = (0, mI.useState)(JI.own.team), [MI, uI] = wJ(JI, JI.own.team), [xI, kI] = (0, mI.useState)({
+         sun: null,
+         moon: null
+       }), eI = (II, JI) => {
+         kI((iI => ({
+           ...iI,
+           [II]: JI
+         })))
+       }, PI = (0, mI.useRef)({
+         sun: null,
+ ... (708 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/277.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/277.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592)

#### 1. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/277.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/277.js#L2)

```diff
- export const ids = [277, 278];
+ export const ids = [277];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/277.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/277.js#L4-L7)

```diff
-   38151: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       reportJsMainStall: () => dD,
-       resetJsMainStallReport: () => uD
+   38473: (II, JI, iI) => {
+     iI.d(JI, {
+       encode: () => jI
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L9-L30` → after: `L8-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L8-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/277.js#L8-L359) · [Before (L9-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/277.js#L9-L30)

```diff
-     var kD = FD(38157),
-       sD = FD(2522),
-       UD = FD(38162);
-     let xD = !1;
- 
-     function dD(DD, JD, FD, dD) {
-       xD || (xD = !0, (0, sD.reportClientError)("wasm_load", (0, UD.b)(DD, JD, FD, dD, (0, UD.d)()), "JS-mainStall", !0, kD.CAPPED_COUNTS_VISIT_CAP))
-     }
- 
-     function uD() {
-       xD = !1
-     }
-   },
-   38162: (DD, JD, FD) => {
-     FD.d(JD, {
-       b: () => xD,
- ... (6 more removed lines; see GitHub link above)
+     var pI = (II => (II[II.Border = -1] = "Border", II[II.Data = 0] = "Data", II[II.Function = 1] = "Function", II[II.Position = 2] = "Position", II[II.Timing = 3] = "Timing", II[II.Alignment = 4] = "Alignment", II))(pI || {});
+     const rI = [1, 0],
+       mI = [2, 3],
+       EI = [3, 2],
+       gI = {
+         L: [0, 1],
+         M: rI,
+         Q: mI,
+         H: EI
+       },
+       wI = /^\d*$/,
+       MI = /^[A-Z0-9 $%*+./:-]*$/,
+       uI = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
+       xI = 1,
+       kI = 40,
+       eI = [
+ ... (336 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L32-L79` → after: `L361-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L361-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/277.js#L361-L423) · [Before (L32-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/277.js#L32-L79)

```diff
-       return null !== (DD = (0, kD.v)()) && void 0 !== DD ? DD : "unknown"
-     }
- 
-     function xD(DD, JD, FD, kD, UD) {
-       const xD = null === JD ? "untimed" : `${Math.round(JD)} ms`;
-       return `frames stalled, ${FD}, gpu ${(0,sD.d)(UD)}, blocking ${xD}, drawn ${Math.round(DD)} ms apart, timers ${kD.timers}, timer gap ${Math.round(kD.longestGapMs)} ms`
-     }
-   },
-   38157: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       CAPPED_COUNTS_VISIT_CAP: () => UD,
-       reportCappedWasmFailure: () => uD,
-       reportUncappedWasmFailure: () => dD,
-       reportWasmCrash: () => sD,
-       reportWasmFailure: () => xD
-     });
- ... (32 more removed lines; see GitHub link above)
+       if (!XI) throw new Error("uqr only supports encoding string and binary data, but got: " + typeof II);
+       const qI = function(II, JI) {
+           let iI, pI, gI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
+             wI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 40,
+             MI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
+             uI = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+           if (!(xI <= gI && gI <= wI && wI <= kI) || MI < -1 || MI > 7) throw new RangeError("Invalid value");
+           for (iI = gI;; iI++) {
+             const rI = 8 * bI(iI, JI),
+               mI = NI(II, iI);
+             if (mI <= rI) {
+               pI = mI;
+               break
+             }
+             if (iI >= wI) throw new RangeError("Data too long")
+           }
+ ... (47 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/278.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/278.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/278.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/278.js#L2)

```diff
- export const ids = [278];
+ export const ids = [277, 278];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L4` → after: `L4-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L4-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/278.js#L4-L45) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/278.js#L4)

```diff
-   38157: (DD, JD, FD) => {
+   38817: (II, JI, iI) => {
+     iI.d(JI, {
+       d: () => wI
+     });
+     var pI = iI(5483),
+       rI = iI(1566),
+       mI = iI(5520),
+       EI = iI(2008),
+       gI = iI(1453);
+ 
+     function wI(II) {
+       let {
+         text: JI,
+         shareLabel: iI
+       } = II;
+       const {
+ ... (26 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L6-L10` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/278.js#L47) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/278.js#L6-L10)

```diff
-       CAPPED_COUNTS_VISIT_CAP: () => UD,
-       reportCappedWasmFailure: () => uD,
-       reportUncappedWasmFailure: () => dD,
-       reportWasmCrash: () => sD,
-       reportWasmFailure: () => xD
+       DevPhoneTestOverlay: () => LI
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L12-L21` → after: `L49-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L49-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/278.js#L49-L115) · [Before (L12-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/278.js#L12-L21)

```diff
-     var kD = FD(2522);
- 
-     function sD(DD) {
-       (0, kD.reportClientError)("wasm_load", DD.message, DD.code)
-     }
-     const UD = kD.MAX_ERRORS_PER_VISIT - 4;
- 
-     function xD(DD, JD, FD, sD) {
-       (0, kD.reportClientError)(DD, JD, FD, !1, kD.MAX_ERRORS_PER_VISIT, {
-         context: sD
+     var pI = iI(66),
+       rI = iI(38473),
+       mI = iI(908),
+       EI = iI(411),
+       gI = iI(38817),
+       wI = iI(6143),
+       MI = iI(1680),
+       uI = iI(6160),
+       xI = iI(6166),
+       kI = iI(1453);
+     const eI = "DevPhoneTest";
+ 
+     function PI() {
+       const [II, JI] = (0, pI.useState)((() => {
+         if ((0, xI.l)(window.location.hostname, (0, uI.j)())) return window.location.href;
+         const II = (0, uI.q)();
+ ... (51 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L25-L27` → after: `L119-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L119-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/278.js#L119-L160) · [Before (L25-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/278.js#L25-L27)

```diff
-     function dD(DD, JD, FD, sD) {
-       (0, kD.reportClientError)(DD, JD, FD, !1, 1 / 0, {
-         context: sD
+     function LI(II) {
+       let {
+         onDismiss: JI
+       } = II;
+       const iI = PI(),
+         rI = (0, pI.useRef)({
+           run: 0,
+           at: -1 / 0
+         });
+       (0, wI.d)("skipped"), (0, pI.useEffect)((() => ((0, MI.u)(eI, {
+         overridesPause: !0
+       }), () => {
+         (0, MI.r)(eI)
+       })), []);
+       return (0, kI.jsxs)("div", {
+         className: "DevPhoneTestOverlay",
+ ... (26 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L30-L34` → after: `L163-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L163-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/278.js#L163-L582) · [Before (L30-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/278.js#L30-L34)

```diff
- 
-     function uD(DD, JD, FD, sD) {
-       (0, kD.reportClientError)(DD, JD, FD, !1, UD, {
-         context: sD
-       })
+   },
+   38473: (II, JI, iI) => {
+     iI.d(JI, {
+       encode: () => jI
+     });
+     var pI = (II => (II[II.Border = -1] = "Border", II[II.Data = 0] = "Data", II[II.Function = 1] = "Function", II[II.Position = 2] = "Position", II[II.Timing = 3] = "Timing", II[II.Alignment = 4] = "Alignment", II))(pI || {});
+     const rI = [1, 0],
+       mI = [2, 3],
+       EI = [3, 2],
+       gI = {
+         L: [0, 1],
+         M: rI,
+         Q: mI,
+         H: EI
+       },
+       wI = /^\d*$/,
+ ... (404 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/279.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/279.js` (66 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef)

#### 1. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/279.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/279.js#L2)

```diff
- export const ids = [279, 293];
+ export const ids = [279];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L4-L13` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/279.js#L4-L8) · [Before (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/279.js#L4-L13)

```diff
-   38891: (DD, JD, FD) => {
-     FD.d(JD, {
-       e: () => zD
-     });
-     var kD = FD(953),
-       sD = FD(2235),
-       UD = FD(2227),
-       xD = FD(1447),
-       dD = FD(4639),
-       uD = FD(1349);
+   38475: function(II) {
+     var JI;
+     "undefined" !== typeof self && self, JI = function() {
+       return function(II) {
+         var JI = {};
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L15-L198` → after: `L10-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L10-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/279.js#L10-L23) · [Before (L15-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/279.js#L15-L198)

```diff
-     function pD() {
-       return (0, dD.d)(kD.F, null !== sD.appBridge.appHello && null === (0, UD.appHelloStore)())
-     }
- 
-     function zD() {
-       const {
-         t: DD
-       } = (0, xD.I)();
-       return pD() ? (0, uD.jsx)("div", {
-         className: "StoreAppUpdateLine SmallTextLight",
-         children: DD("dailyDrop:updateAppToBuy")
-       }) : null
-     }
-   },
-   38694: (DD, JD, FD) => {
-     FD.d(JD, {
- ... (168 more removed lines; see GitHub link above)
+         function iI(pI) {
+           if (JI[pI]) return JI[pI].exports;
+           var rI = JI[pI] = {
+             i: pI,
+             l: !1,
+             exports: {}
+           };
+           return II[pI].call(rI.exports, rI, rI.exports, iI), rI.l = !0, rI.exports
+         }
+         return iI.m = II, iI.c = JI, iI.d = function(II, JI, pI) {
+           iI.o(II, JI) || Object.defineProperty(II, JI, {
+             configurable: !1,
+             enumerable: !0,
+             get: pI
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L200-L274` → after: `L25-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L25-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/279.js#L25-L29) · [Before (L200-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/279.js#L200-L274)

```diff
-         })]
-       })
-     }
-     var BD = FD(2428),
-       LD = FD(38694),
-       SD = FD(1385),
-       fD = FD(3016),
-       nD = FD(18),
-       qD = FD(6738),
-       ID = FD(2983),
-       cD = FD(1788),
-       CD = FD(4682),
-       ZD = FD(4701);
-     const VD = 24,
-       bD = Math.PI / 180;
- 
- ... (59 more removed lines; see GitHub link above)
+         }, iI.n = function(II) {
+           var JI = II && II.__esModule ? function() {
+             return II.default
+           } : function() {
+             return II
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L276-L293` → after: `L31-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L31-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/279.js#L31-L61) · [Before (L276-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/279.js#L276-L293)

```diff
-           document.addEventListener("visibilitychange", JD)
-         })) : Promise.resolve());
-         const FD = Math.min(JD(), ED);
-         if (FD <= 0) return null;
-         const kD = await DD.captureFrame(FD);
-         if (null !== kD || !aD()) return null !== kD && MD(kD) ? (ND(kD), null) : kD
-       }
-     }
-     async function HD(DD, JD) {
-       const FD = performance.now();
-       let kD = 0,
-         sD = aD() ? FD : null;
-       const UD = () => {
-           aD() ? sD ??= performance.now() : null !== sD && (kD += performance.now() - sD, sD = null)
-         },
-         xD = () => {
- ... (2 more removed lines; see GitHub link above)
+           return iI.d(JI, "a", JI), JI
+         }, iI.o = function(II, JI) {
+           return Object.prototype.hasOwnProperty.call(II, JI)
+         }, iI.p = "", iI(iI.s = 3)
+       }([function(II, JI, iI) {
+         Object.defineProperty(JI, "__esModule", {
+           value: !0
+         });
+         var pI = function() {
+           function II(II, JI) {
+             this.width = JI, this.height = II.length / JI, this.data = II
+           }
+           return II.createEmpty = function(JI, iI) {
+             return new II(new Uint8ClampedArray(JI * iI), JI)
+           }, II.prototype.get = function(II, JI) {
+             return !(II < 0 || II >= this.width || JI < 0 || JI >= this.height) && !!this.data[JI * this.width + II]
+ ... (15 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L295-L317` → after: `L63-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L63-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/279.js#L63-L158) · [Before (L295-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/279.js#L295-L317)

```diff
-       document.addEventListener("visibilitychange", UD);
-       try {
-         let FD = await RD(DD);
-         for (; null === FD && JD() && xD() > 0;) FD = await RD(DD, xD);
-         return FD
-       } finally {
-         document.removeEventListener("visibilitychange", UD)
-       }
-     }
-     var oD = FD(4108);
-     const gD = 1e4;
- 
-     function vD(DD) {
-       let {
-         cosmetics: JD
-       } = DD;
- ... (7 more removed lines; see GitHub link above)
+         var rI = function() {
+           function II(II, JI, iI) {
+             this.primitive = II, this.size = JI, this.generatorBase = iI, this.expTable = new Array(this.size), this.logTable = new Array(this.size);
+             for (var rI = 1, mI = 0; mI < this.size; mI++) this.expTable[mI] = rI, (rI *= 2) >= this.size && (rI = (rI ^ this.primitive) & this.size - 1);
+             for (mI = 0; mI < this.size - 1; mI++) this.logTable[this.expTable[mI]] = mI;
+             this.zero = new pI.default(this, Uint8ClampedArray.from([0])), this.one = new pI.default(this, Uint8ClampedArray.from([1]))
+           }
+           return II.prototype.multiply = function(II, JI) {
+             return 0 === II || 0 === JI ? 0 : this.expTable[(this.logTable[II] + this.logTable[JI]) % (this.size - 1)]
+           }, II.prototype.inverse = function(II) {
+             if (0 === II) throw new Error("Can't invert 0");
+             return this.expTable[this.size - this.logTable[II] - 1]
+           }, II.prototype.buildMonomial = function(II, JI) {
+             if (II < 0) throw new Error("Invalid monomial degree less than 0");
+             if (0 === JI) return this.zero;
+             var iI = new Uint8ClampedArray(II + 1);
+ ... (80 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L319-L358` → after: `L160-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L160-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/279.js#L160-L182) · [Before (L319-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/279.js#L319-L358)

```diff
-     function PD(DD) {
-       let {
-         worn: JD,
-         BD: FD,
-         LD: sD,
-         prompting: dD,
-         className: uD
-       } = DD;
-       const {
-         t: pD
-       } = (0, kD.I)(), tD = (0, xD.useRef)(null), [eD, yD] = (0, xD.useState)(null), [hD, GD] = (0, xD.useState)(!1), BD = (0, xD.useMemo)((() => ({
-         ...JD,
-         [FD]: sD
-       })), [JD, FD, sD]), LD = (0, xD.useRef)([]), SD = (0, xD.useRef)(null), fD = (0, xD.useRef)(0), nD = (0, xD.useRef)(null), qD = (0, xD.useRef)(!0), ID = (0, xD.useCallback)((() => {
-         const DD = SD.current,
-           JD = LD.current,
- ... (24 more removed lines; see GitHub link above)
+         function gI(II) {
+           var JI = EI.locate(II);
+           if (!JI) return null;
+           for (var iI = 0, pI = JI; iI < pI.length; iI++) {
+             var gI = pI[iI],
+               wI = mI.extract(II, gI),
+               MI = rI.decode(wI.matrix);
+             if (MI) return {
+               binaryData: MI.bytes,
+               data: MI.text,
+               chunks: MI.chunks,
+               version: MI.version,
+               location: {
+                 topRightCorner: wI.mappingFunction(gI.dimension, 0),
+                 topLeftCorner: wI.mappingFunction(0, 0),
+                 bottomRightCorner: wI.mappingFunction(gI.dimension, gI.dimension),
+ ... (7 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L360-L361` → after: `L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/279.js#L184) · [Before (L360-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/279.js#L360-L361)

```diff
-           if (null !== FD) LD.current[UD] = FD, sD++, 0 === UD && yD("stills");
-           else if (0 === UD) break
+           return null
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L363-L511` → after: `L186-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L186-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/279.js#L186-L188) · [Before (L363-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/279.js#L363-L511)

```diff
-         sD > 0 && console.info(`Lucky Skin Block's Before: ${sD} stills in ${Math.round(performance.now()-FD)} ms`)
-       }
- 
-       function ED(DD) {
-         var JD, FD;
-         (null === (JD = nD.current) || void 0 === JD ? void 0 : JD.pointerId) === DD.pointerId && (nD.current = null, qD.current || (fD.current = mD(fD.current, LD.current), ID(), null === (FD = tD.current) || void 0 === FD || FD.turnCamera(fD.current)))
-       }(0, xD.useEffect)((() => {
-         "stills" === eD && ID()
-       }), [eD, ID]), (0, xD.useEffect)((() => () => {
-         for (const DD of LD.current) DD && ND(DD);
-         LD.current = []
-       }), []);
-       const YD = dD,
-         MD = YD ? {
-           onPointerDown: DD => {
-             null === nD.current && (DD.currentTarget.setPointerCapture(DD.pointerId), nD.current = {
- ... (133 more removed lines; see GitHub link above)
+         var wI = {
+           inversionAttempts: "attemptBoth"
+         };
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L513-L524` → after: `L190-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L190-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/279.js#L190-L202) · [Before (L513-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/279.js#L513-L524)

```diff
-       function ND(DD) {
-         null !== mD && (0, lD.e)(mD, DD), FD()
-       }(0, xD.useEffect)((() => {
-         (0, UD.t)("daily_drop.reveal_step", eD)
-       }), [eD]), (0, xD.useEffect)((() => {
-         const DD = XD[eD];
-         if (void 0 === DD) return;
-         const JD = setTimeout((() => {
-           yD(QD[eD])
-         }), DD);
-         return () => {
-           clearTimeout(JD)
+         function MI(II, JI, iI, rI) {
+           void 0 === rI && (rI = {});
+           var mI = wI;
+           Object.keys(mI || {}).forEach((function(II) {
+             mI[II] = rI[II] || mI[II]
+           }));
+           var EI = "attemptBoth" === mI.inversionAttempts || "invertFirst" === mI.inversionAttempts,
+             MI = "onlyInvert" === mI.inversionAttempts || "invertFirst" === mI.inversionAttempts,
+             uI = pI.binarize(II, JI, iI, EI),
+             xI = uI.binarized,
+             kI = uI.inverted,
+             eI = gI(MI ? kI : xI);
+           return eI || "attemptBoth" !== mI.inversionAttempts && "invertFirst" !== mI.inversionAttempts || (eI = gI(MI ? xI : kI)), eI
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L526-L695` → after: `L204-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L204-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/279.js#L204-L209) · [Before (L526-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/279.js#L526-L695)

```diff
-       }), [eD]);
-       const aD = sD(`dailyDrop:kind_${CD.BD}`),
-         RD = uD && sD("dailyDrop:collected", {
-           count: uD.collected.length,
-           total: uD.total
-         }),
-         HD = "revealed" === eD || "shrinking" === eD,
-         oD = "equip" !== eD && "remind" !== eD;
-       return (0, rD.jsx)(qD.d, {
-         className: "DailyDropRevealScreen",
-         close: "remind" === eD ? () => {
-           ND(!1)
-         } : FD,
-         togglePointerLock: !1,
-         closeOnPressBackground: !1,
-         children: (0, rD.jsxs)(jD.e, {
- ... (154 more removed lines; see GitHub link above)
+         MI.default = MI, JI.default = MI
+       }, function(II, JI, iI) {
+         Object.defineProperty(JI, "__esModule", {
+           value: !0
+         });
+         var pI = iI(0);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L697-L698` → after: `L211-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/279.js#L211-L212) · [Before (L697-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/279.js#L697-L698)

```diff
-         function SD() {
-           null !== yD.current && (yD.current = null, eD(null))
+         function rI(II, JI, iI) {
+           return II < JI ? JI : II > iI ? iI : II
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L700-L723` → after: `L214-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L214-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/279.js#L214-L246) · [Before (L700-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/279.js#L700-L723)

```diff
-         return LD.current = DD, {
-           state: FD,
-           view: kD,
-           claiming: sD,
-           claimFailed: zD,
-           reveal: tD,
-           open: async function() {
-             if (!BD.current) {
-               BD.current = !0, pD(!0), jD(!1);
-               try {
-                 const {
-                   state: DD,
-                   drop: JD
-                 } = await (0, UD.e)();
-                 if (null === DD || null === JD) return;
-                 if (!LD.current) return;
- ... (8 more removed lines; see GitHub link above)
+         var mI = function() {
+           function II(II, JI) {
+             this.width = II, this.data = new Uint8ClampedArray(II * JI)
+           }
+           return II.prototype.get = function(II, JI) {
+             return this.data[JI * this.width + II]
+           }, II.prototype.set = function(II, JI, iI) {
+             this.data[JI * this.width + II] = iI
+           }, II
+         }();
+         JI.binarize = function(II, JI, iI, EI) {
+           if (II.length !== JI * iI * 4) throw new Error("Malformed data passed to binarizer.");
+           for (var gI = new mI(JI, iI), wI = 0; wI < JI; wI++)
+             for (var MI = 0; MI < iI; MI++) {
+               var uI = II[4 * (MI * JI + wI) + 0],
+                 xI = II[4 * (MI * JI + wI) + 1],
+ ... (17 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L726-L727` → after: `L264-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L264-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/279.js#L264-L269) · [Before (L726-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/279.js#L726-L727)

```diff
-           },
-           closeReveal: SD
+           return EI ? {
+             binarized: cI,
+             inverted: nI
+           } : {
+             binarized: cI
+           }
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L729-L787` → after: `L271-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L271-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/279.js#L271-L278) · [Before (L729-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/279.js#L729-L787)

```diff
-       }(DD, JD);
-       return {
-         shown: (0, UD.p)(sD.view) || null !== sD.reveal,
-         tile: sD.state && sD.view && (0, rD.jsx)(GD, {
-           state: sD.state,
-           view: sD.view,
-           claiming: sD.claiming,
-           onOpen: sD.open
-         }),
-         claimFailed: sD.claimFailed && (0, rD.jsx)("div", {
-           className: "StoreNotice StoreNoticeError",
-           children: FD("dailyDrop:claimFailed")
-         }),
-         reveal: sD.reveal && (0, rD.jsx)(wD, {
-           drop: sD.reveal.drop,
-           onClose: sD.closeReveal
- ... (43 more removed lines; see GitHub link above)
+       }, function(II, JI, iI) {
+         Object.defineProperty(JI, "__esModule", {
+           value: !0
+         });
+         var pI = iI(0),
+           rI = iI(6),
+           mI = iI(9),
+           EI = iI(10);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L789-L799` → after: `L280-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L280-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/279.js#L280-L282) · [Before (L789-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/279.js#L789-L799)

```diff
-     function eD(DD) {
-       return async function(DD) {
-         if (DD.remindersOn || (0, kD.i)(kD.e.get("gameState"))) return null;
-         const JD = await tD();
-         if (null !== uD.h.getItem(JD)) return null;
-         const [FD, xD] = await Promise.all([(0, UD.f)().catch((DD => (console.error("Couldn't tell whether this device can take push notifications:", DD), null))), hD()]);
-         if (null === FD && !xD) return null;
-         if (null !== FD && ((0, sD.c)() || (0, UD.j)())) return null;
-         return {
-           askedKey: JD,
-           requester: FD
+         function gI(II, JI) {
+           for (var iI = II ^ JI, pI = 0; iI;) pI++, iI &= iI - 1;
+           return pI
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L808-L845` → after: `L285-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L285-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/279.js#L285-L286) · [Before (L808-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/279.js#L808-L845)

```diff
-     function hD() {
-       return (0, dD.c)().then((DD => DD.app + DD.browser + DD.msnPlay > 0), (DD => (console.error("Couldn't tell where push notifications reach this account:", DD), !0)))
-     }
-     async function rD(DD) {
-       const JD = (0, zD.v)({
-           remindersOn: !0
-         }),
-         FD = null === DD ? Promise.resolve() : DD(),
-         [kD, sD] = await Promise.allSettled([JD, FD]);
-       "rejected" === kD.status && console.error("Failed to turn on Lucky Skin Block reminders:", kD.reason), "rejected" === sD.status && console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", sD.reason), "rejected" !== kD.status && "rejected" !== sD … [truncated]
-         translationKey: "dailyDrop:remindFailed"
-       })
-     }
- 
-     function GD() {
-       tD().then((DD => {
- ... (22 more removed lines; see GitHub link above)
+         function wI(II, JI) {
+           return JI << 1 | II
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L847-L924` → after: `L288-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L288-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/279.js#L288-L507) · [Before (L847-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/279.js#L847-L924)

```diff
-       })
-     }
-   },
-   38683: (DD, JD, FD) => {
-     FD.d(JD, {
-       b: () => GD,
-       e: () => eD
-     });
-     var kD = FD(66),
-       sD = FD(105),
-       UD = FD(5864),
-       xD = FD(1447),
-       dD = FD(1788),
-       uD = FD(1530),
-       pD = FD(1862),
-       zD = FD(38681),
- ... (62 more removed lines; see GitHub link above)
+         var MI = [{
+             bits: 21522,
+             formatInfo: {
+               errorCorrectionLevel: 1,
+               dataMask: 0
+             }
+           }, {
+             bits: 20773,
+             formatInfo: {
+               errorCorrectionLevel: 1,
+               dataMask: 1
+             }
+           }, {
+             bits: 24188,
+             formatInfo: {
+               errorCorrectionLevel: 1,
+ ... (204 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L926-L928` → after: `L509-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L509-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/279.js#L509-L521) · [Before (L926-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/279.js#L926-L928)

```diff
-                 return {
-                   files: kD,
-                   refusal: sD
+               return iI.setRegion(6, 9, 1, JI - 17, !0), iI.setRegion(9, 6, JI - 17, 1, !0), II.versionNumber > 6 && (iI.setRegion(JI - 11, 0, 3, 6, !0), iI.setRegion(0, JI - 11, 6, 3, !0)), iI
+             }(JI), gI = [], MI = 0, xI = 0, kI = !0, eI = mI - 1; eI > 0; eI -= 2) {
+             6 === eI && eI--;
+             for (var PI = 0; PI < mI; PI++)
+               for (var DI = kI ? mI - 1 - PI : PI, LI = 0; LI < 2; LI++) {
+                 var XI = eI - LI;
+                 if (!EI.get(XI, DI)) {
+                   xI++;
+                   var HI = II.get(XI, DI);
+                   rI({
+                     y: DI,
+                     x: XI
+                   }) && (HI = !HI), MI = wI(HI, MI), 8 === xI && (gI.push(MI), xI = 0, MI = 0)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L930-L1107` → after: `L523-L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L523-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/279.js#L523-L526) · [Before (L930-L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/279.js#L930-L1107)

```diff
-               }(JD, UD, sD);
-               LD(xD.refusal), FD(xD.files)
-             }
-           }), (0, jD.jsx)(pD.h, {
-             className: "PlayerFeedbackAttachButton",
-             disabled: eD || JD.length >= sD.maxFiles,
-             padMouseOnly: !0,
-             onClick: () => {
-               (0, UD.e)(GD.current)
-             },
-             children: yD("feedback:attach")
-           })]
-         }), JD.length > 0 && (0, jD.jsx)("ul", {
-           className: "PlayerFeedbackFiles",
-           "data-replay-redact": !0,
-           children: JD.map(((DD, kD) => {
- ... (162 more removed lines; see GitHub link above)
+               }
+             kI = !kI
+           }
+           return gI
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L1203-L1251` → after: `L529-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L529-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/279.js#L529-L543) · [Before (L1203-L1251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/279.js#L1203-L1251)

```diff
-     function LD(DD) {
-       let {
-         close: JD
-       } = DD;
-       const {
-         t: FD
-       } = (0, dD.I)(), [UD, xD] = (0, kD.useState)(!1), uD = (yD = window.location.origin, rD = FD("giftCard:heading"), {
-         link: `${yD}${sD.f}`,
-         text: rD
-       });
-       var yD, rD;
-       return (0, BD.jsxs)("div", {
-         className: "GiftCardExitPrompt",
-         children: [(0, BD.jsx)(eD.c, {
-           children: FD("giftCardExitPrompt:title")
-         }), (0, BD.jsx)("div", {
- ... (33 more removed lines; see GitHub link above)
+         function kI(II) {
+           var JI = function(II) {
+             var JI = II.height,
+               iI = Math.floor((JI - 17) / 4);
+             if (iI <= 6) return EI.VERSIONS[iI - 1];
+             for (var pI = 0, rI = 5; rI >= 0; rI--)
+               for (var mI = JI - 9; mI >= JI - 11; mI--) pI = wI(II.get(mI, rI), pI);
+             var MI = 0;
+             for (mI = 5; mI >= 0; mI--)
+               for (rI = JI - 9; rI >= JI - 11; rI--) MI = wI(II.get(mI, rI), MI);
+             for (var uI, xI = 1 / 0, kI = 0, eI = EI.VERSIONS; kI < eI.length; kI++) {
+               var PI = eI[kI];
+               if (PI.infoBits === pI || PI.infoBits === MI) return PI;
+               var DI = gI(pI, PI.infoBits);
+               DI < xI && (uI = PI, xI = DI), (DI = gI(MI, PI.infoBits)) < xI && (uI = PI, xI = DI)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L1253-L1544` → after: `L545-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L545-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/279.js#L545-L561) · [Before (L1253-L1544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/279.js#L1253-L1544)

```diff
-           }), FD("giftCardExitPrompt:neverAgain")]
-         }), (0, BD.jsx)(jD.S, {
-           className: "GiftCardExitPromptCancel",
-           onClick: JD,
-           children: FD("general:cancel")
-         })]
-       })
-     }
- 
-     function SD(DD) {
-       const JD = (0, rD.n)(),
-         FD = (0, kD.useRef)(null);
-       (0, kD.useEffect)((() => {
-         var kD, sD;
-         if (DD) return void(FD.current = (0, hD.g)());
-         const dD = FD.current;
- ... (276 more removed lines; see GitHub link above)
+             return xI <= 3 ? uI : void 0
+           }(II);
+           if (!JI) return null;
+           var iI = function(II) {
+             for (var JI = 0, iI = 0; iI <= 8; iI++) 6 !== iI && (JI = wI(II.get(iI, 8), JI));
+             for (var pI = 7; pI >= 0; pI--) 6 !== pI && (JI = wI(II.get(8, pI), JI));
+             var rI = II.height,
+               mI = 0;
+             for (pI = rI - 1; pI >= rI - 7; pI--) mI = wI(II.get(8, pI), mI);
+             for (iI = rI - 8; iI < rI; iI++) mI = wI(II.get(iI, 8), mI);
+             for (var EI = 1 / 0, uI = null, xI = 0, kI = MI; xI < kI.length; xI++) {
+               var eI = kI[xI],
+                 PI = eI.bits,
+                 DI = eI.formatInfo;
+               if (PI === JI || PI === mI) return DI;
+               var LI = gI(JI, PI);
+ ... (1 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L1546-L1716` → after: `L563-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L563-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/279.js#L563-L582) · [Before (L1546-L1716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/279.js#L1546-L1716)

```diff
-           })]
-         }, DD.pack.packageId))), zD && (0, yD.jsx)("div", {
-           className: "NewPlayerDealUnder",
-           children: (0, yD.jsx)(dD.e, {
-             level: 2,
-             as: "span",
-             className: "NewPlayerDealLimit",
-             children: tD("newPlayerDeal:limit")
-           })
-         })]
-       })
-     }
-   },
-   38931: (DD, JD, FD) => {
-     FD.d(JD, {
-       c: () => tD
- ... (155 more removed lines; see GitHub link above)
+             return EI <= 3 ? uI : null
+           }(II);
+           if (!iI) return null;
+           var pI = function(II, JI, iI) {
+             var pI = JI.errorCorrectionLevels[iI],
+               rI = [],
+               mI = 0;
+             if (pI.ecBlocks.forEach((function(II) {
+                 for (var JI = 0; JI < II.numBlocks; JI++) rI.push({
+                   numDataCodewords: II.dataCodewordsPerBlock,
+                   codewords: []
+                 }), mI += II.dataCodewordsPerBlock + pI.ecCodewordsPerBlock
+               })), II.length < mI) return null;
+             II = II.slice(0, mI);
+             for (var EI = pI.ecBlocks[0].dataCodewordsPerBlock, gI = 0; gI < EI; gI++)
+               for (var wI = 0, MI = rI; wI < MI.length; wI++) MI[wI].codewords.push(II.shift());
+ ... (4 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L1718-L1747` → after: `L584-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L584-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/279.js#L584-L601) · [Before (L1718-L1747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/279.js#L1718-L1747)

```diff
-           }(UD), null, "newPlayerDeal", {
-             followPending: !1
-           }).then((DD => {
-             ! function(DD, JD, FD) {
-               const sD = (0, GD.e)(JD);
-               switch (DD.kind) {
-                 case "completed":
-                   nD(sD, FD);
-                   break;
-                 case "pending":
-                 case "blocked":
-                   fD.followForPage(DD.intentId, (() => {
-                     hD.premiumCurrencyWalletStore.refresh(), nD(sD, FD)
-                   }));
-                   break;
-                 case "unknownPackage":
- ... (14 more removed lines; see GitHub link above)
+             for (; II.length > 0;)
+               for (var kI = 0, eI = rI; kI < eI.length; kI++) eI[kI].codewords.push(II.shift());
+             return rI
+           }(xI(II, JI, iI), JI, iI.errorCorrectionLevel);
+           if (!pI) return null;
+           for (var uI = pI.reduce((function(II, JI) {
+               return II + JI.numDataCodewords
+             }), 0), kI = new Uint8ClampedArray(uI), eI = 0, PI = 0, DI = pI; PI < DI.length; PI++) {
+             var LI = DI[PI],
+               XI = mI.decode(LI.codewords, LI.codewords.length - LI.numDataCodewords);
+             if (!XI) return null;
+             for (var HI = 0; HI < LI.numDataCodewords; HI++) kI[eI++] = XI[HI]
+           }
+           try {
+             return rI.decode(kI, JI.versionNumber)
+           } catch (qI) {
+ ... (2 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L1749-L2195` → after: `L603-L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L603-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/279.js#L603-L609) · [Before (L1749-L2195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/279.js#L1749-L2195)

```diff
-       }
-     }
-   },
-   38991: (DD, JD, FD) => {
-     FD.d(JD, {
-       e: () => PD
-     });
-     FD(38993);
-     var kD = FD(1447),
-       sD = FD(6867),
-       UD = FD(1875),
-       xD = FD(1385),
-       dD = FD(1319),
-       uD = FD.n(dD),
-       pD = FD(1530),
-       zD = FD(1788),
- ... (431 more removed lines; see GitHub link above)
+         JI.decode = function(II) {
+           if (null == II) return null;
+           var JI = kI(II);
+           if (JI) return JI;
+           for (var iI = 0; iI < II.width; iI++)
+             for (var pI = iI + 1; pI < II.height; pI++) II.get(iI, pI) !== II.get(pI, iI) && (II.set(iI, pI, !II.get(iI, pI)), II.set(pI, iI, !II.get(pI, iI)));
+           return kI(II)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L2197-L2201` → after: `L611-L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L611-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/279.js#L611-L656) · [Before (L2197-L2201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/279.js#L2197-L2201)

```diff
-       });
-       const jD = [...FD.topPacks].sort(((DD, JD) => DD.places - JD.places));
-       for (const {
-           pack: kD,
-           places: xD
+       }, function(II, JI, iI) {
+         Object.defineProperty(JI, "__esModule", {
+           value: !0
+         });
+         var pI, rI, mI = iI(7),
+           EI = iI(8);
+ 
+         function gI(II, JI) {
+           for (var iI = [], pI = "", rI = [10, 12, 14][JI], mI = II.readBits(rI); mI >= 3;) {
+             if ((MI = II.readBits(10)) >= 1e3) throw new Error("Invalid numeric value above 999");
+             var EI = Math.floor(MI / 100),
+               gI = Math.floor(MI / 10) % 10,
+               wI = MI % 10;
+             iI.push(48 + EI, 48 + gI, 48 + wI), pI += EI.toString() + gI.toString() + wI.toString(), mI -= 3
+           }
+           if (2 === mI) {
+ ... (30 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L2706-L2722` → after: `L659-L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L659-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/279.js#L659-L673) · [Before (L2706-L2722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/279.js#L2706-L2722)

```diff
-     function qD(DD, JD) {
-       if (null !== DD && "site" !== DD) return JD("disableChat" === DD ? "settingsMenu:chatOffOnCrazyGames" : "settingsMenu:chatUnavailable")
-     }
-     const ID = (0, kD.memo)((function(DD) {
-       let {
-         inGame: JD
-       } = DD;
-       const {
-         t: FD,
-         selectedLanguage: kD
-       } = (0, sD.I)(), {
-         clientEscMenuOptions: rD,
-         showDebugOverlay: GD,
-         isTouchScreen: BD
-       } = (0, UD.p)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), LD = (0, eD.n)("hideCoordinates"), ID = (0, jD.h)();
-       let cD = "settingsMenu:showCoordinates",
- ... (1 more removed lines; see GitHub link above)
+         function uI(II, JI) {
+           for (var iI = [], pI = "", rI = [8, 16, 16][JI], mI = II.readBits(rI), EI = 0; EI < mI; EI++) {
+             var gI = II.readBits(8);
+             iI.push(gI)
+           }
+           try {
+             pI += decodeURIComponent(iI.map((function(II) {
+               return "%" + ("0" + II.toString(16)).substr(-2)
+             })).join(""))
+           } catch (wI) {}
+           return {
+             bytes: iI,
+             text: pI
+           }
+         }
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L2724-L2786` → after: `L675-L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L675-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/279.js#L675-L679) · [Before (L2724-L2786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/279.js#L2724-L2786)

```diff
-       function ZD(DD) {
-         const JD = new Intl.DisplayNames([DD], {
-           type: "language"
-         }).of(DD);
-         return JD.charAt(0).toUpperCase() + JD.slice(1)
-       }
-       return LD && (cD = "settingsMenu:showCoordinatesHidden", CD = "settingsMenu:showChunkCoordinatesHidden"), (0, SD.jsxs)("div", {
-         className: "SettingsMenuRightInner",
-         children: [(0, SD.jsx)(fD, {}), JD && xD.featureFlags.canUseInviteLinks && (0, SD.jsxs)("div", {
-           className: "SettingBox",
-           children: [(0, SD.jsx)("div", {
-             className: "SettingsMenuInviteHeader",
-             children: FD("settingsMenu:inviteLink")
-           }), (0, SD.jsx)(dD.d, {})]
-         }), (0, SD.jsxs)("div", {
-           className: "SettingBox",
- ... (47 more removed lines; see GitHub link above)
+         function xI(II, JI) {
+           for (var iI = [], pI = "", rI = [8, 10, 12][JI], mI = II.readBits(rI), gI = 0; gI < mI; gI++) {
+             var wI = II.readBits(13),
+               MI = Math.floor(wI / 192) << 8 | wI % 192;
+             MI += MI < 7936 ? 33088 : 49472, iI.push(MI >> 8, 255 & MI), pI += String.fromCharCode(EI.shiftJISTable[MI])
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L2788-L2804` → after: `L681-L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L681-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/279.js#L681-L712) · [Before (L2788-L2804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/279.js#L2788-L2804)

```diff
-         }), (0, SD.jsxs)("div", {
-           className: "SettingBoxGroup",
-           children: [(0, SD.jsx)(tD.d, {
-             label: FD(cD),
-             checked: rD.showCoordinates,
-             onClick: DD => {
-               UD.e.setClientEscMenuOptions({
-                 showCoordinates: DD
-               })
-             },
-             disabled: LD
-           }), (0, SD.jsx)(tD.d, {
-             label: FD(CD),
-             checked: rD.showChunkCoordinates,
-             onClick: DD => {
-               UD.e.setClientEscMenuOptions({
- ... (1 more removed lines; see GitHub link above)
+           return {
+             bytes: iI,
+             text: pI
+           }
+         }
+         JI.decode = function(II, JI) {
+           for (var iI, EI, wI, kI, eI = new mI.BitStream(II), PI = JI <= 9 ? 0 : JI <= 26 ? 1 : 2, DI = {
+               text: "",
+               bytes: [],
+               chunks: [],
+               version: JI
+             }; eI.available() >= 4;) {
+             var LI = eI.readBits(4);
+             if (LI === rI.Terminator) return DI;
+             if (LI === rI.ECI) 0 === eI.readBits(1) ? DI.chunks.push({
+               type: pI.ECI,
+ ... (16 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L2806-L2813` → after: `L714-L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L714-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/279.js#L714-L718) · [Before (L2806-L2813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/279.js#L2806-L2813)

```diff
-             },
-             disabled: LD
-           }), (0, SD.jsx)(tD.d, {
-             label: FD("settingsMenu:showFps"),
-             checked: rD.showFPS,
-             onClick: DD => {
-               UD.e.setClientEscMenuOptions({
-                 showFPS: DD
+             } else if (LI === rI.Alphanumeric) {
+               var HI = MI(eI, PI);
+               DI.text += HI.text, (EI = DI.bytes).push.apply(EI, HI.bytes), DI.chunks.push({
+                 type: pI.Alphanumeric,
+                 text: HI.text
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L2815-L2821` → after: `L720-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L720-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/279.js#L720-L725) · [Before (L2815-L2821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/279.js#L2815-L2821)

```diff
-             }
-           }), "site" !== ID && (0, SD.jsx)(tD.d, {
-             label: FD("settingsMenu:showChat"),
-             checked: null === ID && rD.showChat,
-             onClick: DD => {
-               UD.e.setClientEscMenuOptions({
-                 showChat: DD
+             } else if (LI === rI.Byte) {
+               var qI = uI(eI, PI);
+               DI.text += qI.text, (wI = DI.bytes).push.apply(wI, qI.bytes), DI.chunks.push({
+                 type: pI.Byte,
+                 bytes: qI.bytes,
+                 text: qI.text
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L2823-L2831` → after: `L727-L732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L727-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/279.js#L727-L732) · [Before (L2823-L2831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/279.js#L2823-L2831)

```diff
-             },
-             disabled: null !== ID,
-             note: qD(ID, FD)
-           }), (0, SD.jsx)(tD.d, {
-             label: FD("settingsMenu:showDebugOverlay"),
-             checked: GD,
-             onClick: DD => {
-               UD.e.set({
-                 showDebugOverlay: DD
+             } else if (LI === rI.Kanji) {
+               var hI = xI(eI, PI);
+               DI.text += hI.text, (kI = DI.bytes).push.apply(kI, hI.bytes), DI.chunks.push({
+                 type: pI.Kanji,
+                 bytes: hI.bytes,
+                 text: hI.text
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L2834-L2840` → after: `L735-L753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L735-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/279.js#L735-L753) · [Before (L2834-L2840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/279.js#L2834-L2840)

```diff
-           }), (0, SD.jsx)(tD.d, {
-             label: FD("settingsMenu:showNewItemIndicator"),
-             checked: rD.showNewItemIndicator,
-             onClick: DD => {
-               UD.e.setClientEscMenuOptions({
-                 showNewItemIndicator: DD
-               })
+           }
+           if (0 === eI.available() || 0 === eI.readBits(eI.available())) return DI
+         }
+       }, function(II, JI, iI) {
+         Object.defineProperty(JI, "__esModule", {
+           value: !0
+         });
+         var pI = function() {
+           function II(II) {
+             this.byteOffset = 0, this.bitOffset = 0, this.bytes = II
+           }
+           return II.prototype.readBits = function(II) {
+             if (II < 1 || II > 32 || II > this.available()) throw new Error("Cannot read " + II.toString() + " bits");
+             var JI = 0;
+             if (this.bitOffset > 0) {
+               var iI = 8 - this.bitOffset,
+ ... (3 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L2842-L5174` → after: `L755-L758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L755-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/279.js#L755-L758) · [Before (L2842-L5174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/279.js#L2842-L5174)

```diff
-           }), (0, SD.jsx)(tD.d, {
-             label: FD("settingsMenu:showTeamSymbols"),
-             checked: rD.showTeamSymbols,
-             onClick: DD => {
-               UD.e.setClientEscMenuOptions({
-                 showTeamSymbols: DD
-               })
-             },
-             circleInfoText: FD("settingsMenu:showTeamSymbolsInfo")
-           })]
-         })]
-       })
-     }))
-   },
-   38551: (DD, JD, FD) => {
-     FD.d(JD, {
- ... (2317 more removed lines; see GitHub link above)
+             if (II > 0) {
+               for (; II >= 8;) JI = JI << 8 | 255 & this.bytes[this.byteOffset], this.byteOffset++, II -= 8;
+               var mI;
+               if (II > 0) rI = 255 >> (mI = 8 - II) << mI, JI = JI << II | (this.bytes[this.byteOffset] & rI) >> mI, this.bitOffset += II
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L5176-L5994` → after: `L760-L7806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L760-L7806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/279.js#L760-L7806) · [Before (L5176-L5994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/279.js#L5176-L5994)

```diff
-           }, DD.key)))
-         }) : uD ? (0, qD.jsx)(kJ, {
-           entry: uD
-         }) : (0, qD.jsx)(JJ, {
-           count: 3
-         })
-       })
-     }
- 
-     function xF() {
-       var DD;
-       const {
-         t: JD
-       } = (0, YD.I)(), FD = cJ(), kD = eJ(null === (DD = FD.shopInfo[FD.categoryKey]) || void 0 === DD ? void 0 : DD.items, "myOrder");
-       return 0 === kD.length ? (0, qD.jsx)("div", {
-         className: "SmpScreen",
- ... (803 more removed lines; see GitHub link above)
+             return JI
+           }, II.prototype.available = function() {
+             return 8 * (this.bytes.length - this.byteOffset) - this.bitOffset
+           }, II
+         }();
+         JI.BitStream = pI
+       }, function(II, JI, iI) {
+         Object.defineProperty(JI, "__esModule", {
+           value: !0
+         }), JI.shiftJISTable = {
+           32: 32,
+           33: 33,
+           34: 34,
+           35: 35,
+           36: 36,
+           37: 37,
+ ... (7031 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L5996-L6377` → after: `L7808-L7819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR7808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L7808-L7819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/279.js#L7808-L7819) · [Before (L5996-L6377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/279.js#L5996-L6377)

```diff
-       }), [pD]), (0, qD.jsxs)("div", {
-         className: "BedwarsQuickBuyEditBar",
-         children: [(0, qD.jsx)("span", {
-           className: "BedwarsQuickBuyEditLabel",
-           children: uD("bedwarsShop:editing")
-         }), (0, qD.jsxs)(kD.e, {
-           level: 2,
-           surface: "sunken",
-           as: "span",
-           className: UD()("BedwarsQuickBuyEditCount", {
-             BedwarsQuickBuyEditCountFull: JD >= FD
-           }),
-           title: uD("bedwarsShop:pinnedCount", {
-             pinned: JD,
-             max: FD
-           }),
- ... (366 more removed lines; see GitHub link above)
+       }, function(II, JI, iI) {
+         Object.defineProperty(JI, "__esModule", {
+           value: !0
+         });
+         var pI = iI(1),
+           rI = iI(2);
+         JI.decode = function(II, JI) {
+           var iI = new Uint8ClampedArray(II.length);
+           iI.set(II);
+           for (var mI = new pI.default(285, 256, 0), EI = new rI.default(mI, iI), gI = new Uint8ClampedArray(JI), wI = !1, MI = 0; MI < JI; MI++) {
+             var uI = EI.evaluateAt(mI.exp(MI + mI.generatorBase));
+             gI[gI.length - 1 - MI] = uI, 0 !== uI && (wI = !0)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L6379-L6426` → after: `L7821-L7823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR7821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L7821-L7823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/279.js#L7821-L7823) · [Before (L6379-L6426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/279.js#L6379-L6426)

```diff
-         }
-       }(((DD, JD, FD) => {
-         var kD;
-         const sD = null === (kD = document.elementFromPoint(JD, FD)) || void 0 === kD ? void 0 : kD.closest("[data-qb-slot]"),
-           UD = sD ? Math.min(Number(sD.dataset.qbSlot), xD.length - 1) : -1; - 1 !== UD && xD[UD] !== DD && dD(gF(xD, DD, UD))
-       })), BD = JD[FD].items;
-       if (FD !== sD.categoryKey) return (0, qD.jsx)("div", {
-         className: "BedwarsShopGrid",
-         children: (0, oF.G)(BD).map((DD => {
-           var JD;
-           const FD = BD[DD],
-             kD = null === (JD = FD.bedwars) || void 0 === JD ? void 0 : JD.pin,
-             sD = void 0 !== kD && xD.includes(kD);
-           return (0, qD.jsx)(Fk, {
-             itemKey: DD,
-             item: FD,
- ... (32 more removed lines; see GitHub link above)
+           if (!wI) return iI;
+           var xI = new rI.default(mI, gI),
+             kI = function(II, JI, iI, pI) {
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L6428-L6433` → after: `L7825-L7860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR7825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L7825-L7860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/279.js#L7825-L7860) · [Before (L6428-L6433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/279.js#L6428-L6433)

```diff
-               const sD = null === (FD = UD[DD].bedwars) || void 0 === FD ? void 0 : FD.pin;
-               void 0 === sD || JD.has(sD) || JD.set(sD, {
-                 categoryKey: kD,
-                 itemKey: DD
-               })
-             }
+               JI.degree() < iI.degree() && (JI = (rI = [iI, JI])[0], iI = rI[1]);
+               for (var mI = JI, EI = iI, gI = II.zero, wI = II.one; EI.degree() >= pI / 2;) {
+                 var MI = mI,
+                   uI = gI;
+                 if (gI = wI, (mI = EI).isZero()) return null;
+                 EI = MI;
+                 for (var xI = II.zero, kI = mI.getCoefficient(mI.degree()), eI = II.inverse(kI); EI.degree() >= mI.degree() && !EI.isZero();) {
+                   var PI = EI.degree() - mI.degree(),
+                     DI = II.multiply(EI.getCoefficient(EI.degree()), eI);
+                   xI = xI.addOrSubtract(II.buildMonomial(PI, DI)), EI = EI.addOrSubtract(mI.multiplyByMonomial(PI, DI))
+                 }
+                 if (wI = xI.multiplyPoly(gI).addOrSubtract(uI), EI.degree() >= mI.degree()) return null
+               }
+               var LI = wI.getCoefficient(0);
+               if (0 === LI) return null;
+               var XI = II.inverse(LI);
+ ... (20 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L6760-L6848` → after: `L7864-L7895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR7864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L7864-L7895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/279.js#L7864-L7895) · [Before (L6760-L6848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/279.js#L6760-L6848)

```diff
-       }), [JD]);
-       return (0, qD.jsx)("div", {
-         ref: FD,
-         className: "BedwarsShopScrollbar",
-         onPointerDown: DD => {
-           const FD = JD.current,
-             kD = sD.current;
-           if (!FD || !kD || DD.target !== DD.currentTarget) return;
-           const UD = DD.clientY < kD.getBoundingClientRect().top;
-           FD.scrollBy({
-             top: (UD ? -1 : 1) * FD.clientHeight * .8,
-             behavior: "smooth"
-           })
-         },
-         "aria-hidden": !0,
-         children: (0, qD.jsx)(kD.e, {
- ... (73 more removed lines; see GitHub link above)
+       }, function(II, JI, iI) {
+         Object.defineProperty(JI, "__esModule", {
+           value: !0
+         }), JI.VERSIONS = [{
+           infoBits: null,
+           versionNumber: 1,
+           alignmentPatternCenters: [],
+           errorCorrectionLevels: [{
+             ecCodewordsPerBlock: 7,
+             ecBlocks: [{
+               numBlocks: 1,
+               dataCodewordsPerBlock: 19
+             }]
+           }, {
+             ecCodewordsPerBlock: 10,
+             ecBlocks: [{
+ ... (16 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L6850` → after: `L7897-L7924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR7897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L7897-L7924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/279.js#L7897-L7924) · [Before (L6850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/279.js#L6850)

```diff
-           scale: "1.12"
+           infoBits: null,
+           versionNumber: 2,
+           alignmentPatternCenters: [6, 18],
+           errorCorrectionLevels: [{
+             ecCodewordsPerBlock: 10,
+             ecBlocks: [{
+               numBlocks: 1,
+               dataCodewordsPerBlock: 34
+             }]
+           }, {
+             ecCodewordsPerBlock: 16,
+             ecBlocks: [{
+               numBlocks: 1,
+               dataCodewordsPerBlock: 28
+             }]
+           }, {
+ ... (12 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L6852` → after: `L7926-L7953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR7926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L7926-L7953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/279.js#L7926-L7953) · [Before (L6852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/279.js#L6852)

```diff
-           scale: "1"
+           infoBits: null,
+           versionNumber: 3,
+           alignmentPatternCenters: [6, 22],
+           errorCorrectionLevels: [{
+             ecCodewordsPerBlock: 15,
+             ecBlocks: [{
+               numBlocks: 1,
+               dataCodewordsPerBlock: 55
+             }]
+           }, {
+             ecCodewordsPerBlock: 26,
+             ecBlocks: [{
+               numBlocks: 1,
+               dataCodewordsPerBlock: 44
+             }]
+           }, {
+ ... (12 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L6854` → after: `L7955-L7982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR7955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L7955-L7982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/279.js#L7955-L7982) · [Before (L6854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/279.js#L6854)

```diff
-           scale: "1.12"
+           infoBits: null,
+           versionNumber: 4,
+           alignmentPatternCenters: [6, 26],
+           errorCorrectionLevels: [{
+             ecCodewordsPerBlock: 20,
+             ecBlocks: [{
+               numBlocks: 1,
+               dataCodewordsPerBlock: 80
+             }]
+           }, {
+             ecCodewordsPerBlock: 18,
+             ecBlocks: [{
+               numBlocks: 2,
+               dataCodewordsPerBlock: 32
+             }]
+           }, {
+ ... (12 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L6856-L8500` → after: `L7984-L9448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR7984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L7984-L9448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/279.js#L7984-L9448) · [Before (L6856-L8500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/279.js#L6856-L8500)

```diff
-           scale: "1"
-         }], {
-           duration: 700
-         }))
-       }), [jD]), (0, qD.jsxs)(kD.e, {
-         level: 2,
-         surface: "sunken",
-         as: "span",
-         ref: uD,
-         className: UD()("BedwarsShopChip", {
-           BedwarsShopChipEmpty: 0 === zD
-         }),
-         title: FD,
-         children: [(0, qD.jsx)(cF, {
-           currency: sD,
-           className: "BedwarsShopChipIcon",
- ... (1629 more removed lines; see GitHub link above)
+           infoBits: null,
+           versionNumber: 5,
+           alignmentPatternCenters: [6, 30],
+           errorCorrectionLevels: [{
+             ecCodewordsPerBlock: 26,
+             ecBlocks: [{
+               numBlocks: 1,
+               dataCodewordsPerBlock: 108
+             }]
+           }, {
+             ecCodewordsPerBlock: 24,
+             ecBlocks: [{
+               numBlocks: 2,
+               dataCodewordsPerBlock: 43
+             }]
+           }, {
+ ... (1449 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L8503-L8861` → after: `L9451-L9463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR9451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L9451-L9463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/279.js#L9451-L9463) · [Before (L8503-L8861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/279.js#L8503-L8861)

```diff
-       }
-     }
-     var VD = FD(1447),
-       bD = FD(1748),
-       TD = FD(4814),
-       iD = FD(1788),
-       mD = FD(1862),
-       KD = FD(1349);
- 
-     function ED(DD, JD) {
-       return new Date(DD).toLocaleDateString(JD, {
-         year: "numeric",
-         month: "short",
-         day: "numeric"
-       })
-     }
- ... (343 more removed lines; see GitHub link above)
+         JI.extract = function(II, JI) {
+           for (var iI, mI, EI = function(II, JI, iI, pI) {
+               var mI = rI(II, JI, iI, pI);
+               return {
+                 a11: mI.a22 * mI.a33 - mI.a23 * mI.a32,
+                 a12: mI.a13 * mI.a32 - mI.a12 * mI.a33,
+                 a13: mI.a12 * mI.a23 - mI.a13 * mI.a22,
+                 a21: mI.a23 * mI.a31 - mI.a21 * mI.a33,
+                 a22: mI.a11 * mI.a33 - mI.a13 * mI.a31,
+                 a23: mI.a13 * mI.a21 - mI.a11 * mI.a23,
+                 a31: mI.a21 * mI.a32 - mI.a22 * mI.a31,
+                 a32: mI.a12 * mI.a31 - mI.a11 * mI.a32,
+                 a33: mI.a11 * mI.a22 - mI.a12 * mI.a21
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L8863-L8867` → after: `L9465-L9491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR9465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L9465-L9491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/279.js#L9465-L9491) · [Before (L8863-L8867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/279.js#L8863-L8867)

```diff
-             }), pD && void 0 !== HD && (0, ZD.jsx)(VD, {
-               character: HD,
-               drawn: XD,
-               onDrawn: () => {
-                 wD(!0)
+             }({
+               x: 3.5,
+               y: 3.5
+             }, {
+               x: JI.dimension - 3.5,
+               y: 3.5
+             }, {
+               x: JI.dimension - 6.5,
+               y: JI.dimension - 6.5
+             }, {
+               x: 3.5,
+               y: JI.dimension - 3.5
+             }), gI = rI(JI.topLeft, JI.topRight, JI.alignmentPattern, JI.bottomLeft), wI = (mI = EI, {
+               a11: (iI = gI).a11 * mI.a11 + iI.a21 * mI.a12 + iI.a31 * mI.a13,
+               a12: iI.a12 * mI.a11 + iI.a22 * mI.a12 + iI.a32 * mI.a13,
+               a13: iI.a13 * mI.a11 + iI.a23 * mI.a12 + iI.a33 * mI.a13,
+ ... (11 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L8869-L9092` → after: `L9493-L9501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR9493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L9493-L9501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/279.js#L9493-L9501) · [Before (L8869-L9092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/279.js#L8869-L9092)

```diff
-             })]
-           }), (0, ZD.jsx)("div", {
-             className: "StoreCharacterName",
-             children: null !== (JD = RD.displayName) && void 0 !== JD ? JD : ND
-           }), (0, ZD.jsxs)("div", {
-             className: "StoreCharacterTierLine",
-             children: [(0, ZD.jsx)(bD.e, {
-               tier: PD
-             }), lD && (0, ZD.jsxs)("span", {
-               className: "StoreTierLabel StoreCharacterAnimated",
-               children: [(0, ZD.jsx)(GD.e, {
-                 name: "film"
-               }), MD("packPerks:badgeAnimated")]
-             }), null !== kD && (0, yD.K)(kD, ND) && (0, ZD.jsx)("span", {
-               className: "StoreTierLabel StoreCharacterInSeasonPass",
-               children: MD("store:inBlockPass", {
- ... (208 more removed lines; see GitHub link above)
+             }, xI = 0; xI < JI.dimension; xI++)
+             for (var kI = 0; kI < JI.dimension; kI++) {
+               var eI = uI(kI + .5, xI + .5);
+               MI.set(kI, xI, II.get(Math.floor(eI.x), Math.floor(eI.y)))
+             }
+           return {
+             matrix: MI,
+             mappingFunction: uI
+           }
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L9094-L9120` → after: `L9503-L9505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR9503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L9503-L9505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/279.js#L9503-L9505) · [Before (L9094-L9120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/279.js#L9094-L9120)

```diff
-       }(CD, nD) : {
-         featured: [],
-         rest: CD
-       }, iD = bD.length > 0, mD = iD && null !== JD.superRank && "hyper" === (0, gD.o)(Date.now()).look;
-       (0, UD.useEffect)((() => {
-         !HD && (0, RD.l)("store_featured_v1") && (0, RD.n)("store_featured_v1")
-       }), []);
-       const KD = null === FD,
-         ED = null !== JD.superRank && (0, ZD.jsx)(pD.d, {
-           state: JD.superRank.state,
-           urgent: JD.superRank.urgent,
-           daysLeft: JD.superRankDaysLeft,
-           totalDays: eD,
-           recipientHasSuperRank: JD.recipientHasSuperRank,
-           wearer: fD,
-           live: KD,
- ... (11 more removed lines; see GitHub link above)
+       }, function(II, JI, iI) {
+         Object.defineProperty(JI, "__esModule", {
+           value: !0
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L9122-L9267` → after: `L9507-L9509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR9507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L9507-L9509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/279.js#L9507-L9509) · [Before (L9122-L9267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/279.js#L9122-L9267)

```diff
-       return (0, ZD.jsxs)(ZD.Fragment, {
-         children: [(0, ZD.jsx)(xD.c, {
-           className: "StoreSuperGems",
-           gift: jD,
-           highlightSku: hD,
-           leadingTile: LD,
-           afterLeadingTile: SD
-         }), ED && !mD && (0, ZD.jsxs)(ZD.Fragment, {
-           children: [(0, ZD.jsx)(PD.d, {
-             title: qD("store:rank")
-           }), ED]
-         }), iD && (0, ZD.jsxs)(ZD.Fragment, {
-           children: [(0, ZD.jsx)(PD.d, {
-             title: qD("store:featured")
-           }), (0, ZD.jsx)("div", {
-             className: "StoreFeaturedBand",
- ... (130 more removed lines; see GitHub link above)
+         var pI = function(II, JI) {
+           return Math.sqrt(Math.pow(JI.x - II.x, 2) + Math.pow(JI.y - II.y, 2))
+         };
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L9269-L9273` → after: `L9511-L9515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR9511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L9511-L9515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/279.js#L9511-L9515) · [Before (L9269-L9273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/279.js#L9269-L9273)

```diff
-     function ID(DD, JD) {
-       return 1 === JD ? DD("store:oneDayLeft") : DD("store:daysLeft", {
-         days: JD
-       })
-     }
+         function rI(II) {
+           return II.reduce((function(II, JI) {
+             return II + JI
+           }))
+         }
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L9275-L9295` → after: `L9517-L9533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR9517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L9517-L9533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/279.js#L9517-L9533) · [Before (L9275-L9295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/279.js#L9275-L9295)

```diff
-     function cD(DD) {
-       let {
-         daysLeft: JD,
-         totalDays: FD,
-         urgent: kD
-       } = DD;
-       const {
-         t: sD
-       } = (0, uD.I)(), xD = FD > 0 ? Math.min(1, Math.max(.03, JD / FD)) : 1;
-       return (0, nD.jsxs)("div", {
-         className: UD()("StoreSuperRankMeterArea", {
-           StoreSuperRankMeterUrgent: kD
-         }),
-         children: [(0, nD.jsx)("span", {
-           className: "StoreSuperRankDaysLeft",
-           children: ID(sD, JD)
- ... (5 more removed lines; see GitHub link above)
+         function mI(II, JI, iI, rI) {
+           var mI, EI, gI, wI, MI = [{
+               x: Math.floor(II.x),
+               y: Math.floor(II.y)
+             }],
+             uI = Math.abs(JI.y - II.y) > Math.abs(JI.x - II.x);
+           uI ? (mI = Math.floor(II.y), EI = Math.floor(II.x), gI = Math.floor(JI.y), wI = Math.floor(JI.x)) : (mI = Math.floor(II.x), EI = Math.floor(II.y), gI = Math.floor(JI.x), wI = Math.floor(JI.y));
+           for (var xI = Math.abs(gI - mI), kI = Math.abs(wI - EI), eI = Math.floor(-xI / 2), PI = mI < gI ? 1 : -1, DI = EI < wI ? 1 : -1, LI = !0, XI = mI, HI = EI; XI !== gI + PI; XI += PI) {
+             var qI = uI ? HI : XI,
+               hI = uI ? XI : HI;
+             if (iI.get(qI, hI) !== LI && (LI = !LI, MI.push({
+                 x: qI,
+                 y: hI
+               }), MI.length === rI + 1)) break;
+             if ((eI += kI) > 0) {
+               if (HI === wI) break;
+ ... (1 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L9667-L9792` → after: `L9536-L9537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR9536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L9536-L9537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/279.js#L9536-L9537) · [Before (L9667-L9792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/279.js#L9667-L9792)

```diff
-         }), ("failed" === JD || "loading" === JD) && (0, hD.jsx)("div", {
-           className: "StoreSuperRankPlay",
-           children: (0, hD.jsx)(pD.h, {
-             ariaLabel: DD("general:play"),
-             loading: "loading" === JD,
-             onClick: () => {
-               FD("loading"), eD()
-             },
-             touchPressOn: "pointerup",
-             children: (0, hD.jsx)(jD.e, {
-               name: "play"
-             })
-           })
-         })]
-       })
-     }
- ... (110 more removed lines; see GitHub link above)
+           for (var ZI = [], KI = 0; KI < rI; KI++) MI[KI] && MI[KI + 1] ? ZI.push(pI(MI[KI], MI[KI + 1])) : ZI.push(0);
+           return ZI
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L9817-L9863` → after: `L9540-L9549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR9540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L9540-L9549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/279.js#L9540-L9549) · [Before (L9817-L9863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/279.js#L9817-L9863)

```diff
-     function sD() {
-       return (0, kD.jsx)("span", {
-         className: "NewBadge",
-         children: "NEW"
-       })
-     }
-   },
-   38776: (DD, JD, FD) => {
-     FD.d(JD, {
-       e: () => xD
-     });
-     var kD = FD(1319),
-       sD = FD.n(kD),
-       UD = FD(1349);
- 
-     function xD(DD) {
- ... (31 more removed lines; see GitHub link above)
+         function EI(II, JI, iI, pI) {
+           var rI, EI = JI.y - II.y,
+             gI = JI.x - II.x,
+             wI = mI(II, JI, iI, Math.ceil(pI / 2)),
+             MI = mI(II, {
+               x: II.x - gI,
+               y: II.y - EI
+             }, iI, Math.ceil(pI / 2)),
+             uI = wI.shift() + MI.shift() - 1;
+           return (rI = MI.concat(uI)).concat.apply(rI, wI)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L9923-L9938` → after: `L9552-L9560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR9552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L9552-L9560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/279.js#L9552-L9560) · [Before (L9923-L9938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/279.js#L9923-L9938)

```diff
-     function xD() {
-       return !UD
-     }
- 
-     function dD(DD, JD) {
-       const FD = (0, kD.useRef)(DD);
-       FD.current = DD, (0, kD.useEffect)((() => {
-         const DD = () => {
-           UD = FD.current, JD(null)
-         };
-         return window.addEventListener("pointerdown", DD, {
-           capture: !0
-         }), () => {
-           window.removeEventListener("pointerdown", DD, {
-             capture: !0
-           }), UD = !1
+         function gI(II, JI) {
+           var iI = rI(II) / rI(JI),
+             pI = 0;
+           return JI.forEach((function(JI, rI) {
+             pI += Math.pow(II[rI] - JI * iI, 2)
+           })), {
+             averageSize: iI,
+             error: pI
+           }
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L9982-L10023` → after: `L9563-L9589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR9563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L9563-L9589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/279.js#L9563-L9589) · [Before (L9982-L10023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/279.js#L9982-L10023)

```diff
-     function eD(DD) {
-       return `${DD}%`
-     }
- 
-     function yD(DD) {
-       let {
-         settings: JD,
-         onChange: FD
-       } = DD;
-       const {
-         t: uD
-       } = (0, kD.I)(), pD = (DD, kD) => {
-         FD((0, xD.q)(JD, DD, kD))
-       }, yD = function(DD, FD) {
-         let kD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tD;
-         const {
- ... (26 more removed lines; see GitHub link above)
+         function wI(II, JI, iI) {
+           try {
+             var pI = EI(II, {
+                 x: -1,
+                 y: II.y
+               }, iI, JI.length),
+               rI = EI(II, {
+                 x: II.x,
+                 y: -1
+               }, iI, JI.length),
+               mI = EI(II, {
+                 x: Math.max(0, II.x - II.y) - 1,
+                 y: Math.max(0, II.y - II.x) - 1
+               }, iI, JI.length),
+               wI = EI(II, {
+                 x: Math.min(iI.width, II.x + II.y) + 1,
+ ... (11 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L10092-L10119` → after: `L9593-L9600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR9593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L9593-L9600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/279.js#L9593-L9600) · [Before (L10092-L10119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/279.js#L10092-L10119)

```diff
-     function SD(DD) {
-       let {
-         settings: JD,
-         touch: FD,
-         backdrop: kD,
-         onBackdrop: SD,
-         inGame: fD,
-         onChange: nD,
-         onClose: qD
-       } = DD;
-       const {
-         t: ID
-       } = (0, pD.I)(), cD = (0, UD.useRef)(null);
-       (0, uD.o)("popup", cD, qD),
-       function(DD) {
-         const JD = (0, UD.useRef)(DD);
- ... (12 more removed lines; see GitHub link above)
+         function MI(II, JI) {
+           for (var iI = Math.round(JI.x); II.get(iI, Math.round(JI.y));) iI--;
+           for (var pI = Math.round(JI.x); II.get(pI, Math.round(JI.y));) pI++;
+           for (var rI = (iI + pI) / 2, mI = Math.round(JI.y); II.get(Math.round(rI), mI);) mI--;
+           for (var EI = Math.round(JI.y); II.get(Math.round(rI), EI);) EI++;
+           return {
+             x: rI,
+             y: (mI + EI) / 2
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L10296-L10347` → after: `L9604-L9626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR9604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L9604-L9626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/279.js#L9604-L9626) · [Before (L10296-L10347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/279.js#L10296-L10347)

```diff
-     function yD(DD) {
-       let {
-         label: JD,
-         selected: FD,
-         onClick: kD,
-         className: UD,
-         style: xD,
-         children: dD
-       } = DD;
-       return (0, eD.jsx)("button", {
-         type: "button",
-         role: "radio",
-         "aria-checked": FD,
-         title: JD,
-         "aria-label": JD,
-         "data-pad-focusable": !0,
- ... (36 more removed lines; see GitHub link above)
+         function uI(II, JI, iI, mI, gI) {
+           var MI, uI, xI;
+           try {
+             MI = function(II, JI, iI, mI) {
+               var gI = (rI(EI(II, iI, mI, 5)) / 7 + rI(EI(II, JI, mI, 5)) / 7 + rI(EI(iI, II, mI, 5)) / 7 + rI(EI(JI, II, mI, 5)) / 7) / 4;
+               if (gI < 1) throw new Error("Invalid module size");
+               var wI = Math.round(pI(II, JI) / gI),
+                 MI = Math.round(pI(II, iI) / gI),
+                 uI = Math.floor((wI + MI) / 2) + 7;
+               switch (uI % 4) {
+                 case 0:
+                   uI++;
+                   break;
+                 case 2:
+                   uI--
+               }
+ ... (7 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L10349-L10387` → after: `L9628-L9634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR9628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L9628-L9634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/279.js#L9628-L9634) · [Before (L10349-L10387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/279.js#L10349-L10387)

```diff
-         }, DD)))]
-       })
-     }
- 
-     function rD(DD) {
-       let {
-         settings: JD,
-         touch: FD,
-         backdrop: kD,
-         onChange: xD
-       } = DD;
-       const {
-         t: pD
-       } = (0, UD.I)(), yD = function(DD) {
-         var JD;
-         return null !== (JD = zD.find((JD => (0, uD.o)(JD.settings, DD, jD)))) && void 0 !== JD ? JD : null
- ... (23 more removed lines; see GitHub link above)
+           var kI = iI.x - mI.x + gI.x,
+             eI = iI.y - mI.y + gI.y,
+             PI = (pI(mI, gI) + pI(mI, iI)) / 2 / xI,
+             DI = 1 - 3 / PI,
+             LI = {
+               x: mI.x + DI * (kI - mI.x),
+               y: mI.y + DI * (eI - mI.y)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L10389-L10441` → after: `L9636-L9650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR9636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L9636-L9650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/279.js#L9636-L9650) · [Before (L10389-L10441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/279.js#L10389-L10441)

```diff
-             children: [(0, eD.jsx)("div", {
-               className: "CrosshairPresetStage",
-               style: (0, dD.f)(kD),
-               children: (0, eD.jsx)(tD.e, {
-                 settings: DD.settings,
-                 touch: FD,
-                 inPreview: !0
-               })
-             }), (0, eD.jsx)("div", {
-               className: "CrosshairPresetName",
-               children: pD(`crosshairSettings:preset_${DD.id}`)
-             })]
-           }, DD.id)
-         }))
-       })
-     }
- ... (37 more removed lines; see GitHub link above)
+             XI = JI.map((function(JI) {
+               var iI = (JI.top.startX + JI.top.endX + JI.bottom.startX + JI.bottom.endX) / 4,
+                 mI = (JI.top.y + JI.bottom.y + 1) / 2;
+               if (II.get(Math.floor(iI), Math.floor(mI))) {
+                 var EI = [JI.top.endX - JI.top.startX, JI.bottom.endX - JI.bottom.startX, JI.bottom.y - JI.top.y + 1];
+                 return rI(EI), {
+                   x: iI,
+                   y: mI,
+                   score: wI({
+                     x: Math.floor(iI),
+                     y: Math.floor(mI)
+                   }, [1, 1, 1], II) + pI({
+                     x: iI,
+                     y: mI
+                   }, LI)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L10443-L10464` → after: `L9652-L9660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR9652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L9652-L9660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/279.js#L9652-L9660) · [Before (L10443-L10464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/279.js#L10443-L10464)

```diff
-               })
-             },
-             children: [(0, tD.jsx)(uD.e, {
-               name: yD ? "check" : "copy"
-             }), " ", kD(yD ? "general:copied" : "crosshairSettings:copy")]
-           }), (0, tD.jsx)(zD.b, {
-             className: "CrosshairPaste",
-             domRef: BD,
-             ariaLabel: kD("crosshairSettings:paste"),
-             placeholderText: kD("crosshairSettings:paste"),
-             onValueChange: DD => {
-               const JD = (0, jD.f)(DD);
-               nD(!JD && DD.trim().length >= jD.b), JD && (FD(JD), BD.current.value = "", SD())
-             }
-           })]
-         }), rD && (0, tD.jsx)("input", {
- ... (6 more removed lines; see GitHub link above)
+               }
+             })).filter((function(II) {
+               return !!II
+             })).sort((function(II, JI) {
+               return II.score - JI.score
+             }));
+           return {
+             alignmentPattern: PI >= 15 && XI.length ? XI[0] : LI,
+             dimension: uI
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L10531-L10600` → after: `L9663-L9725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR9663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L9663-L9725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/279.js#L9663-L9725) · [Before (L10531-L10600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/279.js#L10531-L10600)

```diff
-       }
-     }
- 
-     function yD(DD) {
-       let {
-         settings: JD,
-         touch: FD,
-         backdrop: kD,
-         className: UD,
-         children: xD,
-         label: jD
-       } = DD;
-       const tD = eD(JD, ".CrosshairStageControls");
-       return (0, zD.jsxs)(dD.e, {
-         level: 2,
-         className: sD()("CrosshairStage", UD),
- ... (54 more removed lines; see GitHub link above)
+         JI.locate = function(II) {
+           for (var JI = [], iI = [], mI = [], EI = [], gI = function(pI) {
+               for (var gI = 0, wI = !1, MI = [0, 0, 0, 0, 0], uI = function(JI) {
+                   var mI = II.get(JI, pI);
+                   if (mI === wI) gI++;
+                   else {
+                     MI = [MI[1], MI[2], MI[3], MI[4], gI], gI = 1, wI = mI;
+                     var uI = rI(MI) / 7,
+                       xI = Math.abs(MI[0] - uI) < uI && Math.abs(MI[1] - uI) < uI && Math.abs(MI[2] - 3 * uI) < 3 * uI && Math.abs(MI[3] - uI) < uI && Math.abs(MI[4] - uI) < uI && !mI,
+                       kI = rI(MI.slice(-3)) / 3,
+                       eI = Math.abs(MI[2] - kI) < kI && Math.abs(MI[3] - kI) < kI && Math.abs(MI[4] - kI) < kI && mI;
+                     if (xI) {
+                       var PI = JI - MI[3] - MI[4],
+                         DI = PI - MI[2],
+                         LI = {
+                           startX: DI,
+ ... (47 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L10602` → after: `L9727-L9733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR9727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L9727-L9733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/279.js#L9727-L9733) · [Before (L10602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/279.js#L10602)

```diff
-                 backgroundImage: "radial-gradient(circle at 50% 50%, #1e2a4a 0%, #070b16 100vmax)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
+                 score: wI({
+                   x: Math.round(iI),
+                   y: Math.round(pI)
+                 }, [1, 1, 3, 1, 1], II),
+                 x: iI,
+                 y: pI,
+                 size: EI
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L10707-L10709` → after: `L9736-L9755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR9736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L9736-L9755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/279.js#L9736-L9755) · [Before (L10707-L10709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/279.js#L10707-L10709)

```diff
-             of Object.values(DD.subscriptions)) !(0, kD.f)(FD) || (0, kD.i)(sD) || "willNotRenew" === UD || JD.has(FD) || JD.set(FD, uD(FD, xD));
-           return Array.from(JD, (DD => {
-             let [JD, FD] = DD;
+           })).filter((function(II) {
+             return !!II
+           })).sort((function(II, JI) {
+             return II.score - JI.score
+           })).map((function(II, JI, iI) {
+             if (JI > 4) return null;
+             var pI = iI.filter((function(II, iI) {
+               return JI !== iI
+             })).map((function(JI) {
+               return {
+                 x: JI.x,
+                 y: JI.y,
+                 score: JI.score + Math.pow(JI.size - II.size, 2) / II.size,
+                 size: JI.size
+               }
+             })).sort((function(II, JI) {
+ ... (4 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L10711-L10712` → after: `L9757-L9758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR9757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L9757-L9758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/279.js#L9757-L9758) · [Before (L10711-L10712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/279.js#L10711-L10712)

```diff
-               store: JD,
-               managementUrl: FD
+               points: [II].concat(pI.slice(0, 2)),
+               score: rI
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L10714-L11143` → after: `L9760-L9797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR9760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L9760-L9797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/279.js#L9760-L9797) · [Before (L10714-L11143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/279.js#L10714-L11143)

```diff
-           }))
-         }(await (0, UD.i)((0, xD.getBillingClient)().getCustomerInfo(), 5e3, "CustomerInfo got no answer in 5 s"))
-       } catch (DD) {
-         return console.error("Billing: loading CustomerInfo for the player's store subscriptions failed:", DD), null
-       }
-     }
-   },
-   38390: (DD, JD, FD) => {
-     FD.d(JD, {
-       c: () => yD
-     });
-     var kD = FD(66),
-       sD = FD(4541),
-       UD = FD(424),
-       xD = FD(1385),
-       dD = FD(2335),
- ... (414 more removed lines; see GitHub link above)
+           })).filter((function(II) {
+             return !!II
+           })).sort((function(II, JI) {
+             return II.score - JI.score
+           }));
+           if (0 === kI.length) return null;
+           var eI = function(II, JI, iI) {
+               var rI, mI, EI, gI, wI, MI, uI, xI = pI(II, JI),
+                 kI = pI(JI, iI),
+                 eI = pI(II, iI);
+               return kI >= xI && kI >= eI ? (wI = (rI = [JI, II, iI])[0], MI = rI[1], uI = rI[2]) : eI >= kI && eI >= xI ? (wI = (mI = [II, JI, iI])[0], MI = mI[1], uI = mI[2]) : (wI = (EI = [II, iI, JI])[0], MI = EI[1], uI = EI[2]), (uI.x - MI.x) * (wI.y - MI.y) - (uI.y - MI.y)  … [truncated]
+                 bottomLeft: wI,
+                 topLeft: MI,
+                 topRight: uI
+               }
+             }(kI[0].points[0], kI[0].points[1], kI[0].points[2]),
+ ... (22 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L11145-L11797` → after: `L9799-L9822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR9799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L9799-L9822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/279.js#L9799-L9822) · [Before (L11145-L11797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/279.js#L11145-L11797)

```diff
-           }(xD)
-         } catch (JD) {
-           return tJ(JD)
-         }
-         const uD = !0 === dD.attachmentsRefused,
-           pD = uD ? [] : await jJ(Array.isArray(dD.uploads) ? dD.uploads : [], FD.files);
-         return {
-           ok: !0,
-           reportId: String(dD.reportId),
-           attachmentsFailed: pD.length,
-           attachmentsRefused: uD
-         }
-       } catch (FD) {
-         return console.warn("A player report couldn't be sent", FD instanceof Error ? FD.name : ""), {
-           ok: !1,
-           reason: "failed"
- ... (637 more removed lines; see GitHub link above)
+           });
+           var qI = MI(II, PI),
+             hI = MI(II, DI),
+             ZI = MI(II, LI),
+             KI = uI(II, mI, qI, hI, ZI);
+           return KI && HI.push({
+             alignmentPattern: {
+               x: KI.alignmentPattern.x,
+               y: KI.alignmentPattern.y
+             },
+             bottomLeft: {
+               x: ZI.x,
+               y: ZI.y
+             },
+             topLeft: {
+               x: hI.x,
+ ... (8 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L11799-L11869` → after: `L9824-L9826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR9824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L9824-L9826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/279.js#L9824-L9826) · [Before (L11799-L11869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/279.js#L11799-L11869)

```diff
-         of UD)
-         if (JD >= kD) {
-           const DD = JD / kD;
-           if (DD >= 1e3) return `${FD}${JD.toExponential(2).replace("e+","e")}`;
-           let UD;
-           return UD = DD >= 100 ? Math.floor(DD).toString() : DD >= 10 ? DD.toFixed(1).replace(/\.0$/, "") : DD.toFixed(2).replace(/\.?0+$/, ""), `${FD}${UD}${sD}`
-         } return `${FD}${JD}`
-     }
-   },
-   38239: (DD, JD, FD) => {
-     FD.d(JD, {
-       b: () => sD
-     });
-     var kD = FD(870);
- 
-     function sD(DD) {
- ... (55 more removed lines; see GitHub link above)
+       }]).default
+     }, II.exports = JI()
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/280.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/280.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/280.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/280.js#L4)

```diff
-   38320: (DD, JD, FD) => {
+   38486: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/280.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/280.js#L6-L7)

```diff
-       coreDevTools: () => sD,
-       devTools: () => UD
+       PRESET_SOURCES: () => pI
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L11-L13` → after: `L9-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/280.js#L9-L15) · [Before (L11-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/280.js#L11-L13)

```diff
-       tools: FD(38322).b,
-       downloadScene: async () => {
-         throw new Error("This client can't download the scene")
+       low: {
+         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
+         "common.wgsl": "// Helpers the light and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\n// T … [truncated]
+         "light.wgsl": "// Light and colour for terrain and models, which water builds on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's in its w … [truncated]
+         "pack.json": '{ "apiVersion": 5, "name": "Low Preset", "author": "Bloxd" }\n',
+         "pack.wgsl": "// Low: shade under cover, and deep water with bright crests, without\n// reflections, glints or foam. Ice is lit like other blocks, and there are no\n// clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOW … [truncated]
+         "water.wgsl": "// Water: one deep colour, turning towards CREST_TINT on the crests of a\n// swell, a cross swell and chop, which each move their own way. One read of\n// the engine's noise bends the swells, shifts them in patches and makes the\n// chop, so no crest runs s … [truncated]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L15-L16` → after: `L17-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L17-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/280.js#L17-L26) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/280.js#L15-L16)

```diff
-       setAmbientLightIntensity: async () => {
-         throw new Error("This client can't set the ambient light")
+       high: {
+         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
+         "common.wgsl": "// Helpers the light, ice and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\ … [truncated]
+         "foam.wgsl": "// Shore foam: a band along the water's edge that laps in and out, with a\n// grain of bubbles, where water.wgsl finds a shore behind the water (with\n// SCENE_DEPTH).\n\n#ifdef SCENE_DEPTH\n// Foam on a top texel, by how far its centre is from the block sid … [truncated]
+         "ice.wgsl": "// Ice: a wide sheen from the sun and, with ICE_GLINTS, a few texels that\n// glint now and then. It's lit and graded like the rest of the pack, with its\n// own tint and face light. It's paler where it's brightest, by day and night.\n\n// The sheen, added be … [truncated]
+         "light.wgsl": "// Light and colour for terrain and models, which ice and water build on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's i … [truncated]
+         "pack.json": '{ "apiVersion": 5, "name": "High Preset", "author": "Bloxd" }\n',
+         "pack.wgsl": "// High: shade under cover, glinting water and ice, shore foam and 3D clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOWS                          // Real shadows, not shade under\n                        … [truncated]
+         "water.wgsl": "// Water: teal, deepening to blue, with shore foam (both with SCENE_DEPTH).\n// Its sky, glints, crest glow, whitecaps and drift foam are based on Natural\n// Pack's water (CubeShaders by NotCubeYT). We work out waves, glints and\n// foam at the centre of e … [truncated]
+         "waves.wgsl": "// Water's moving surface, based on Natural Pack's water (CubeShaders by\n// NotCubeYT). There are swells streaming with a fixed wind, a slow drift\n// layer, chop and glitter (SPARKLES).\n\n// One travelling sine wave: height, and slope along world x and z … [truncated]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L18-L50` → after: `L28-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L28-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/280.js#L28-L39) · [Before (L18-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/280.js#L18-L50)

```diff
-       capturePhoto: async () => {
-         throw new Error("No game is drawing yet")
-       },
-       snapshotNextFrame: async () => {
-         throw new Error("No game is drawing yet")
-       }
-     };
-     const UD = new class {
-       constructor() {
-         this.host = sD
-       }
-       setHost(DD) {
-         this.host = null !== DD && void 0 !== DD ? DD : sD
-       }
-       supports(DD) {
-         return this.host.tools.has(DD)
- ... (17 more removed lines; see GitHub link above)
+       ultra: {
+         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
+         "common.wgsl": "// Helpers the light, ice and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\ … [truncated]
+         "foam.wgsl": "// Shore foam: a band along the water's edge that laps in and out, with a\n// grain of bubbles, where water.wgsl finds a shore behind the water (with\n// SCENE_DEPTH).\n\n#ifdef SCENE_DEPTH\n// Foam on a top texel, by how far its centre is from the block sid … [truncated]
+         "ice.wgsl": "// Ice: a wide sheen from the sun and, with ICE_GLINTS, a few texels that\n// glint now and then. It's lit and graded like the rest of the pack, with its\n// own tint and face light. It's paler where it's brightest, by day and night.\n\n// The sheen, added be … [truncated]
+         "light.wgsl": "// Light and colour for terrain and models, which ice and water build on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's i … [truncated]
+         "pack.json": '{ "apiVersion": 5, "name": "Ultra Preset", "author": "Bloxd" }\n',
+         "pack.wgsl": "// Ultra: real shadows, glinting water and ice, shore foam and 3D clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n#define SHADOWS                             // Real shadows, not shade under\n                            … [truncated]
+         "water.wgsl": "// Water: teal, deepening to blue, with shore foam (both with SCENE_DEPTH).\n// Its sky, glints, crest glow, whitecaps and drift foam are based on Natural\n// Pack's water (CubeShaders by NotCubeYT). We work out waves, glints and\n// foam at the centre of e … [truncated]
+         "waves.wgsl": "// Water's moving surface, based on Natural Pack's water (CubeShaders by\n// NotCubeYT). There are swells streaming with a fixed wind, a slow drift\n// layer, chop and glitter (SPARKLES).\n\n// One travelling sine wave: height, and slope along world x and z … [truncated]
+       }
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/281.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/281.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/281.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/281.js#L2)

```diff
- export const ids = [280, 281];
+ export const ids = [281];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/281.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/281.js#L4-L6)

```diff
-   38322: (DD, JD, FD) => {
-     FD.d(JD, {
-       b: () => kD
+   38489: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       harnessPackFiles: () => EI,
+       harnessPresetPack: () => gI
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L8-L15` → after: `L9-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/281.js#L9-L15) · [Before (L8-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/281.js#L8-L15)

```diff
-     const kD = new Set(["chunkBorders"])
-   },
-   38320: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       coreDevTools: () => sD,
-       devTools: () => UD
-     });
-     var kD = FD(1578);
+     const pI = "fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    var out = bloxdDefaultSurface(surface);\n    out.colour = out.colour.bgr;\n    return out;\n}\n";
+     async function rI(II) {
+       return [{
+         path: "pack.wgsl",
+         source: (await II).default
+       }]
+     }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L17-L28` → after: `L17-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L17-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/281.js#L17-L50) · [Before (L17-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/281.js#L17-L28)

```diff
-       tools: FD(38322).b,
-       downloadScene: async () => {
-         throw new Error("This client can't download the scene")
-       },
-       setAmbientLightIntensity: async () => {
-         throw new Error("This client can't set the ambient light")
-       },
-       capturePhoto: async () => {
-         throw new Error("No game is drawing yet")
-       },
-       snapshotNextFrame: async () => {
-         throw new Error("No game is drawing yet")
+       water: () => rI(Promise.resolve().then((function() {
+         var II = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
+         throw II.code = "MODULE_NOT_FOUND", II
+       }))),
+       sway: () => rI(Promise.resolve().then((function() {
+         var II = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/sway/pack.wgsl?raw'");
+         throw II.code = "MODULE_NOT_FOUND", II
+       }))),
+       crack: () => rI(Promise.resolve().then((function() {
+         var II = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/crack/pack.wgsl?raw'");
+         throw II.code = "MODULE_NOT_FOUND", II
+       }))),
+       vivid: () => rI(Promise.resolve().then((function() {
+         var II = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/vivid/pack.wgsl?raw'");
+         throw II.code = "MODULE_NOT_FOUND", II
+       }))),
+ ... (18 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L31-L56` → after: `L53-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L53-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/281.js#L53-L68) · [Before (L31-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/281.js#L31-L56)

```diff
-     const UD = new class {
-       constructor() {
-         this.host = sD
-       }
-       setHost(DD) {
-         this.host = null !== DD && void 0 !== DD ? DD : sD
-       }
-       supports(DD) {
-         return this.host.tools.has(DD)
-       }
-       downloadScene(DD, JD) {
-         return this.host.downloadScene(DD, JD)
-       }
-       setAmbientLightIntensity(DD) {
-         return this.host.setAmbientLightIntensity(DD)
-       }
- ... (10 more removed lines; see GitHub link above)
+ 
+     function EI(II) {
+       return "swizzle" === II ? Promise.resolve([{
+         path: "surface.wgsl",
+         source: pI
+       }]) : mI[II]()
+     }
+     async function gI() {
+       const [{
+         checkShaderPackPreset: II
+       }, {
+         loadShaderPackPreset: JI,
+         toStoredPreset: pI
+       }] = await Promise.all([iI.e(282).then((() => iI(38496))), iI.e(186).then((() => iI(9891)))]);
+       return II(new URLSearchParams(location.search)), pI(await JI("low"), null, "low")
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/282.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/282.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70)

#### 1. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/282.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/282.js#L4)

```diff
-   41720: (DD, JD, FD) => {
+   38496: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L6-L8` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/282.js#L6-L10) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/282.js#L6-L8)

```diff
-       isMoreOptionsInFooter: () => OD,
-       isOnboardingShort: () => QD,
-       showOnboardingPopup: () => XD
+       RENDERER_STORAGE_KEY: () => wI,
+       checkShaderPackPreset: () => PI,
+       parseHarnessParams: () => uI,
+       parseShaderPack: () => LI,
+       sceneWithWorldParams: () => qI
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L10-L32` → after: `L12-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L12-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/282.js#L12-L24) · [Before (L10-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/282.js#L10-L32)

```diff
-     var kD = FD(66),
-       sD = FD(1319),
-       UD = FD.n(sD),
-       xD = FD(1447),
-       dD = FD(1545),
-       uD = FD(1748),
-       pD = FD(2974),
-       zD = FD(1862),
-       jD = FD(1558),
-       tD = FD(1127),
-       eD = FD(6501),
-       yD = FD(1984),
-       hD = FD(424),
-       rD = FD(1978),
-       GD = FD(2428),
-       BD = FD(1393),
- ... (7 more removed lines; see GitHub link above)
+     const pI = 72e4,
+       rI = {
+         dawn: 675,
+         sunrise: 697.5,
+         day: 0,
+         midday: 195,
+         afternoon: 195,
+         evening: 390,
+         sunset: 412.5,
+         dusk: 390,
+         night: 435,
+         midnight: 555
+       };
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L35-L84` → after: `L27-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L27-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/282.js#L27-L33) · [Before (L35-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/282.js#L35-L84)

```diff
-       let {
-         open: JD,
-         onToggle: FD
-       } = DD;
-       const {
-         t: kD
-       } = (0, xD.I)();
-       return (0, ID.jsxs)("button", {
-         type: "button",
-         className: "OnboardingMoreOptions",
-         "aria-expanded": JD,
-         "aria-controls": JD ? cD : void 0,
-         onClick: () => {
-           JD || (0, eD.j)("more"), FD()
-         },
-         children: [kD("homePage:onboardingMoreOptions"), (0, ID.jsx)(qD.e, {
- ... (34 more removed lines; see GitHub link above)
+       if (null === II) return null;
+       const JI = II.trim().toLowerCase();
+       if (Object.hasOwn(rI, JI)) return rI[JI];
+       const iI = Number(JI);
+       if ("" === JI || !Number.isFinite(iI)) throw new Error(`Expected skyTime= as seconds from the start of day or one of ${Object.keys(rI).join(", ")}, got "${II}"`);
+       const mI = pI / 1e3;
+       return (iI % mI + mI) % mI
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L88-L130` → after: `L37-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L37-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/282.js#L37-L49) · [Before (L88-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/282.js#L88-L130)

```diff
-       let {
-         label: JD,
-         colours: FD,
-         picked: kD,
-         onPick: sD
-       } = DD;
-       const {
-         t: dD
-       } = (0, xD.I)();
-       return (0, ID.jsxs)("div", {
-         className: "OnboardingColours",
-         children: [(0, ID.jsx)("div", {
-           className: "OnboardingColoursLabel",
-           children: JD
-         }), (0, ID.jsx)("div", {
-           className: "OnboardingSwatches",
- ... (27 more removed lines; see GitHub link above)
+       const JI = II.get("skyTimePerFrame");
+       if (null === JI) return null;
+       const iI = Number(JI);
+       if ("" === JI || !Number.isFinite(iI) || iI <= 0) throw new Error(`Expected skyTimePerFrame= in seconds, above 0, got "${JI}"`);
+       if (!II.has("skyTime")) throw new Error("skyTimePerFrame= needs skyTime=, the time it starts from");
+       if (II.has("sunDegreesPerFrame")) throw new Error("skyTimePerFrame= and sunDegreesPerFrame= both move the sky: use one");
+       return iI
+     }
+     var gI = iI(5807);
+     const wI = "bloxdRenderer";
+ 
+     function MI(II) {
+       return "babylon" !== II
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L134-L480` → after: `L53-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L53-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/282.js#L53-L70) · [Before (L134-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/282.js#L134-L480)

```diff
-       let {
-         moreOptions: JD,
-         onToggleMoreOptions: FD,
-         moreOptionsBelowPresets: sD
-       } = DD;
-       const {
-         t: dD
-       } = (0, xD.I)(), {
-         userContext: uD,
-         isUserContextUpdating: pD
-       } = (0, nD.b)(), [, zD] = (0, kD.useReducer)((DD => DD + 1), 0), jD = (0, kD.useRef)({}), tD = (0, kD.useRef)(null), yD = (0, kD.useRef)({}), rD = (0, fD.b)(), GD = {
-         ...uD.getPlayerCosmetics(),
-         ...tD.current
-       }, qD = (0, kD.useRef)(null);
-       (0, kD.useEffect)((() => {
-         var DD;
- ... (331 more removed lines; see GitHub link above)
+       var JI, iI, pI, rI, gI, uI;
+       const PI = new URLSearchParams(II);
+       if (PI.has("layers")) throw new Error("layers= is not supported: this build has no render-layer mask");
+       const DI = PI.get("renderer"),
+         XI = null !== DI && void 0 !== DI ? DI : "babylon";
+       if ("babylon" !== XI && "lite" !== XI) throw new Error(`Unknown renderer "${XI}" - use babylon or lite`);
+       const HI = null !== (JI = PI.get("backend")) && void 0 !== JI ? JI : MI(XI) ? "webgpu" : "webgl";
+       if ("webgl" !== HI && "webgpu" !== HI) throw new Error(`Unknown backend "${HI}" - use webgl or webgpu`);
+       if (MI(XI) && "webgpu" !== HI) throw new Error(`renderer=${XI} is WebGPU only: drop backend=${HI} or use backend=webgpu`);
+       if ("babylon" === XI && "webgl" !== HI) throw new Error(`Babylon draws only on WebGL: drop backend=${HI}, or use renderer=lite for WebGPU`);
+       const qI = {};
+       for (const [mI, EI] of PI)
+         if (mI.startsWith("ls.")) {
+           if (mI.slice(3) === wI) throw new Error(`ls.${wI} is not allowed: use renderer=babylon|lite`);
+           try {
+             qI[mI.slice(3)] = JSON.parse(EI)
+ ... (2 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L482-L485` → after: `L72-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L72-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/282.js#L72-L92) · [Before (L482-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/282.js#L482-L485)

```diff
-         },
-         busy: rD,
-         ready: null !== ZD,
-         hadFocus: yD
+         } return {
+         ip: null !== (iI = PI.get("ip")) && void 0 !== iI ? iI : "smoke",
+         backend: HI,
+         renderer: XI,
+         width: hI(PI.get("w")),
+         height: hI(PI.get("h")),
+         xG: yI(PI.get("aa")),
+         freeRun: null !== (pI = yI(PI.get("freeRun"))) && void 0 !== pI && pI,
+         rigOverlay: null !== (rI = yI(PI.get("rigOverlay"))) && void 0 !== rI && rI,
+         meshWorkers: null !== (gI = hI(PI.get("meshWorkers"))) && void 0 !== gI ? gI : 1,
+         worldSeed: PI.get("worldSeed"),
+         worldCenter: ZI(PI.get("worldCenter")),
+         worldDistance: KI(PI.get("worldDistance")),
+         storageOverrides: qI,
+         jk: LI(PI),
+         packSeconds: kI(PI, "packSeconds", XI),
+ ... (5 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L490` → after: `L97-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L97-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/282.js#L97-L115) · [Before (L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/282.js#L490)

```diff
-       return DD < 500
+       if (null === II) return null;
+       const JI = Number(II);
+       if ("" === II || !Number.isFinite(JI) || JI <= 0 || JI > 90) throw new Error(`Expected sunDegreesPerFrame= in degrees, above 0 and at most 90, got "${II}"`);
+       return JI
+     }
+ 
+     function kI(II, JI, iI) {
+       const pI = II.get(JI);
+       if (null === pI) return null;
+       if ("lite" !== iI) throw new Error(`${JI}= needs renderer=lite: shader packs run on Lite only`);
+       const rI = Number(pI);
+       if ("" === pI || !Number.isFinite(rI) || rI < 0) throw new Error(`Expected ${JI}= in seconds, 0 or more, got "${pI}"`);
+       return rI
+     }
+ 
+     function eI(II, JI) {
+ ... (3 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L494-L523` → after: `L119-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L119-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/282.js#L119-L122) · [Before (L494-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/282.js#L494-L523)

```diff
-       return DD < 320
-     }
- 
-     function XD() {
-       const DD = {
-           finished: !1,
-           signIn: !1
-         },
-         JD = {
-           press: null
-         };
-       return uD.NotificationProvider.showCustomPopup({
-         body: FD => (0, ID.jsx)(wD, {
-           onFinish: JD => {
-             DD.finished || ((0, eD.h)(), JD && (0, eD.s)(), DD.finished = !0, DD.signIn = JD, FD())
-           },
- ... (14 more removed lines; see GitHub link above)
+       if (!II.has("shaderPackPreset")) return;
+       if (null === (0, gI.m)(II)) throw new Error(`Unknown shaderPackPreset "${II.get("shaderPackPreset")}" - use ${gI.c.join(", ")}`);
+       const JI = DI(II);
+       if (II.has("shaderPackUrl") || void 0 !== JI) throw new Error("shaderPackPreset= runs its own pack: drop " + (void 0 === JI ? "shaderPackUrl=" : `variants=${JI.trim()}`))
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L527-L722` → after: `L126-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L126-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/282.js#L126-L127) · [Before (L527-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/282.js#L527-L722)

```diff
-       let {
-         onFinish: JD,
-         doneRef: FD
-       } = DD;
-       const {
-         t: sD
-       } = (0, xD.I)(), [uD, pD] = (0, kD.useState)(!1), yD = (0, kD.useRef)(!1), hD = lD((() => {
-         JD(yD.current)
-       })), rD = DD => {
-         yD.current = DD, pD(DD), hD.submit()
-       };
-       (0, kD.useEffect)((() => {
-         !hD.busy && uD && pD(!1)
-       }), [hD.busy, uD]);
-       const GD = hD.busy ? uD ? "signIn" : "done" : null,
-         BD = DD => ({
- ... (180 more removed lines; see GitHub link above)
+       var JI;
+       return (null !== (JI = II.get("variants")) && void 0 !== JI ? JI : "").split(",").find((II => II.trim().startsWith("liteShaderPack")))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L726` → after: `L131-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L131-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/282.js#L131-L147) · [Before (L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/282.js#L726)

```diff
-       return (0, dD.b)(DD) ? "outdated" : DD instanceof kD.c ? 429 === DD.httpCode ? "busy" : "server" : "offline"
+       var JI;
+       const iI = II.get("shaderPackUrl"),
+         pI = null !== (JI = II.get("shaderPackMode")) && void 0 !== JI ? JI : "strict";
+       if (null === iI) {
+         if (II.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
+         return null
+       }
+       if ("lite" !== II.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
+       if (! function(II) {
+           return "strict" === II || "allow" === II
+         }(pI)) throw new Error(`Unknown shaderPackMode "${pI}" - use strict or allow`);
+       const rI = DI(II);
+       if (void 0 !== rI) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${rI.trim()}`);
+       return {
+         url: iI,
+         mode: pI
+ ... (1 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L729-L735` → after: `L152-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L152-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/282.js#L152-L169) · [Before (L729-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/282.js#L729-L735)

```diff
-     function jD(DD, JD, FD) {
-       return (0, xD.postJsonWithMetricsCookiesAndJsonResponse)(`${UD.clientSideServerUrls.indexUrl}${JD}`, FD, {
-         retries: 3
-       }, DD.getMetricsCookies()).catch((DD => (console.error("Bad response from the server when trying to change name:", JD, DD), {
-         outcome: "failed",
-         failure: zD(DD)
-       })))
+     function qI(II, JI) {
+       var iI, pI, rI, mI;
+       const EI = JI.worldDistance;
+       if (null !== EI) {
+         if ("worldgen" !== II.Qx.type) throw new Error(`worldDistance= needs a worldgen scene (groundTruth): ${II.name}'s world is ${II.Qx.type}`);
+         const [JI, iI] = EI, [pI, rI] = XI, [mI, gI] = HI;
+         if (JI < pI || JI > rI || iI < mI || iI > gI) throw new Error(`worldDistance=${JI},${iI} is outside the client's clamp (horizontal ${pI}-${rI}, vertical ${mI}-${gI})`)
+       }
+       return "worldgen" !== II.Qx.type || null === JI.worldSeed && null === JI.worldCenter && null === EI ? II : {
+         ...II,
+         Qx: {
+           ...II.Qx,
+           seed: null !== (iI = JI.worldSeed) && void 0 !== iI ? iI : II.Qx.seed,
+           center: null !== (pI = JI.worldCenter) && void 0 !== pI ? pI : II.Qx.center,
+           horizontalDistance: null !== (rI = null === EI || void 0 === EI ? void 0 : EI[0]) && void 0 !== rI ? rI : II.Qx.horizontalDistance,
+           verticalDistance: null !== (mI = null === EI || void 0 === EI ? void 0 : EI[1]) && void 0 !== mI ? mI : II.Qx.verticalDistance
+ ... (2 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L739` → after: `L173-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L173-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/282.js#L173-L176) · [Before (L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/282.js#L739)

```diff
-       return "outcome" in DD && "failed" === DD.outcome
+       if (null === II) return null;
+       const JI = Number(II);
+       if (!Number.isInteger(JI) || JI <= 0) throw new Error(`Expected a positive integer, got "${II}"`);
+       return JI
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L743-L764` → after: `L180-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L180-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/282.js#L180-L183) · [Before (L743-L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/282.js#L743-L764)

```diff
-       return console.error("Error when trying to get with new name from DB", DD), {
-         outcome: "refused",
-         message: DD
-       }
-     }
-     async function yD(DD) {
-       const JD = await jD(DD, "/index/name/random", {});
-       return tD(JD) ? JD : "err" in JD ? eD(JD.err) : (DD.setPlayerName(JD.name), {
-         outcome: "changed",
-         name: JD.name
-       })
-     }
-     async function hD(DD, JD) {
-       const FD = await jD(DD, "/index/name/update", {
-         name: JD
-       });
- ... (6 more removed lines; see GitHub link above)
+       if (null === II) return null;
+       const JI = II.split(",").map(Number);
+       if (3 !== JI.length || JI.some((II => !Number.isFinite(II)))) throw new Error(`Expected x,y,z, got "${II}"`);
+       return [JI[0], JI[1], JI[2]]
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L767-L771` → after: `L186-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L186-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/282.js#L186-L190) · [Before (L767-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/282.js#L767-L771)

```diff
-     function rD(DD, JD) {
-       let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
-       const kD = 1 === JD ? 1 : 10 ** (JD - 1),
-         UD = String(kD + Math.floor(FD() * (10 ** JD - kD)));
-       return `${DD.slice(0,sD.l-JD)}${UD}`
+     function KI(II) {
+       if (null === II) return null;
+       const JI = II.split(",").map(Number);
+       if (2 !== JI.length || JI.some((II => !Number.isInteger(II) || II <= 0))) throw new Error(`Expected worldDistance=horizontal,vertical in whole chunks, got "${II}"`);
+       return [JI[0], JI[1]]
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L773-L784` → after: `L192-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L192-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/282.js#L192-L194) · [Before (L773-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/282.js#L773-L784)

```diff
-     const GD = [1, 2, 3, 4];
-     async function BD(DD, JD) {
-       const FD = await hD(DD, JD);
-       if ("taken" !== FD.outcome) return FD;
-       for (const kD of GD) {
-         const FD = rD(JD, kD),
-           sD = await hD(DD, FD);
-         if ("taken" !== sD.outcome) return sD
-       }
-       return {
-         outcome: "taken"
-       }
+ 
+     function yI(II) {
+       return null === II || "" === II ? null : "0" !== II && "false" !== II
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/283.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/283.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/283.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/283.js#L2)

```diff
- export const ids = [283];
+ export const ids = [283, 284];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L4` → after: `L4-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L4-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/283.js#L4-L22) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/283.js#L4)

```diff
-   38424: (DD, JD, FD) => {
+   38517: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       reportJsMainStall: () => gI,
+       resetJsMainStallReport: () => wI
+     });
+     var pI = iI(38524),
+       rI = iI(2462),
+       mI = iI(38528);
+     let EI = !1;
+ 
+     function gI(II, JI, iI, gI) {
+       EI || (EI = !0, (0, rI.reportClientError)("wasm_load", (0, mI.c)(II, JI, iI, gI, (0, mI.e)()), "JS-mainStall", !0, pI.CAPPED_COUNTS_VISIT_CAP))
+     }
+ 
+     function wI() {
+       EI = !1
+ ... (3 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L6` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/283.js#L24-L25) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/283.js#L6)

```diff
-       c: () => mD
+       c: () => EI,
+       e: () => mI
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L8-L106` → after: `L27-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L27-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/283.js#L27-L32) · [Before (L8-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/283.js#L8-L106)

```diff
-     var kD = FD(66),
-       sD = FD(38446),
-       UD = FD(18),
-       xD = FD(1447),
-       dD = FD(2326),
-       uD = FD(6962),
-       pD = FD(1870),
-       zD = FD(2980),
-       jD = FD(1875),
-       tD = FD(2449),
-       eD = FD(1862),
-       yD = FD(1558),
-       hD = FD(2204),
-       rD = FD(2983),
-       GD = FD(3016),
-       BD = FD(1385),
- ... (83 more removed lines; see GitHub link above)
+     var pI = iI(991),
+       rI = iI(38534);
+ 
+     function mI() {
+       var II;
+       return null !== (II = (0, pI.r)()) && void 0 !== II ? II : "unknown"
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L108-L112` → after: `L34-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L34-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/283.js#L34-L48) · [Before (L108-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/283.js#L108-L112)

```diff
-     var CD = FD(38413),
-       ZD = FD(38441),
-       VD = FD(1349);
-     const bD = 6e4,
-       TD = 5e3;
+ 
+     function EI(II, JI, iI, pI, mI) {
+       const EI = null === JI ? "untimed" : `${Math.round(JI)} ms`;
+       return `frames stalled, ${iI}, gpu ${(0,rI.c)(mI)}, blocking ${EI}, drawn ${Math.round(II)} ms apart, timers ${pI.timers}, timer gap ${Math.round(pI.longestGapMs)} ms`
+     }
+   },
+   38524: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       CAPPED_COUNTS_VISIT_CAP: () => mI,
+       reportCappedWasmFailure: () => wI,
+       reportUncappedWasmFailure: () => gI,
+       reportWasmCrash: () => rI,
+       reportWasmFailure: () => EI
+     });
+     var pI = iI(2462);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L115` → after: `L51-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L51-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/283.js#L51-L58) · [Before (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/283.js#L115)

```diff
-       return null === (0, sD.k)(DD) && DD.replace(/[\s-]/g, "").length >= sD.e
+       (0, pI.reportClientError)("wasm_load", II.message, II.code)
+     }
+     const mI = pI.MAX_ERRORS_PER_VISIT - 4;
+ 
+     function EI(II, JI, iI, rI) {
+       (0, pI.reportClientError)(II, JI, iI, !1, pI.MAX_ERRORS_PER_VISIT, {
+         context: rI
+       })
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L118-L333` → after: `L61-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L61-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/283.js#L61-L69) · [Before (L118-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/283.js#L118-L333)

```diff
-     function mD(DD) {
-       let {
-         initialCode: JD,
-         onSpend: FD
-       } = DD;
-       const {
-         t: nD
-       } = (0, xD.I)(), qD = function() {
-         const DD = (0, CD.c)(),
-           [JD, FD] = (0, kD.useState)(!1);
-         return (0, kD.useEffect)((() => {
-           if (null !== DD) return;
-           const JD = setTimeout((() => {
-             FD(!0)
-           }), TD);
-           return () => {
- ... (200 more removed lines; see GitHub link above)
+     function gI(II, JI, iI, rI) {
+       (0, pI.reportClientError)(II, JI, iI, !1, 1 / 0, {
+         context: rI
+       })
+     }
+ 
+     function wI(II, JI, iI, rI) {
+       (0, pI.reportClientError)(II, JI, iI, !1, mI, {
+         context: rI
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L337` → after: `L73-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/283.js#L73-L76) · [Before (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/283.js#L337)

```diff
-   38413: (DD, JD, FD) => {
+   38534: (II, JI, iI) => {
+     function pI(II) {
+       return String(II).replace(/\d/g, (II => String.fromCharCode(97 + Number(II))))
+     }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L339-L446` → after: `L78-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/283.js#L78-L79) · [Before (L339-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/283.js#L339-L446)

```diff
-       c: () => UD,
-       f: () => xD
-     });
-     var kD = FD(105),
-       sD = FD(5060);
- 
-     function UD() {
-       const DD = kD.featureFlags.isOwnTopLevelSite,
-         JD = sD.d.useAnswer(DD);
-       return DD ? null === JD ? null : JD ? "on" : "off" : "offSite"
-     }
- 
-     function xD() {
-       return "on" === UD()
-     }
-   },
- ... (92 more removed lines; see GitHub link above)
+       c: () => pI
+     })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/284.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/284.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L4-L16` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/284.js#L4-L10) · [Before (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/284.js#L4-L16)

```diff
-   38553: (DD, JD, FD) => {
-     FD.d(JD, {
-       b: () => zJ,
-       e: () => mJ,
-       g: () => XJ,
-       k: () => QJ,
-       l: () => WJ,
-       m: () => ZJ,
-       p: () => TJ,
-       q: () => iJ,
-       t: () => EJ,
-       x: () => wJ,
-       B: () => KJ
+   38524: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       CAPPED_COUNTS_VISIT_CAP: () => mI,
+       reportCappedWasmFailure: () => wI,
+       reportUncappedWasmFailure: () => gI,
+       reportWasmCrash: () => rI,
+       reportWasmFailure: () => EI
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L18-L53` → after: `L12-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L12-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/284.js#L12-L22) · [Before (L18-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/284.js#L18-L53)

```diff
-     var kD = FD(905),
-       sD = FD(18),
-       UD = FD(105),
-       xD = FD(2088),
-       dD = FD(6695),
-       uD = FD(5689),
-       pD = FD(5692),
-       zD = FD(5823),
-       jD = FD(5819),
-       tD = FD(27);
-     const {
-       windows: eD,
-       target: yD,
-       stepDown: hD,
-       stepUp: rD,
-       noGain: GD,
- ... (20 more removed lines; see GitHub link above)
+     var pI = iI(2462);
+ 
+     function rI(II) {
+       (0, pI.reportClientError)("wasm_load", II.message, II.code)
+     }
+     const mI = pI.MAX_ERRORS_PER_VISIT - 4;
+ 
+     function EI(II, JI, iI, rI) {
+       (0, pI.reportClientError)(II, JI, iI, !1, pI.MAX_ERRORS_PER_VISIT, {
+         context: rI
+       })
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L56-L344` → after: `L25-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L25-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/284.js#L25-L28) · [Before (L56-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/284.js#L56-L344)

```diff
-     function cD(DD, JD, FD) {
-       const {
-         fast: kD,
-         masked: sD,
-         longFrame: UD,
-         paced: xD
-       } = DD;
-       return !UD && (kD && !xD || JD) ? sD && !FD ? "hold" : "rise" : sD ? DD.dropping ? "break" : "hold" : (UD ? kD || JD : kD && !FD) ? "hold" : "break"
-     }
-     const CD = eD.windowMs,
-       ZD = eD.settleMs,
-       VD = eD.graceMs,
-       bD = eD.minIntervals,
-       TD = 1e3 * bD / CD,
-       iD = Math.floor(1e4 / CD),
-       mD = GD.backoffMs,
- ... (273 more removed lines; see GitHub link above)
+     function gI(II, JI, iI, rI) {
+       (0, pI.reportClientError)(II, JI, iI, !1, 1 / 0, {
+         context: rI
+       })
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L347-L800` → after: `L31-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/284.js#L31-L33) · [Before (L347-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/284.js#L347-L800)

```diff
-     function HD(DD) {
-       let {
-         fps: JD,
-         targetFps: FD
-       } = DD;
-       if (null === JD || null === FD || FD <= 0) return "fps unread";
-       const {
-         cleanShare: kD,
-         dropShare: sD
-       } = pD.b.target;
-       return JD >= FD * kD ? "fps at target" : JD < FD * sD ? "fps dropping" : "fps near target"
-     }
- 
-     function oD(DD) {
-       let {
-         dpr: JD,
- ... (438 more removed lines; see GitHub link above)
+     function wI(II, JI, iI, rI) {
+       (0, pI.reportClientError)(II, JI, iI, !1, mI, {
+         context: rI
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/285.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/285.js` (134 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L2)

```diff
- export const ids = [285];
+ export const ids = [285, 298];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L4)

```diff
-   41405: (DD, JD, FD) => {
+   39272: (II, JI, iI) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L6-L7)

```diff
-       e: () => kD,
-       f: () => sD
+       c: () => uI
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L9-L92` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L8-L13) · [Before (L9-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L9-L92)

```diff
-     const kD = "renderer",
-       sD = "bloxdRenderer"
-   },
-   41397: (DD, JD, FD) => {
-     FD.d(JD, {
-       $: () => qJ,
-       Bb: () => aJ,
-       C: () => NJ,
-       E: () => vJ,
-       Eb: () => AD,
-       Fb: () => kJ,
-       H: () => gJ,
-       Jb: () => oJ,
-       L: () => wJ,
-       M: () => nJ,
-       Mb: () => SJ,
- ... (68 more removed lines; see GitHub link above)
+     var pI = iI(1015),
+       rI = iI(2358),
+       mI = iI(2771),
+       EI = iI(1566),
+       gI = iI(4936),
+       wI = iI(1453);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L95-L106` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L16) · [Before (L95-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L95-L106)

```diff
-       const DD = document.createElement("canvas");
-       let JD = "";
-       DD.addEventListener("webglcontextcreationerror", (DD => {
-         JD = DD.statusMessage
-       }));
-       try {
-         var FD, kD;
-         null === (FD = DD.getContext("webgl")) || void 0 === FD || null === (kD = FD.getExtension("WEBGL_lose_context")) || void 0 === kD || kD.loseContext()
-       } catch (sD) {
-         return String(sD)
-       }
-       return JD
+       return (0, gI.b)(pI.L, null !== rI.appBridge.appHello && null === (0, mI.appHelloStore)())
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L109-L130` → after: `L19-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L19-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L19-L26) · [Before (L109-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L109-L130)

```diff
-     function gD(DD) {
-       let JD;
-       try {
-         JD = DD.getContext("webgl", {
-           powerPreference: cD.d
-         })
-       } catch {
-         JD = null
-       }
-       if (null === JD) return null;
-       let FD = null;
-       try {
-         const DD = JD.getParameter(JD.MAX_TEXTURE_SIZE);
-         FD = "number" === typeof DD && DD > 0 ? DD : null
-       } catch {
-         FD = null
- ... (6 more removed lines; see GitHub link above)
+     function uI() {
+       const {
+         t: II
+       } = (0, EI.D)();
+       return MI() ? (0, wI.jsx)("div", {
+         className: "StoreAppUpdateLine SmallTextLight",
+         children: II("dailyDrop:updateAppToBuy")
+       }) : null
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L132-L142` → after: `L28-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L28-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L28-L38) · [Before (L132-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L132-L142)

```diff
-     const vD = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]),
-       PD = "mali_valhall",
-       lD = "mali_bifrost",
-       OD = "adreno_6",
-       QD = new Map([
-         ["intel_gen11", "gen11_low_webgl2"],
-         ["intel_xe_lp", "n100_webgl2"]
-       ]);
-     const XD = new Set(["nvidia_pre_turing"]),
-       wD = new Set(["intel_gen7_8"]),
-       WD = new Set(["intel_gen11"]);
+   },
+   39033: (II, JI, iI) => {
+     iI.d(JI, {
+       e: () => MI
+     });
+     var pI = iI(66),
+       rI = iI(1427),
+       mI = iI.n(rI),
+       EI = iI(4977),
+       gI = iI(1481),
+       wI = iI(1453);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L144-L145` → after: `L40-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L40-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L40-L56) · [Before (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L144-L145)

```diff
-     function AD(DD, JD) {
-       return wD.has(JD) || "chrome_os" === DD && WD.has(JD)
+     function MI() {
+       const {
+         userContext: II
+       } = (0, gI.b)(), [JI] = (0, pI.useState)(EI.g);
+       return (0, wI.jsxs)("div", {
+         className: "CharacterCustomisationLoading",
+         children: [(0, wI.jsx)("div", {
+           className: "CharacterCustomisationLoadingItems"
+         }), (0, wI.jsx)("div", {
+           className: mI()("CharacterCustomisationLoadingFigure", {
+             CharacterCustomisationLoadingJsCanvas: JI
+           }),
+           children: (0, wI.jsx)(EI.c, {
+             outfit: II.getPlayerCosmetics()
+           })
+         })]
+ ... (1 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L147-L154` → after: `L58-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L58-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L58-L87) · [Before (L147-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L147-L154)

```diff
-     const DJ = new Map([
-       ["1636", ["gcn-5"]],
-       ["1638", ["gcn-5"]],
-       ["164c", ["rdna-2", "gcn-5"]],
-       ["15e7", ["rdna-2", "gcn-5"]]
-     ]);
-     const JJ = 2,
-       FJ = new Set(["powervr_rogue"]);
+   },
+   39023: (II, JI, iI) => {
+     iI.d(JI, {
+       e: () => NI,
+       f: () => CI
+     });
+     iI(39027);
+     var pI = iI(66),
+       rI = iI(39033),
+       mI = iI(38624),
+       EI = iI(38617),
+       gI = iI(1908),
+       wI = iI(1481),
+       MI = iI(2771),
+       uI = iI(5016),
+       xI = iI(1488),
+ ... (14 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L156-L159` → after: `L89-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L89-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L89-L90) · [Before (L156-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L156-L159)

```diff
-     function kJ(DD, JD) {
-       if ("chrome_os" !== DD) return !1;
-       const FD = JD();
-       return null !== FD && FJ.has((0, xD.m)(FD.vendor, FD.renderer))
+     function CI(II) {
+       XI.p.Mx(nI, II), LI.b.openPage(kI.r.CUSTOMISATION)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L162-L163` → after: `L93-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L93-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L93-L112) · [Before (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L162-L163)

```diff
-     function sJ(DD) {
-       return XD.has(DD)
+     function FI() {
+       const {
+         t: II
+       } = (0, hI.D)(), {
+         userContext: JI
+       } = (0, wI.b)(), iI = (0, mI.g)(), pI = (0, yI.jsxs)(ZI.LinkPreserveSearch, {
+         className: "CharCustomisationViewProfile",
+         to: (0, eI.i)({
+           name: JI.getPlayerName()
+         }),
+         onClick: () => {
+           LI.b.close()
+         },
+         children: [(0, yI.jsx)(gI.d, {
+           name: "arrow-up-right-from-square"
+         }), " ", II("profileCard:viewProfile")]
+ ... (4 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L166-L172` → after: `L115-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L115-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L115-L168) · [Before (L166-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L166-L172)

```diff
-     function UJ(DD, JD, FD) {
-       if ("android_qualcomm" === DD && JD === OD && "mobileAndroid" === FD) return "adreno6_webgl2";
-       if (!vD.has(DD)) return null;
-       if ("android_arm" === DD && JD === lD) return "bifrost_webgl2";
-       if ("chromeos_intel" === DD && "intel_gen9" !== JD) return "cros_intel_webgl2";
-       const kD = "windows_intel_low" === DD ? QD.get(JD) : void 0;
-       return void 0 !== kD ? kD : "android_arm" === DD && JD === PD && "mobileAndroid" !== FD ? "webgpu_default" : "webgl_default"
+     function NI(II) {
+       var JI, iI, EI;
+       let {
+         show: gI
+       } = II;
+       const {
+         t: uI
+       } = (0, hI.D)(), {
+         userContext: eI
+       } = (0, wI.b)(), LI = (0, MI.usePurchasesAllowed)(), XI = (0, pI.useRef)(null);
+       var ZI, CI;
+       eI !== xI.NULL_USER_CONTEXT && (null === (JI = XI.current) || void 0 === JI ? void 0 : JI.whamm) !== eI.whamm && (XI.current = {
+         whamm: eI.whamm,
+         mountKey: (null !== (ZI = null === (CI = XI.current) || void 0 === CI ? void 0 : CI.mountKey) && void 0 !== ZI ? ZI : -1) + 1
+       });
+       const [NI, AI] = (0, pI.useState)("characters"), [VI, bI] = (0, pI.useState)({
+ ... (38 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L176-L182` → after: `L193-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L193-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L193-L240) · [Before (L176-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L176-L182)

```diff
-       return eJ((() => {
-         var JD, FD, kD, sD;
-         const dD = null !== (JD = null === (FD = DD.info) || void 0 === FD ? void 0 : FD.vendor) && void 0 !== JD ? JD : "";
-         return "windows" === (0, eD.getOperatingSystem)() && "" !== dD && "intel" !== (0, eD.normaliseGpuVendor)(dD) ? null : ((0, eD.seedGpuVendor)(dD), (0, nD.l)() ? "webgl_default" : UJ((0, UD.d)(), function(DD, JD, FD) {
-           return FD !== lD || "" !== DD && !(0, xD.o)(DD, lD) ? (0, xD.i)(DD, JD) : lD
-         }(dD, null !== (kD = null === (sD = DD.info) || void 0 === sD ? void 0 : sD.architecture) && void 0 !== kD ? kD : "", (0, xD.q)()), hD.siteUsed))
-       }))
+       let {
+         state: JI,
+         view: iI,
+         claiming: rI,
+         onOpen: mI
+       } = II;
+       const {
+         t: gI
+       } = (0, pI.D)(), wI = (0, EI.useRef)(null), MI = "ready" === iI.kind;
+       return (0, PI.d)(wI, MI), (0, LI.jsxs)(xI.d, {
+         level: 3,
+         ref: wI,
+         className: uI()("DailyDropTile", {
+           DailyDropTileReady: MI
+         }),
+         children: [MI && (0, LI.jsx)(eI.e, {
+ ... (32 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L186-L203` → after: `L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L256) · [Before (L186-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L186-L203)

```diff
-       return eJ((() => {
-         var JD;
-         const FD = function(DD, JD, FD) {
-           const kD = JD.architecture.toLowerCase(),
-             sD = DD => "" === kD || DD.includes(kD);
-           if ("windows" !== DD || "amd" !== (0, eD.normaliseGpuVendor)(JD.vendor) || ![...DJ.values()].some(sD)) return !1;
-           const xD = FD(),
-             dD = null === xD ? void 0 : (0, UD.f)(xD.renderer),
-             uD = void 0 === dD ? void 0 : DJ.get(dD);
-           return void 0 !== uD && sD(uD)
-         }(null !== (JD = (0, eD.pageOperatingSystem)()) && void 0 !== JD ? JD : "other", DD, (() => {
-           var DD;
-           return null !== (DD = (0, cD.q)()) && void 0 !== DD ? DD : (0, cD.E)()
-         }));
-         if (!FD) return null;
-         const sD = yD.e.vega_igpu_webgpu_v1;
- ... (2 more removed lines; see GitHub link above)
+       return II / (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : NI) * 2 * Math.PI
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L206-L296` → after: `L259-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L259-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L259-L268) · [Before (L206-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L206-L296)

```diff
-     function uJ() {
-       var DD;
-       return {
-         gpu: null !== (DD = navigator.gpu) && void 0 !== DD ? DD : null,
-         webgl2: YD.f,
-         webgl1: () => function(DD) {
-           let JD, FD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VD.c;
-           try {
-             JD = DD.getContext("webgl")
-           } catch {
-             JD = null
-           }
-           if (null === JD) return [aD];
-           const kD = [];
-           try {
-             for (const sD of FD.extensions) null === JD.getExtension(sD) && kD.push(sD);
- ... (75 more removed lines; see GitHub link above)
+     function bI(II, JI) {
+       let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : NI;
+       const pI = (II / (2 * Math.PI / iI) % iI + iI) % iI;
+       let rI = null,
+         mI = 1 / 0;
+       for (let EI = 0; EI < iI; EI++) {
+         if (!JI[EI]) continue;
+         const II = Math.abs(EI - pI),
+           gI = Math.min(II, iI - II);
+         gI < mI && (rI = EI, mI = gI)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L300-L302` → after: `L273-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L273-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L273-L278) · [Before (L300-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L300-L302)

```diff
-     function pJ() {
-       var DD, JD;
-       return null !== (DD = null === (JD = tJ(!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0])) || void 0 === JD ? void 0 : JD.asked) && void 0 !== DD ? DD : null
+     function WI(II, JI) {
+       let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : NI;
+       const pI = bI(II, JI, iI);
+       if (null === pI) return II;
+       const rI = VI(pI, iI) - II;
+       return II + rI - 2 * Math.PI * Math.round(rI / (2 * Math.PI))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L304` → after: `L280-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L280-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L280-L282) · [Before (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L304)

```diff
-     let zJ = null;
+     const GI = 32,
+       jI = 1e3,
+       oI = 3e3;
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L306-L307` → after: `L284-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L284-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L284-L298) · [Before (L306-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L306-L307)

```diff
-     function jJ() {
-       return zJ
+     function fI(II) {
+       if (0 === II.width || 0 === II.height) return !0;
+       const JI = document.createElement("canvas");
+       JI.width = GI, JI.height = GI;
+       const iI = JI.getContext("2d", {
+         willReadFrequently: !0
+       });
+       if (!iI) return !0;
+       iI.drawImage(II, 0, 0, GI, GI);
+       const {
+         data: pI
+       } = iI.getImageData(0, 0, GI, GI);
+       for (let rI = 3; rI < pI.length; rI += 4)
+         if (pI[rI] > 0) return !1;
+       return !0
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L310-L334` → after: `L301-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L301-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L301-L302) · [Before (L310-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L310-L334)

```diff
-     function tJ() {
-       let DD = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-       if ((0, uD.n)("render") && "webgl1" === (0, uD.j)("renderer")) return {
-         asked: "webgl1",
-         from: "debug"
-       };
-       const JD = [
-         ["url", () => new URLSearchParams(window.location.search).get(jD.e)],
-         ["key", () => GD.h.getItem(jD.f)],
-         ["legacy", () => {
-           const JD = localStorage.getItem(ND);
-           return null !== JD && DD && localStorage.removeItem(ND), "1" === JD ? "webgl2" : null
-         }]
-       ];
-       for (const [FD, kD] of JD) {
-         let DD = null;
- ... (9 more removed lines; see GitHub link above)
+     function sI(II) {
+       II.width = 0, II.height = 0
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L337-L341` → after: `L305-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L305-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L305-L320) · [Before (L337-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L337-L341)

```diff
-     function eJ(DD) {
-       try {
-         return DD()
-       } catch {
-         return null
+     function tI() {
+       return "hidden" === document.visibilityState
+     }
+     async function SI(II) {
+       let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => jI;
+       for (;;) {
+         await (tI() ? new Promise((II => {
+           const JI = () => {
+             tI() || (document.removeEventListener("visibilitychange", JI), II())
+           };
+           document.addEventListener("visibilitychange", JI)
+         })) : Promise.resolve());
+         const iI = Math.min(JI(), jI);
+         if (iI <= 0) return null;
+         const pI = await II.captureFrame(iI);
+         if (null !== pI || !tI()) return null !== pI && fI(pI) ? (sI(pI), null) : pI
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L344-L345` → after: `L323-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L323-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L323-L334) · [Before (L344-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L344-L345)

```diff
- 
-     function yJ(DD) {
+     async function TI(II, JI) {
+       const iI = performance.now();
+       let pI = 0,
+         rI = tI() ? iI : null;
+       const mI = () => {
+           tI() ? rI ??= performance.now() : null !== rI && (pI += performance.now() - rI, rI = null)
+         },
+         EI = () => {
+           const II = performance.now();
+           return oI - (II - iI - pI - (null === rI ? 0 : II - rI))
+         };
+       document.addEventListener("visibilitychange", mI);
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L347-L349` → after: `L336-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L336-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L336-L340) · [Before (L347-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L347-L349)

```diff
-         return DD()
-       } catch {
-         return !1
+         let iI = await SI(II);
+         for (; null === iI && JI() && EI() > 0;) iI = await SI(II, EI);
+         return iI
+       } finally {
+         document.removeEventListener("visibilitychange", mI)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L354` → after: `L347-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L347-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L347-L355) · [Before (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L354)

```diff
-       return "lite" === DD ? "webgpu" : "webgl2" === DD || "babylon" === DD ? "webgl" : null
+       let {
+         cosmetics: JI
+       } = II;
+       return (0, LI.jsx)("div", {
+         className: "DailyDropRevealHead",
+         children: (0, LI.jsx)(dI.b, {
+           cosmetics: JI
+         })
+       })
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L358-L413` → after: `L359-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L359-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L359-L400) · [Before (L358-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L358-L413)

```diff
-       return "none" === DD || "compatibility_mode" === DD
-     }
-     async function GJ() {
-       let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uJ();
-       const JD = await async function(DD) {
-         var JD, FD, kD;
-         const sD = SJ(DD),
-           {
-             source: UD
-           } = sD,
-           dD = !sD.asked,
-           uD = "gpu" in sD && sD.heldBack,
-           pD = function(DD) {
-             let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-             return uD && !rJ(DD) ? {
-               reason: "webgl_holdback",
- ... (40 more removed lines; see GitHub link above)
+       let {
+         worn: JI,
+         EI: iI,
+         gI: rI,
+         prompting: gI,
+         className: wI
+       } = II;
+       const {
+         t: MI
+       } = (0, pI.D)(), kI = (0, EI.useRef)(null), [eI, PI] = (0, EI.useState)(null), [DI, XI] = (0, EI.useState)(!1), HI = (0, EI.useMemo)((() => ({
+         ...JI,
+         [iI]: rI
+       })), [JI, iI, rI]), qI = (0, EI.useRef)([]), hI = (0, EI.useRef)(null), ZI = (0, EI.useRef)(0), KI = (0, EI.useRef)(null), yI = (0, EI.useRef)(!0), cI = (0, EI.useCallback)((() => {
+         const II = hI.current,
+           JI = qI.current,
+           iI = bI(ZI.current, JI),
+ ... (26 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L415-L435` → after: `L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L402) · [Before (L415-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L415-L435)

```diff
-       }(DD);
-       if (rJ(JD.reason)) return {
-         backend: "webgpu",
-         ...JD
-       };
-       const FD = "webgl1" === DD.override(),
-         kD = "not_requested" === JD.reason && ("override" === JD.source || "claim" === JD.source),
-         sD = !FD && !kD && DD.webgl1First();
-       if (!FD && !sD && DD.webgl2()) return {
-         backend: "webgl",
-         ...JD
-       };
-       const UD = DD.webgl1();
-       return 0 === UD.length ? {
-         backend: "webgl1",
-         ...JD
- ... (5 more removed lines; see GitHub link above)
+         rI > 0 && console.info(`Lucky Skin Block's Before: ${rI} stills in ${Math.round(performance.now()-iI)} ms`)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L439` → after: `L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L527) · [Before (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L439)

```diff
-     function BJ(DD, JD, FD) {
+     function vI(II) {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L441-L443` → after: `L529-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L529-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L529-L530) · [Before (L441-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L441-L443)

```diff
-         intelGen9: kD,
-         webGlArm: sD,
-         webGlDefaultFamily: UD
+         drop: JI,
+         onClose: iI
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L445` → after: `L532-L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L532-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L532-L708) · [Before (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L445)

```diff
-       return "default" !== DD ? null : kD && FD.intelGen9OnWebGl() ? "intel_gen9" : null !== sD && FD.gpuClassOnWebGl(sD) ? "gpu_class_webgl" : UD ? "gpu_wasm_arm" : null
+       const {
+         t: rI
+       } = (0, pI.D)(), {
+         userContext: gI
+       } = (0, hI.b)(), {
+         state: wI,
+         view: MI
+       } = (0, mI.w)(), [eI, PI] = (0, EI.useState)("closed"), [XI] = (0, EI.useState)((() => ({
+         ...gI.getPlayerCosmetics()
+       }))), [CI] = (0, EI.useState)((() => (0, mI.h)(JI, XI))), [FI, NI] = (0, EI.useState)(!1), [AI, VI] = (0, EI.useState)(!1), [bI] = (0, EI.useState)((() => null === wI ? Promise.resolve(null) : (0, RI.i)(wI))), [WI, GI] = (0, EI.useState)(null), jI = (0, ZI.b)(), {
+         gameState: oI
+       } = (0, KI.o)(["gameState"]);
+       async function fI() {
+         const II = await bI;
+         jI.current && (null === II ? (iI(), (0, RI.n)(wI)) : ((0, QI.e)(), GI(II), PI("remind")))
+       }
+ ... (161 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L449-L453` → after: `L714-L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L714-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L714-L731) · [Before (L449-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L449-L453)

```diff
-       let {
-         source: FD
-       } = JD;
-       return "pack" === FD || "claim" === FD ? void 0 : (0, ED.m)(FD, DD.defaultCompatibility)
-     }
+       const {
+         t: iI
+       } = (0, pI.D)(), rI = function(II, JI) {
+         const {
+           state: iI,
+           view: pI
+         } = (0, mI.w)(), [rI, MI] = (0, EI.useState)(!1), [uI, xI] = (0, EI.useState)(!1), [kI, eI] = (0, EI.useState)(null), PI = (0, EI.useRef)(null), DI = (0, EI.useRef)(!1), LI = JI && "ready" === (null === pI || void 0 === pI ? void 0 : pI.kind);
+         (0, EI.useEffect)((() => {
+           II ? LI && !DI.current && (DI.current = !0, (0, mI.r)("daily_drop.shown", "tile")) : DI.current = !1
+         }), [II, LI]), (0, EI.useEffect)((() => {
+           II || (hI(), xI(!1))
+         }), [II]);
+         const XI = II && null === kI && !(0, mI.o)(pI);
+         (0, EI.useEffect)((() => {
+           XI && wI.b.openPage(gI.r.CUSTOMISATION)
+         }), [XI]);
+ ... (2 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L455-L493` → after: `L733-L781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L733-L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L733-L781) · [Before (L455-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L455-L493)

```diff
-     function SJ(DD) {
-       const JD = DD.override(),
-         FD = DD.webGpuSetting(),
-         kD = null === JD && !0 !== FD && DD.Ct(),
-         sD = null !== JD || null !== FD || kD ? null : DD.claimed(),
-         UD = null !== JD ? "override" : !0 === FD ? "setting" : kD ? "pack" : !1 === FD ? "setting" : null !== sD ? "claim" : "default",
-         xD = function(DD) {
-           return "override" === DD || "setting" === DD
-         }(UD);
-       if ("webgl" === JD || "webgl1" === JD || "webgl" === sD || "setting" === UD && !1 === FD) return {
-         source: UD,
-         asked: xD,
-         refused: "not_requested"
-       };
-       if (!DD.gpu) return {
-         source: UD,
- ... (23 more removed lines; see GitHub link above)
+         function hI() {
+           null !== PI.current && (PI.current = null, eI(null))
+         }
+         return qI.current = II, {
+           state: iI,
+           view: pI,
+           claiming: rI,
+           claimFailed: uI,
+           reveal: kI,
+           open: async function() {
+             if (!HI.current) {
+               HI.current = !0, MI(!0), xI(!1);
+               try {
+                 const {
+                   state: II,
+                   drop: JI
+ ... (33 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L496-L504` → after: `L784-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L784-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L784-L801) · [Before (L496-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L496-L504)

```diff
-     let fJ = !1;
-     async function nJ(DD) {
-       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uJ();
-       if (null === DD) return null;
-       const FD = await GJ(JD);
-       return fJ = !("missing" in FD) && "webgpu" === FD.backend && "claim" === FD.source, "missing" in FD ? FD : {
-         ...FD,
-         load: DD[FD.backend]
-       }
+ 
+     function JJ(II) {
+       let {
+         show: JI
+       } = II;
+       const iI = IJ(JI, JI);
+       return (0, rI.z)(JI && iI.shown, (0, rI.B)(), (II => {
+         (0, mI.r)("daily_drop.store_only_open", II)
+       })), JI && iI.shown ? (0, LI.jsx)(BI.e, {
+         className: "Store",
+         children: (0, LI.jsxs)("div", {
+           className: "StoreScroller StoreDailyDropOnly",
+           children: [iI.claimFailed, iI.tile && (0, LI.jsxs)("div", {
+             className: "StoreDailyDropOnlyTile",
+             children: [iI.tile, (0, LI.jsx)(zI.c, {})]
+           }), iI.reveal]
+ ... (2 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L506-L523` → after: `L803-L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L803-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L803-L822) · [Before (L506-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L506-L523)

```diff
-     async function qJ(DD, JD) {
-       let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : uJ().gpu,
-         kD = arguments.length > 3 ? arguments[3] : void 0;
-       if ("webgpu" !== DD.backend) return !1;
-       const sD = YJ(DD, JD, "indirectDraws", "off", "on");
-       if (null !== sD) return sD;
-       if ("vega_webgpu_no_indirect" === DD.vegaArm) return !0;
-       if (null !== DD.adapter && (0, LD.o)(DD.adapter, kD)) return !0;
-       if (null === FD) return !1;
-       try {
-         var UD;
-         const DD = await (0, bD.i)(FD.requestAdapter({
-           powerPreference: "low-power"
-         }).then((async DD => (null !== DD && await (0, CD.e)(DD), DD))), QJ, `the low-power requestAdapter didn't settle in ${QJ/1e3} s`);
-         return (0, LD.o)(null !== (UD = null === DD || void 0 === DD ? void 0 : DD.info) && void 0 !== UD ? UD : {}, kD)
-       } catch (xD) {
- ... (2 more removed lines; see GitHub link above)
+   },
+   38857: (II, JI, iI) => {
+     iI.d(JI, {
+       e: () => PI,
+       i: () => eI,
+       k: () => XI,
+       n: () => HI
+     });
+     var pI = iI(12),
+       rI = iI(3218),
+       mI = iI(3229),
+       EI = iI(2253),
+       gI = iI(3241),
+       wI = iI(32),
+       MI = iI(1488),
+       uI = iI(4667);
+ ... (4 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L526-L530` → after: `L825-L837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L825-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L825-L837) · [Before (L526-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L526-L530)

```diff
-     function IJ(DD, JD, FD) {
-       let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, eD.pageOperatingSystem)();
-       if ("webgpu" !== DD.backend) return !1;
-       const sD = YJ(DD, JD, "terrainFetch", "texture", "storage");
-       return null !== sD ? sD : null !== DD.adapter && ((0, LD.j)(DD.adapter, FD) || (0, LD.g)(DD.adapter, kD))
+     function eI(II) {
+       return async function(II) {
+         if (II.remindersOn || (0, pI.e)(pI.d.get("gameState"))) return null;
+         const JI = await kI();
+         if (null !== wI.g.getItem(JI)) return null;
+         const [iI, EI] = await Promise.all([(0, mI.h)().catch((II => (console.error("Couldn't tell whether this device can take push notifications:", II), null))), DI()]);
+         if (null === iI && !EI) return null;
+         if (null !== iI && ((0, rI.d)() || (0, mI.i)())) return null;
+         return {
+           askedKey: JI,
+           requester: iI
+         }
+       }(II).catch((II => (console.error("Failed to tell whether to ask about Lucky Skin Block reminders:", II), null)))
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L534-L536` → after: `L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L841) · [Before (L534-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L534-L536)

```diff
-       if ("webgpu" !== DD.backend) return !1;
-       const FD = YJ(DD, JD, "skyOrder", "early", "last");
-       return null !== FD ? FD : null !== DD.adapter && (0, xD.i)(DD.adapter.vendor, DD.adapter.architecture) === PD
+       wI.g.setItem(II.askedKey, !0), (0, mI.k)(), (0, uI.r)("daily_drop.remind", JI ? "yes" : "no"), JI && LI(II.requester)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L540-L544` → after: `L844-L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L844-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L844-L845) · [Before (L540-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L540-L544)

```diff
-     function ZJ(DD, JD) {
-       let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, eD.pageOperatingSystem)();
-       if ("webgpu" !== DD.backend) return !1;
-       const kD = YJ(DD, JD, "uploadCopies", "off", "on");
-       return null !== kD ? kD : !("compatibility_mode" !== DD.reason || null === FD || !CJ.has(FD)) || null !== DD.adapter && "powervr_rogue" === (0, xD.i)(DD.adapter.vendor, DD.adapter.architecture)
+     function DI() {
+       return (0, gI.d)().then((II => II.app + II.browser + II.msnPlay > 0), (II => (console.error("Couldn't tell where push notifications reach this account:", II), !0)))
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L546-L550` → after: `L847-L855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L847-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L847-L855) · [Before (L546-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L546-L550)

```diff
- 
-     function VJ(DD, JD, FD) {
-       if ("webgpu" !== DD.backend) return !1;
-       const kD = YJ(DD, JD, "sceneDepth", "off", "on");
-       return null !== kD ? kD : null !== DD.adapter && (0, LD.k)(DD.adapter, FD)
+     async function LI(II) {
+       const JI = (0, uI.t)({
+           remindersOn: !0
+         }),
+         iI = null === II ? Promise.resolve() : II(),
+         [pI, rI] = await Promise.allSettled([JI, iI]);
+       "rejected" === pI.status && console.error("Failed to turn on Lucky Skin Block reminders:", pI.reason), "rejected" === rI.status && console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", rI.reason), "rejected" !== pI.status && "rejected" !== rI … [truncated]
+         translationKey: "dailyDrop:remindFailed"
+       })
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L553-L554` → after: `L858-L863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L858-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L858-L863) · [Before (L553-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L553-L554)

```diff
-     function bJ(DD, JD) {
-       return "webgl" === DD.backend ? YJ(DD, JD, "instancedTerrain", "1", "0") : null
+     function XI() {
+       kI().then((II => {
+         wI.g.setItem(II, !0)
+       }), (II => {
+         console.error("Failed to keep the Lucky Skin Block reminders choice:", II)
+       }))
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L556-L558` → after: `L865-L883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L865-L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L865-L883) · [Before (L556-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L556-L558)

```diff
- 
-     function TJ(DD, JD) {
-       return "webgl" === DD.backend ? YJ(DD, JD, "lifeformFold", "1", "0") : null
+     async function HI(II) {
+       let JI = null;
+       try {
+         const iI = await kI();
+         null === II || II.remindersOn || null !== wI.g.getItem(iI) || (JI = iI)
+       } catch (pI) {
+         console.error("Failed to tell whether Lucky Skin Block reminders were ever chosen:", pI)
+       }
+       if (null === JI) return void await (0, rI.j)("dailyDrop");
+       const iI = JI;
+       await (0, rI.j)("dailyDrop", {
+         copy: {
+           title: "mobilePushNotifications:optInTitle",
+           subtitle: "mobilePushNotifications:offerSubtitleDailyDrop"
+         },
+         onAllow: () => {
+ ... (3 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L561-L570` → after: `L902-L903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L902-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L902-L903) · [Before (L561-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L561-L570)

```diff
-     function iJ(DD, JD) {
-       if ("webgl" === DD.backend) {
-         const FD = !0 === YJ(DD, JD, "glFenceTrim", "on", "off"),
-           kD = !0 === YJ(DD, JD, "constantArrays", "on", "off");
-         return (FD ? KD.e : 0) | (kD ? KD.d : 0)
-       }
-       if ("webgpu" === DD.backend) {
-         return (!0 === YJ(DD, JD, "gpuWorkDoneTrim", "on", "off") ? KD.f : 0) | ("vega_webgpu_pacing" === DD.vegaArm ? KD.g : 0)
-       }
-       return 0
+     function eI() {
+       return !(0, rI.isMobileApp)()
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L573-L579` → after: `L914-L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L914-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L914-L921) · [Before (L573-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L573-L579)

```diff
-     function mJ(DD, JD) {
-       let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, eD.pageOperatingSystem)();
-       if ("webgl" !== DD.backend) return 0;
-       const kD = YJ(DD, JD, "vaoPool", "1", "0");
-       if (!(null !== kD && void 0 !== kD ? kD : "ios" === FD)) return 0;
-       const sD = !0 === YJ(DD, JD, "vaoPoolSize", "256", "64");
-       return KD.m | (sD ? KD.j : 0)
+     function DI(II) {
+       var JI;
+       const iI = null === (JI = /\.([a-z0-9]+)$/i.exec(II.name)) || void 0 === JI ? void 0 : JI[1].toLowerCase(),
+         pI = "" === II.type && void 0 !== iI ? PI[iI] : void 0;
+       return void 0 === pI ? II : new File([II], II.name, {
+         type: pI,
+         lastModified: II.lastModified
+       })
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L583` → after: `L925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L925) · [Before (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L583)

```diff
-       return "webgpu" !== DD.backend || JD && (null === DD.adapter || !(0, BD.P)(DD.adapter))
+       return II.contentTypes.some((II => II === JI))
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L586-L590` → after: `L928-L1042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L928-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L928-L1042) · [Before (L586-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L586-L590)

```diff
-     function EJ(DD, JD, FD, kD) {
-       const sD = new URLSearchParams(JD).get(FD),
-         UD = null !== sD && void 0 !== sD ? sD : null === DD ? null : (0, pD.f)(FD);
-       return null !== UD && kD(UD) ? (fJ ||= null === sD && "webgpu" === (null === DD || void 0 === DD ? void 0 : DD.backend), UD) : null
-     }
+     function XI(II) {
+       let {
+         files: JI,
+         onChange: iI,
+         limits: rI,
+         disabled: eI
+       } = II;
+       const {
+         t: PI
+       } = (0, EI.D)(), XI = (0, pI.useRef)(null), [HI, qI] = (0, pI.useState)(null), hI = (0, uI.t)(rI);
+       return (0, xI.jsxs)("div", {
+         className: "PlayerFeedbackAttachments",
+         children: [(0, xI.jsxs)("div", {
+           className: "PlayerFeedbackAttachRow",
+           children: [(0, xI.jsxs)("div", {
+             className: "PlayerFeedbackHint",
+ ... (99 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L592-L594` → after: `L1044-L1047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR1044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L1044-L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L1044-L1047) · [Before (L592-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L592-L594)

```diff
-     function YJ(DD, JD, FD, kD, sD) {
-       const UD = EJ(DD, JD, FD, (DD => DD === kD || DD === sD));
-       return null === UD ? null : UD === kD
+     function MI() {
+       var II;
+       const JI = pI.userContextManager.peekCurrentUserContextOwner();
+       return null === JI ? null : null !== (II = JI.signedInAccountId()) && void 0 !== II ? II : rI
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L597-L598` → after: `L1050-L1075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR1050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L1050-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L1050-L1075) · [Before (L597-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L597-L598)

```diff
-     function MJ(DD) {
-       return null !== DD && "missing" in DD
+     function uI(II, JI) {
+       return II.kind === JI.kind && II.categories.bug === JI.categories.bug && II.categories.feedback === JI.categories.feedback && II.severities.bug === JI.severities.bug && II.severities.feedback === JI.severities.feedback && II.text === JI.text && II.game === JI.game
+     }
+ 
+     function xI() {
+       const II = MI();
+       return null !== II && null !== gI && II !== gI && LI(), {
+         opened: EI,
+         owner: null !== II && void 0 !== II ? II : gI,
+         confirmedSends: wI
+       }
+     }
+ 
+     function kI(II, JI) {
+       EI = function(II) {
+         let {
+ ... (10 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L602` → after: `L1079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR1079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L1079) · [Before (L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L602)

```diff
-       return 1 === DD.missing.length && DD.missing[0] === aD
+       wI++, uI(EI, II) && LI()
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L606-L620` → after: `L1083-L1143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR1083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L1083-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L1083-L1143) · [Before (L606-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L606-L620)

```diff
-       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !oJ(),
-         FD = arguments.length > 2 ? arguments[2] : void 0;
-       return JD ? function(DD) {
-         let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dD.e,
-           FD = arguments.length > 2 ? arguments[2] : void 0;
-         try {
-           const kD = "start_failed" === DD || "pipeline_failed" === DD,
-             sD = (0, MD.g)(DD, FD),
-             UD = JD.turnOffWebGpuAfterDeviceLoss(kD ? "visible" : (0, BD.p)((0, rD.j)()), kD, sD);
-           return fJ && (0, pD.q)("webgpuLoss"), JD.isWebGpuOffAfterLoss() && "webgpu" === hJ(GD.h.getItem(jD.f)) && GD.h.removeItem(jD.f), (0, uD.n)("webgpuloss") && (0, zD.d)((JD => {
-             var FD;
-             JD.noteWebGpuLoss("wasm", UD ? DD : `${DD}, which storage didn't keep`, null !== (FD = sD.message) && void 0 !== FD ? FD : null)
-           })), UD
-         } catch {
-           return !1
+       const JI = MI();
+       return uI(EI, II) && (null === JI || null === gI || JI === gI)
+     }
+ 
+     function LI() {
+       EI = mI, gI = null
+     }
+   },
+   39011: (II, JI, iI) => {
+     iI.d(JI, {
+       B: () => gI,
+       E: () => EI,
+       G: () => xI,
+       d: () => uI,
+       h: () => rI,
+       l: () => wI,
+ ... (45 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L622` → after: `L1145-L1165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR1145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L1145-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L1145-L1165) · [Before (L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L622)

```diff
-       }(DD, dD.e, FD) ? null : "storage won't keep WebGPU off" : "the URL asks for WebGPU"
+       },
+       wI = {
+         bug: "feedback:describeBug",
+         feedback: "feedback:describeFeedback"
+       },
+       MI = {
+         bug: "feedback:sent",
+         feedback: "feedback:sentFeedback"
+       },
+       uI = 1048576;
+ 
+     function xI(II) {
+       return II.contentTypes.some((II => II.startsWith("video/")))
+     }
+ 
+     function kI(II) {
+ ... (5 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L624` → after: `L1167-L1176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR1167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L1167-L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L1167-L1176) · [Before (L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L624)

```diff
-     const RJ = "framePacing";
+     const eI = {
+       textTooShort: "feedback:tooShort",
+       textTooLong: "feedback:invalid",
+       badCategory: "feedback:invalid",
+       badSeverity: "feedback:invalid",
+       tooManyAttachments: "feedback:tooManyFiles",
+       attachmentTooLarge: "feedback:fileTooBig",
+       attachmentTypeNotAllowed: "feedback:fileTypeClips",
+       invalid: "feedback:invalid"
+     };
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L627-L628` → after: `L1179-L1198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR1179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L1179-L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L1179-L1198) · [Before (L627-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L627-L628)

```diff
-       const FD = EJ("webgpu" === (null === JD || void 0 === JD ? void 0 : JD.backend) ? JD : null, DD, RJ, (DD => /^\d{1,9}$/.test(DD)));
-       return null !== FD ? Number(FD) : "webgpu" === (null === JD || void 0 === JD ? void 0 : JD.backend) && "vega_webgpu_pacing" === JD.vegaArm ? JJ : void 0
+       return "attachmentTypeNotAllowed" !== II || xI(JI) ? eI[II] : "feedback:fileTypeImages"
+     }
+   },
+   39016: (II, JI, iI) => {
+     iI.d(JI, {
+       c: () => gI
+     });
+     var pI = iI(453),
+       rI = iI(1429),
+       mI = iI(114),
+       EI = iI(2253);
+ 
+     function gI(II) {
+       "inGame" === II ? (rI.b.openPage(pI.r.LOBBY_LEADERBOARD), EI.k.showMessage({
+         translationKey: "feedback:reportPlayerInGame"
+       })) : mI.featureFlags.useSocialFeatures ? (rI.b.openPage(pI.r.SOCIAL), EI.k.showMessage({
+ ... (4 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L632-L637` → after: `L1209-L1215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR1209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L1209-L1215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L1209-L1215) · [Before (L632-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L632-L637)

```diff
-       let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
-       try {
-         return "webgpu" === hJ(new URLSearchParams(DD).get(jD.e))
-       } catch {
-         return !1
-       }
+       const [II, JI] = (0, pI.useState)(rI.q);
+       return (0, pI.useEffect)((() => {
+         const II = () => {
+           JI((0, rI.q)())
+         };
+         return II(), (0, rI.c)(II)
+       }), []), II
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L641` → after: `L1240-L1295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR1240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L1240-L1295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L1240-L1295) · [Before (L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L641)

```diff
-       return !!vJ(DD) || DD instanceof Error && !(DD instanceof WebAssembly.RuntimeError) && DD.message.startsWith(`${ZD.n.RenderSurfaceUnusable}:`)
+       let {
+         close: JI
+       } = II;
+       const {
+         t: iI
+       } = (0, gI.D)(), [mI, EI] = (0, pI.useState)(!1), wI = (PI = window.location.origin, LI = iI("giftCard:heading"), {
+         link: `${PI}${rI.e}`,
+         text: LI
+       });
+       var PI, LI;
+       return (0, HI.jsxs)("div", {
+         className: "GiftCardExitPrompt",
+         children: [(0, HI.jsx)(eI.b, {
+           children: iI("giftCardExitPrompt:title")
+         }), (0, HI.jsx)("div", {
+           className: "GiftCardExitPromptText",
+ ... (40 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L646-L649` → after: `L1337-L1348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR1337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L1337-L1348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L1337-L1348) · [Before (L646-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L646-L649)

```diff
-         name: JD,
-         message: FD
-       } = null !== DD && void 0 !== DD ? DD : {};
-       return "InvalidStateError" === JD && "string" === typeof FD && FD.startsWith("GPUDevice.")
+         t: II
+       } = (0, pI.D)();
+       return (0, mI.f)() ? (0, gI.jsxs)("div", {
+         className: "SettingBox",
+         children: [(0, gI.jsx)("div", {
+           className: "AccountSettingsLabel",
+           children: II("giftCardRedeem:settingsLabel")
+         }), (0, gI.jsx)(rI.c, {
+           onClick: EI.e,
+           children: II("giftCardRedeem:link")
+         })]
+       }) : null
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L653-L654` → after: `L1369-L1396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR1369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L1369-L1396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L1369-L1396) · [Before (L653-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L653-L654)

```diff
-       const JD = DD;
-       return "function" === typeof JD.O4 && "function" === typeof JD.F_ ? JD : null
+       return wI.get(II)
+     }
+     const uI = rI
+   },
+   38756: (II, JI, iI) => {
+     iI.d(JI, {
+       e: () => gI
+     });
+     var pI = iI(1857),
+       rI = iI(3274),
+       mI = iI(38759),
+       EI = iI(1453);
+ 
+     function gI() {
+       pI.NotificationProvider.showCustomPopup({
+         body: II => (0, EI.jsx)(mI.e, {
+ ... (12 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L658` → after: `L1413-L1460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR1413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L1413-L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L1413-L1460) · [Before (L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L658)

```diff
-       return "function" === typeof DD.De ? DD : null
+       let {
+         view: JI,
+         highlight: iI,
+         scrollSignal: xI,
+         onScrolledIntoView: kI
+       } = II;
+       const {
+         t: eI
+       } = (0, rI.D)(), {
+         purchaseUnderWay: PI,
+         notice: DI,
+         needsLogin: LI,
+         buyPack: XI
+       } = (0, MI.g)("banner");
+       (0, gI.N)(JI.arm, "banner");
+       const HI = (0, pI.useRef)(null);
+ ... (32 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L660-L681` → after: `L1462-L1497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR1462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L1462-L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L1462-L1497) · [Before (L660-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L660-L681)

```diff
-     const OJ = "openRenderer";
-     const QJ = 5e3,
-       XJ = 15e3;
-     async function wJ(DD, JD, FD, kD, sD, UD) {
-       const xD = () => (0, bD.i)(function(DD, JD, FD, kD, sD, UD) {
-           const xD = (0, TD.g)(DD, JD, (() => DD.De(FD, kD, sD, UD.indirectHangs, UD.storagePullBreaks, UD.splitPassBreaks, UD.earlySky, UD.instancedTerrain, UD.cellLight, UD.framesAhead, UD.webGpuRestores, UD.bufferCopiesCrash, UD.khrWarmLinks, UD.heldFrames, UD.lifeformFold, UD … [truncated]
-             {
-               firstVertex: dD
-             } = UD;
-           return void 0 === dD ? xD : xD.then((DD => ((0, mD.b)(FD, dD), DD)))
-         }(DD, JD, FD, kD, sD, UD), XJ, `${ZD.n.RenderSurfaceUnusable}: the renderer didn't open in ${XJ/1e3} s`, AJ),
-         dD = new iD.g(FD);
-       try {
-         return await xD()
-       } catch (uD) {
-         if (!(0, iD.i)(uD)) throw uD;
- ... (6 more removed lines; see GitHub link above)
+   },
+   39291: (II, JI, iI) => {
+     iI.d(JI, {
+       e: () => DI,
+       f: () => XI
+     });
+     iI(39300);
+     var pI = iI(66),
+       rI = iI(1427),
+       mI = iI.n(rI),
+       EI = iI(1566),
+       gI = iI(1639),
+       wI = iI(2008),
+       MI = iI(4742),
+       uI = iI(1908),
+       xI = iI(4334),
+ ... (20 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L683-L690` → after: `L1499-L1572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR1499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L1499-L1572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L1499-L1572) · [Before (L683-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L683-L690)

```diff
-     async function WJ(DD, JD, FD, kD, sD, UD) {
-       if ("function" !== typeof DD.PDD) throw new Error("this core has no set_renderer");
-       const xD = await wJ(JD, OJ, FD, sD, kD, UD);
-       try {
-         DD.PDD(xD)
-       } catch (dD) {
-         throw AJ(xD), dD
-       }
+ 
+     function LI(II) {
+       let {
+         offered: JI,
+         needsLogin: iI,
+         busy: pI,
+         highlight: rI,
+         lit: MI,
+         onBuy: uI
+       } = II;
+       const {
+         t: DI
+       } = (0, EI.D)(), {
+         pack: LI
+       } = JI, XI = (0, kI.e)(JI.package), HI = DI("newPlayerDeal:split", {
+         usual: LI.usualGems.toLocaleString(),
+ ... (58 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L694-L696` → after: `L1576-L1614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR1576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L1576-L1614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L1576-L1614) · [Before (L694-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L694-L696)

```diff
-       try {
-         DD.free()
-       } catch {}
+       let {
+         view: JI,
+         needsLogin: iI,
+         busy: rI,
+         highlight: wI,
+         lit: MI = !1,
+         limitBelow: uI = !0,
+         onBuy: xI
+       } = II;
+       const {
+         t: kI
+       } = (0, EI.D)();
+       return (0, PI.jsxs)("div", {
+         className: mI()("NewPlayerDealPacks", JI.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
+         children: [JI.packs.map(((II, JI) => (0, PI.jsxs)(pI.Fragment, {
+           children: [JI > 0 && (0, PI.jsx)("div", {
+ ... (23 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L699` → after: `L1617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR1617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L1617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L1617) · [Before (L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L699)

```diff
-   41407: (DD, JD, FD) => {
+   39315: (II, JI, iI) => {
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L701` → after: `L1619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR1619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L1619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L1619) · [Before (L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L701)

```diff
-       c: () => kD
+       e: () => kI
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L703-L713` → after: `L1621-L1676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR1621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L1621-L1676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L1621-L1676) · [Before (L703-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L703-L713)

```diff
-     const kD = {
-       extensions: ["ANGLE_instanced_arrays", "OES_vertex_array_object", "OES_element_index_uint", "OES_standard_derivatives"],
-       limits: {
-         MAX_VERTEX_ATTRIBS: 16,
-         MAX_TEXTURE_SIZE: 2048,
-         MAX_TEXTURE_IMAGE_UNITS: 8,
-         MAX_VARYING_VECTORS: 8,
-         MAX_VERTEX_UNIFORM_VECTORS: 128,
-         MAX_FRAGMENT_UNIFORM_VECTORS: 34
-       },
-       vertexHighFloatBits: 23
+     iI(39300);
+     var pI = iI(1566),
+       rI = iI(1857),
+       mI = iI(4752),
+       EI = iI(2008),
+       gI = iI(4334),
+       wI = iI(4727),
+       MI = iI(1453);
+ 
+     function uI(II) {
+       let {
+         wallet: JI,
+         close: iI
+       } = II;
+       const {
+         t: rI
+ ... (40 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L716` → after: `L1679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR1679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L1679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L1679) · [Before (L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L716)

```diff
-   41415: (DD, JD, FD) => {
+   39306: (II, JI, iI) => {
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L719-L721` → after: `L1682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR1682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L1682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L1682) · [Before (L719-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L719-L721)

```diff
-       g: () => xD,
-       i: () => sD,
-       l: () => UD
+       g: () => nI
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L723` → after: `L1684-L1710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR1684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L1684-L1710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L1684-L1710) · [Before (L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L723)

```diff
-     const kD = 1e4;
+     iI(39300);
+     var pI = iI(4824),
+       rI = iI(2048),
+       mI = iI(4811),
+       EI = iI(4861),
+       gI = iI(4897),
+       wI = iI(4841),
+       MI = iI(1566),
+       uI = iI(1857),
+       xI = iI(1481),
+       kI = iI(2008),
+       eI = iI(1908),
+       PI = iI(4334),
+       DI = iI(4752),
+       LI = iI(4878),
+       XI = iI(4724),
+ ... (11 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L726` → after: `L1713-L1720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR1713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L1713-L1720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L1713-L1720) · [Before (L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L726)

```diff
-       return DD instanceof Error && /GPU device creation failed: the WebGL[12]? context is lost/.test(DD.message)
+       uI.NotificationProvider.showCustomPopup({
+         body: JI => (0, hI.jsx)(cI, {
+           gems: II,
+           close: JI
+         }),
+         middleScreenPopupClassName: "NewPlayerDealAddedPopup",
+         disableExitButton: !0
+       })
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L730` → after: `L1724-L1747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR1724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L1724-L1747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L1724-L1747) · [Before (L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L730)

```diff
-       return DD instanceof Error && /^\d+: (GPU device creation failed: the WebGL[12]? context is lost|no GPU adapter: the browser has no WebGL[12]? \(a new canvas has one\))/.test(DD.message)
+       let {
+         gems: JI,
+         close: iI
+       } = II;
+       const {
+         t: pI
+       } = (0, MI.D)();
+       return (0, hI.jsxs)("div", {
+         className: "NewPlayerDealAdded",
+         children: [(0, hI.jsxs)("div", {
+           className: "NewPlayerDealAddedHead",
+           children: [(0, hI.jsx)(eI.d, {
+             name: "circle-check"
+           }), (0, hI.jsx)(PI.b, {
+             amount: JI
+           }), (0, hI.jsx)("span", {
+ ... (8 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L732-L765` → after: `L1749-L1806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR1749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L1749-L1806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L1749-L1806) · [Before (L732-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L732-L765)

```diff
-     class xD {
-       constructor(DD) {
-         var JD, FD;
-         this.lossSeen = !1, this.restoredSeen = !1, this.wake = null, this.target = void 0, this.onLost = DD => {
-           var JD;
-           DD.preventDefault(), this.lossSeen = !0, this.restoredSeen = !1, null === (JD = this.wake) || void 0 === JD || JD.call(this)
-         }, this.onRestored = () => {
-           var DD;
-           this.restoredSeen = !0, null === (DD = this.wake) || void 0 === DD || DD.call(this)
-         };
-         const kD = DD;
-         this.target = "function" === typeof(null === kD || void 0 === kD ? void 0 : kD.addEventListener) && "function" === typeof kD.removeEventListener ? kD : null, null === (JD = this.target) || void 0 === JD || JD.addEventListener("webglcontextlost", this.onLost), null === (FD … [truncated]
-       }
-       waitForRestore() {
-         if (null === this.target) return Promise.resolve("no_loss_event");
-         const DD = Date.now();
- ... (18 more removed lines; see GitHub link above)
+ 
+     function nI(II) {
+       let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
+       const {
+         userContext: iI
+       } = (0, xI.b)(), rI = (II, iI) => {
+         JI(), (0, mI.d)(II, iI, {
+           newPlayerDeal: !0
+         })
+       }, {
+         purchaseUnderWay: gI,
+         notice: MI,
+         buy: uI
+       } = (0, EI.o)(rI), kI = (0, wI.usePageBillingEligible)(iI), eI = (0, HI.h)(), PI = null === eI ? !kI : eI.guest && !iI.isLoggedIn();
+       return {
+         purchaseUnderWay: gI,
+ ... (42 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L769` → after: `L1810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR1810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L1810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L1810) · [Before (L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L769)

```diff
-   41432: (DD, JD, FD) => {
+   39416: (II, JI, iI) => {
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L773-L790` → after: `L1814-L1828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR1814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L1814-L1828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L1814-L1828) · [Before (L773-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L773-L790)

```diff
-       f: () => pD,
-       g: () => eD,
-       j: () => tD,
-       m: () => jD,
-       q: () => hD,
-       r: () => yD
-     });
-     var kD = FD(916),
-       sD = FD(105);
-     const UD = 1,
-       xD = 2,
-       dD = 3,
-       uD = 4,
-       pD = 8,
-       zD = 16,
-       jD = 32,
- ... (2 more removed lines; see GitHub link above)
+       f: () => yI
+     });
+     var pI = iI(66),
+       rI = iI(453),
+       mI = iI(4376),
+       EI = iI(1639),
+       gI = iI(2008),
+       wI = iI(1908),
+       MI = iI(1566),
+       uI = iI(12),
+       xI = iI(1441),
+       kI = iI(39422),
+       eI = iI(39431),
+       PI = iI(39464);
+     const DI = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L793` → after: `L1831-L1898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR1831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L1831-L1898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L1831-L1898) · [Before (L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L793)

```diff
-       return 0 === JD ? DD : (null !== DD && void 0 !== DD ? DD : 0) | JD
+       const iI = 0 === II.kills ? null : JI(1 === II.kills && II.finalKill ? "postMatch:potgFinalKill" : DI[Math.min(II.kills, DI.length - 1)]);
+       if (0 === II.beds) return null !== iI && void 0 !== iI ? iI : "";
+       if (null === iI) return 1 === II.beds ? JI("postMatch:potgBedBreak") : JI("postMatch:potgBedBreaks", {
+         count: String(II.beds)
+       });
+       const pI = 1 === II.beds ? JI("postMatch:potgBedBreakJoined") : JI("postMatch:potgBedBreaks", {
+         count: String(II.beds)
+       });
+       return JI("postMatch:potgKillsAndBeds", {
+         kills: iI,
+         beds: pI
+       })
+     }
+     var XI = iI(39471),
+       HI = iI(1453);
+     let qI = null;
+ ... (52 more added lines; see GitHub link above)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L797-L803` → after: `L1902-L1942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR1902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L1902-L1942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L1902-L1942) · [Before (L797-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L797-L803)

```diff
-       var JD;
-       const FD = (0, sD.pageOperatingSystem)();
-       return null !== (JD = function(DD, JD, FD, kD) {
-         if ("android" === JD && !FD) return "flush" === kD ? "webgl" === DD ? UD : void 0 : "pause_compiles" !== kD || "webgl" !== DD && "webgpu" !== DD ? void 0 : xD
-       }(DD, FD, (0, sD.isMobileApp)(), kD.e.android_held_frames_v1)) && void 0 !== JD ? JD : function(DD, JD, FD) {
-         return "windows" !== JD || "webgl" !== DD && "webgpu" !== DD || "capped" !== FD ? void 0 : dD
-       }(DD, FD, kD.e.cpu_warm_links_v1)
+       let {
+         offer: JI,
+         close: iI
+       } = II;
+       const {
+         t: pI
+       } = (0, MI.D)();
+       return (0, HI.jsxs)(EI.d, {
+         level: 2,
+         surface: "hud",
+         className: "MatchReplayCard",
+         children: [null !== JI.play && (0, HI.jsxs)("div", {
+           className: "MatchReplayCardText",
+           children: [(0, HI.jsx)("div", {
+             className: "MatchReplayCardTitle SmallTextBold",
+             children: pI("postMatch:playOfTheGame", {
+ ... (25 more added lines; see GitHub link above)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L806` → after: `L1945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR1945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L1945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L1945) · [Before (L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L806)

```diff
-   41394: (DD, JD, FD) => {
+   39388: (II, JI, iI) => {
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L808-L857` → after: `L1947-L1966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR1947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L1947-L1966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L1947-L1966) · [Before (L808-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L808-L857)

```diff
-       e: () => sJ,
-       h: () => wD,
-       j: () => zJ,
-       l: () => OD,
-       m: () => tJ,
-       n: () => uJ,
-       q: () => lD,
-       r: () => XD,
-       s: () => vD,
-       t: () => DJ,
-       x: () => FJ,
-       A: () => BJ,
-       E: () => GJ,
-       G: () => dJ,
-       H: () => WD,
-       L: () => UJ,
- ... (34 more removed lines; see GitHub link above)
+       d: () => YI
+     });
+     iI(39393);
+     var pI = iI(1566),
+       rI = iI(7202),
+       mI = iI(2021),
+       EI = iI(1481),
+       gI = iI(1427),
+       wI = iI.n(gI),
+       MI = iI(1639),
+       uI = iI(1908),
+       xI = iI(1868),
+       kI = iI(2123),
+       eI = iI(5093);
+ 
+     function PI(II, JI) {
+ ... (4 more added lines; see GitHub link above)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L861-L866` → after: `L1970-L1974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR1970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L1970-L1974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L1970-L1974) · [Before (L861-L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L861-L866)

```diff
-       return function(DD, JD, FD) {
-         if ("android" === JD) return !1;
-         if ("webgl" !== DD || "windows" !== JD) return;
-         const kD = FD();
-         return (null === kD || !nD.has(kD)) && void 0
-       }(DD.backend, (0, xD.pageOperatingSystem)(), (() => (0, BD.e)(DD)))
+       var JI;
+       return {
+         name: null !== (JI = kI.d[II].displayName) && void 0 !== JI ? JI : II,
+         previewUrl: (0, eI.e)(II)
+       }
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L868-L874` → after: `L1976-L1984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR1976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L1976-L1984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L1976-L1984) · [Before (L868-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L868-L874)

```diff
-     var cD = FD(41476),
-       CD = (FD(41510), FD(41630)),
-       ZD = FD(898),
-       VD = FD(905),
-       bD = FD(791),
-       TD = FD(848);
-     const iD = new Set(["windows", "macos", "chrome_os"]);
+     var LI = iI(66),
+       XI = iI(5218),
+       HI = iI(1674),
+       qI = iI(4334),
+       hI = iI(5081),
+       ZI = iI(2771),
+       KI = iI(3274),
+       yI = iI(2008),
+       cI = iI(1453);
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L876-L894` → after: `L1986-L11353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR1986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L1986-L11353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L1986-L11353) · [Before (L876-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L876-L894)

```diff
-     function mD() {
-       const DD = (0, xD.getOperatingSystem)();
-       if ((0, xD.isWebKit)()) return {
-         vendor: "apple",
-         family: "apple",
-         gpuClass: "ios" === DD ? "ios" : "other",
-         os: DD
-       };
-       if (!(0, xD.isBlink)() || !iD.has(DD)) return null;
-       const JD = (0, dD.x)();
-       if (!JD || "none" !== (0, TD.c)(JD)) return null;
-       const FD = (0, VD.m)(JD.vendor, JD.renderer),
-         kD = (0, ZD.g)("");
-       return "unknown" === FD || "other" === FD || null === kD ? null : {
-         vendor: (0, xD.normaliseGpuVendor)(JD.vendor),
-         family: FD,
- ... (3 more removed lines; see GitHub link above)
+     function nI(II) {
+       let {
+         className: JI,
+         onBeforeOpen: iI
+       } = II;
+       const {
+         t: rI
+       } = (0, pI.D)();
+       return (0, ZI.usePurchasesAllowed)() ? (0, cI.jsxs)(yI.p, {
+         className: JI,
+         onClick: () => {
+           null === iI || void 0 === iI || iI(), (0, KI.j)({
+             mode: "gift",
+             source: "seasonPass"
+           })
+         },
+ ... (9352 more added lines; see GitHub link above)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L896-L902` → after: `L11355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR11355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L11355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L11355) · [Before (L896-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L896-L902)

```diff
- 
-     function KD() {
-       let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
-           ...(0, eD.j)(),
-           override: () => (0, eD.U)(!1)
-         },
-         JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mD;
+     async function PJ(II) {
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L904-L909` → after: `L11357-L11376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR11357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L11357-L11376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L11357-L11376) · [Before (L904-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L904-L909)

```diff
-         const FD = JD();
-         if (null === FD) return !1;
-         const kD = (0, eD.Mb)(DD);
-         if (!("gpu" in kD) || kD.heldBack && (!DD.windows() || !(0, eD.r)(FD.family))) return !1;
-         if ("windows" === FD.os && "qualcomm" === FD.vendor && void 0 === (0, eD.k)(DD, kD)) return !1;
-         const sD = "windows" === FD.os && "intel_gen9" === FD.family,
+         if (!1 === zI || BI) return {
+           ok: !1,
+           reason: "disabled"
+         };
+         const iI = {
+             ...II,
+             text: II.text.trim(),
+             files: [...II.files]
+           },
+           pI = uJ(iI, MJ());
+         if (null !== pI) return {
+           ok: !1,
+           reason: "refused",
+           refusal: pI
+         };
+         const rI = iI.files.map((II => ({
+ ... (4 more added lines; see GitHub link above)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L911-L913` → after: `L11378-L11382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR11378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L11378-L11382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L11378-L11382) · [Before (L911-L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L911-L913)

```diff
-             intelGen9: sD,
-             webGlArm: sD ? null : (0, eD.q)(FD.gpuClass, FD.family, bD.siteUsed),
-             webGlDefaultFamily: (0, eD.Eb)(FD.os, FD.family)
+             kind: iI.kind,
+             category: iI.category,
+             text: iI.text,
+             attachments: rI,
+             context: mI
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L915` → after: `L11384-L11407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR11384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L11384-L11407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L11384-L11407) · [Before (L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L915)

```diff
-         return null === (0, eD.l)(kD.source, UD, DD)
+         let gI;
+         void 0 !== iI.severity && (EI.severity = iI.severity);
+         try {
+           gI = await async function(II) {
+             const JI = NI(II);
+             try {
+               return await eJ(JI)
+             } catch (iI) {
+               const pI = NI(II, 0);
+               if (!(iI instanceof qI.b) || 413 !== iI.httpCode || JSON.stringify(pI) === JSON.stringify(JI)) throw iI;
+               return await eJ(pI)
+             }
+           }(EI)
+         } catch (JI) {
+           return kJ(JI)
+         }
+ ... (8 more added lines; see GitHub link above)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L917` → after: `L11409-L11412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR11409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L11409-L11412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L11409-L11412) · [Before (L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L917)

```diff
-         return console.warn("[bloxd-wasm-client] the WebGPU guess failed: guessing WebGL2", FD), !1
+         return console.warn("A player report couldn't be sent", iI instanceof Error ? iI.name : ""), {
+           ok: !1,
+           reason: "failed"
+         }
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L920-L922` → after: `L11415-L11421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR11415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L11415-L11421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L11415-L11421) · [Before (L920-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L920-L922)

```diff
-     var ED = FD(41496),
-       YD = FD(2188),
-       MD = FD(1021);
+   },
+   38609: (II, JI, iI) => {
+     iI.d(JI, {
+       e: () => MI,
+       f: () => uI
+     });
+     var pI = iI(1991);
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L925-L938` → after: `L11424-L11425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR11424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L11424-L11425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L11424-L11425) · [Before (L925-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L925-L938)

```diff
-       let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
-       switch (DD) {
-         case "override":
-           return `override:${null!==JD&&void 0!==JD?JD:"unknown"}`;
-         case "setting":
-           return `setting:${(0,MD.g)(!1,FD)}`;
-         case "claim":
-           return "claim:diag";
-         case "pack":
-         case "default":
-           return DD;
-         default:
-           return DD
-       }
+       const iI = 10 ** JI;
+       return Math.round(II * iI) / iI
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L946-L947` → after: `L11428-L11429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR11428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L11428-L11429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L11428-L11429) · [Before (L946-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L946-L947)

```diff
-     function vD(DD) {
-       gD = DD
+     function mI(II, JI) {
+       return `${rI(II,1)}x${rI(JI,1)}`
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L951-L952` → after: `L11432-L11433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR11432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L11432-L11433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L11432-L11433) · [Before (L951-L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L951-L952)

```diff
-     function lD() {
-       PD = !0
+     function EI(II, JI, iI, pI) {
+       return `${mI(II,JI)}+${rI(iI,1)}+${rI(pI,1)}`
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L956` → after: `L11437-L11449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR11437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L11437-L11449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L11437-L11449) · [Before (L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L956)

```diff
-       return PD
+       var II, JI;
+       const iI = [`inner ${mI(window.innerWidth,window.innerHeight)}`, `screen ${mI(window.screen.width,window.screen.height)}`],
+         gI = window.visualViewport;
+       gI && iI.push(`visual ${EI(gI.width,gI.height,gI.offsetLeft,gI.offsetTop)}@${rI(gI.scale,2)}`), iI.push(`dpr ${rI(window.devicePixelRatio,2)}`, "fullscreen " + ((0, pI.m)() ? "yes" : "no"));
+       const wI = null === (II = window.screen.orientation) || void 0 === II ? void 0 : II.type;
+       wI && iI.push(`orientation ${wI}`);
+       const MI = null !== (JI = document.getElementById("wasm-game-canvas")) && void 0 !== JI ? JI : document.getElementById("noa-canvas");
+       if (MI) {
+         const II = MI.getBoundingClientRect(),
+           JI = "hidden" === getComputedStyle(MI).visibility ? " hidden" : "";
+         iI.push(`canvas ${EI(II.width,II.height,II.left,II.top)}${JI}`)
+       } else iI.push("canvas none");
+       return iI.join(" ")
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L958` → after: `L11451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR11451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L11451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L11451) · [Before (L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L958)

```diff
-     let QD = !1;
+     let wI = null;
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L961` → after: `L11454-L11458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR11454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L11454-L11458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L11454-L11458) · [Before (L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L961)

```diff
-       QD = !0
+       try {
+         wI = gI()
+       } catch (II) {
+         wI = null, console.warn("The player report's viewport wasn't read", II)
+       }
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L965` → after: `L11462-L11463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR11462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L11462-L11463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L11462-L11463) · [Before (L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L965)

```diff
-       return QD
+       var II;
+       return null !== (II = wI) && void 0 !== II ? II : gI()
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L968-L969` → after: `L11487-L11491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR11487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L11487-L11491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L11487-L11491) · [Before (L968-L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L968-L969)

```diff
-     function WD() {
-       return gD
+     function EI(II) {
+       if ("" !== II) return {
+         "--team": (0, pI.V)(II),
+         "--teamText": (0, pI.Z)(II)
+       }
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L974` → after: `L11495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR11495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L11495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L11495) · [Before (L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L974)

```diff
-       AD = DD, (0, pD.e)(DD), jD.d.noteOpened()
+       return `${(0,pI.T)(II)} Bed`
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L978-L979` → after: `L11498-L11500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR11498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L11498-L11500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L11498-L11500) · [Before (L978-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L978-L979)

```diff
-     function FJ() {
-       zD.l.setItem(JJ, !0)
+     function wI(II) {
+       const JI = /^_?(\w+) Bed$/.exec(II);
+       return JI ? (0, pI.K)(JI[1]) : null
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L982-L983` → after: `L11503-L11504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR11503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L11503-L11504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L11503-L11504) · [Before (L982-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L982-L983)

```diff
-     function kJ() {
-       return !0 === zD.l.getItem(JJ)
+     function MI(II, JI) {
+       return II(`${rI}team_${JI}`)
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L986-L987` → after: `L11507-L11514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR11507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L11507-L11514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L11507-L11514) · [Before (L986-L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L986-L987)

```diff
-     function sJ() {
-       AD = null
+     function uI(II, JI) {
+       return [...II.filter((II => {
+         let [iI] = II;
+         return iI === JI
+       })), ...II.filter((II => {
+         let [iI] = II;
+         return iI !== JI
+       }))]
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L990-L991` → after: `L11517-L11518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR11517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L11517-L11518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L11517-L11518) · [Before (L990-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L990-L991)

```diff
-     function UJ() {
-       return AD
+     function xI(II, JI) {
+       return II(`${rI}phase_${JI}`)
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L994-L1008` → after: `L11521-L11537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR11521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L11521-L11537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L11521-L11537) · [Before (L994-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L994-L1008)

```diff
-     function xJ() {
-       if (null === HD) {
-         zD.h.removeItem("wasmLastPick"), zD.h.removeItem("wasmGuessVerdict");
-         try {
-           localStorage.removeItem("wasmClientMisdrawnGpu"), localStorage.removeItem("wasmClientGameGpu")
-         } catch {}(0, pD.l)(), HD = (0, tD.l)().then((() => (0, eD.M)(cD.d))).then((DD => (jD.d.notePick(DD, (0, xD.pageOperatingSystem)()), function(DD) {
-           if (null !== DD && !("missing" in DD) && "not_requested" === DD.reason) try {
-             (0, YD.h)({
-               id: "device.webgpu_not_requested",
-               value: ND(DD.source, (0, eD.R)())
-             })
-           } catch (JD) {
-             console.error("Failed to report device.webgpu_not_requested", JD)
-           }
-         }(DD), null === DD || (0, eD.z)(DD) || (oD = CD.c[DD.backend], sD.e.followGameGpu("webgpu" === DD.backend ? DD.adapter : null), "webgpu" === DD.backend && (0, ED.d)()), DD)))
+     function kI(II) {
+       switch (II) {
+         case "moonstone2":
+         case "moonstone3":
+           return "Moonstone";
+         case "diamond2":
+         case "diamond3":
+           return "Diamond";
+         case "centreGensRare":
+           return "Rare Lucky Block";
+         case "outerGensSuper":
+           return "Super Lucky Block";
+         case "bedsGone":
+           return "Red Bed";
+         case "unfortifyBeds":
+         case "slowerRespawns":
+ ... (1 more added lines; see GitHub link above)
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1013-L1014` → after: `L11541-L11549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR11541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L11541-L11549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L11541-L11549) · [Before (L1013-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L1013-L1014)

```diff
-     function dJ() {
-       return oD
+     function eI(II) {
+       return "slowerRespawns" === II ? "hourglass" : "shield-halved"
+     }
+     const PI = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);
+ 
+     function DI(II, JI, iI) {
+       return PI.has(JI) ? II(`${rI}upgrade_${JI}`, {
+         level: (0, pI.M)(iI)
+       }) : II("alarm" === JI && iI >= 2 ? `${rI}upgrade_recallAlarm` : `${rI}upgrade_${JI}`)
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1018-L1021` → after: `L11553-L11560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR11553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L11553-L11560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L11553-L11560) · [Before (L1018-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L1018-L1021)

```diff
-       return DD ? DD.load() : Promise.resolve().then((function() {
-         var DD = new Error("Cannot find module '@bloxd/wasm/client'");
-         throw DD.code = "MODULE_NOT_FOUND", DD
-       })).then((DD => DD.bloxdWasmClient))
+       return II.chest ? null : mI.map((JI => {
+         let iI = 0;
+         for (const rI of II.player) {
+           var pI;
+           if ((null === rI || void 0 === rI ? void 0 : rI.name) === JI) iI += null !== (pI = rI.amount) && void 0 !== pI ? pI : 1
+         }
+         return iI
+       })).join(",")
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1025` → after: `L11564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR11564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L11564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L11564) · [Before (L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L1025)

```diff
-       zD.h.setItem(RD, DD)
+       return II.split(",").map(Number)
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1028-L1029` → after: `L11567-L11575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR11567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L11567-L11575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L11567-L11575) · [Before (L1028-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L1028-L1029)

```diff
-     function zJ() {
-       return null !== zD.h.getItem(RD)
+     function HI(II, JI) {
+       const iI = null === JI ? void 0 : XI(JI);
+       return Object.fromEntries(mI.map(((JI, pI) => {
+         var rI;
+         const mI = II[JI],
+           EI = null !== (rI = null === mI || void 0 === mI ? void 0 : mI.amount) && void 0 !== rI ? rI : 0,
+           gI = null === mI || void 0 === mI ? void 0 : mI.inventoryAmount;
+         return [JI, iI && void 0 !== gI ? Math.max(0, EI + iI[pI] - gI) : EI]
+       })))
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1033-L1044` → after: `L11579-L11583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR11579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L11579-L11583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L11579-L11583) · [Before (L1033-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L1033-L1044)

```diff
-       const FD = zD.h.getItem(RD);
-       return null === FD ? function(DD) {
-         if (!1 === (0, dD.w)()) return "webgl1";
-         if (void 0 !== (0, kD.b)(DD, "webgpu") && KD()) return "webgpu";
-         return function() {
-           try {
-             return (0, eD.Fb)((0, xD.getOperatingSystem)(), dD.q)
-           } catch (DD) {
-             return console.warn("[bloxd-wasm-client] the WebGL1 guess failed: guessing WebGL2", DD), !1
-           }
-         }() ? "webgl1" : "webgl"
-       }(DD) : "none" === FD ? null : "string" === typeof FD && void 0 !== (0, kD.b)(DD, FD) ? FD : (JD && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(FD)}, is none of this client's: guessing WebGL2's`), "webgl")
+       const iI = XI(JI);
+       return mI.every(((JI, pI) => {
+         var rI;
+         return (null === (rI = II[JI]) || void 0 === rI ? void 0 : rI.inventoryAmount) === iI[pI]
+       }))
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1046-L1049` → after: `L11585-L11588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR11585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L11585-L11588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L11585-L11588) · [Before (L1046-L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L1046-L1049)

```diff
-     async function tJ() {
-       if (null === cD.d) return uJ(null);
-       const DD = jJ(cD.d, !0);
-       return null === DD ? null : cD.d[DD]()
+   },
+   38871: (II, JI, iI) => {
+     function pI(II, JI) {
+       return II && !JI
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1052-L1055` → after: `L11613-L11614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR11613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L11613-L11614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L11613-L11614) · [Before (L1052-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L1052-L1055)

```diff
-     function eJ() {
-       if (null !== HD || null === cD.d) return;
-       const DD = jJ(cD.d, !1);
-       ("webgl" === DD || "webgpu" === DD && (0, dD.t)()) && (0, aD.c)()
+     function MI(II) {
+       return wI[II]
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1061-L1087` → after: `L11617-L11618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR11617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L11617-L11618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L11617-L11618) · [Before (L1061-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L1061-L1087)

```diff
-     function GJ() {
-       return yJ ??= xJ().then((async DD => {
-         const JD = null !== DD && !(0, eD.z)(DD),
-           FD = JD ? qD(DD) : void 0,
-           kD = {
-             indirectHangs: JD && await (0, eD.$)(DD, window.location.search),
-             storagePullBreaks: JD && (0, eD.ob)(DD, window.location.search),
-             splitPassBreaks: JD && (0, eD.lb)(DD, window.location.search),
-             earlySky: JD && (0, eD.Z)(DD, window.location.search),
-             instancedTerrain: JD ? (0, eD.bb)(DD, window.location.search) : null,
-             cellLight: JD && await (0, UD.j)("cellLight"),
-             framesAhead: (0, eD.p)(window.location.search, JD ? DD : null),
-             webGpuRestores: !JD || (0, eD.tb)(DD, (0, hD.d)()),
-             bufferCopiesCrash: JD && (0, eD.W)(DD, window.location.search),
-             firstVertex: JD ? (0, yD.f)(DD.backend, window.location.search) : void 0,
-             khrWarmLinks: FD,
- ... (11 more removed lines; see GitHub link above)
+     function uI(II) {
+       return (0, gI.c)(II) ? "outdated" : II instanceof pI.b ? 429 === II.httpCode ? "busy" : "server" : "offline"
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1090-L1091` → after: `L11621-L11627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR11621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L11621-L11627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L11621-L11627) · [Before (L1090-L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L1090-L1091)

```diff
-     function BJ() {
-       return hJ
+     function xI(II, JI, iI) {
+       return (0, EI.postJsonWithMetricsCookiesAndJsonResponse)(`${mI.clientSideServerUrls.indexUrl}${JI}`, iI, {
+         retries: 3
+       }, II.getMetricsCookies()).catch((II => (console.error("Bad response from the server when trying to change name:", JI, II), {
+         outcome: "failed",
+         failure: uI(II)
+       })))
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1094-L1099` → after: `L11630-L11631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR11630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L11630-L11631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L11630-L11631) · [Before (L1094-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L1094-L1099)

```diff
-     function LJ() {
-       return rJ
-     }
-     async function SJ() {
-       const DD = null === HD ? null : await HD;
-       return null !== DD && (0, eD.z)(DD) && (HD = null, yJ = null, hJ = null, rJ = null), xJ()
+     function kI(II) {
+       return "outcome" in II && "failed" === II.outcome
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1110-L1113` → after: `L11634-L11656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR11634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L11634-L11656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L11634-L11656) · [Before (L1110-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L1110-L1113)

```diff
-     function UD(DD, JD) {
-       if ("webgl" !== DD) return;
-       const FD = new URLSearchParams(JD).get(sD);
-       return "first" === FD || "last" !== FD && null
+     function eI(II) {
+       return console.error("Error when trying to get with new name from DB", II), {
+         outcome: "refused",
+         message: II
+       }
+     }
+     async function PI(II) {
+       const JI = await xI(II, "/index/name/random", {});
+       return kI(JI) ? JI : "err" in JI ? eI(JI.err) : (II.setPlayerName(JI.name), {
+         outcome: "changed",
+         name: JI.name
+       })
+     }
+     async function DI(II, JI) {
+       const iI = await xI(II, "/index/name/update", {
+         name: JI
+ ... (7 more added lines; see GitHub link above)
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1118-L1137` → after: `L11660-L11675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR11660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L11660-L11675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L11660-L11675) · [Before (L1118-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L1118-L1137)

```diff
-       var FD, sD;
-       let UD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (FD = null === (sD = globalThis.navigator) || void 0 === sD ? void 0 : sD.userAgent) && void 0 !== FD ? FD : "";
-       try {
-         !1 === JD || xD.has(DD) || (xD.add(DD), DD.addEventListener("webglcontextrestored", (() => {
-           dD(DD, JD, UD)
-         })));
-         const FD = DD.getContext("webgl2");
-         if (null === FD || FD.isContextLost()) return !1;
-         if (!(null !== JD && void 0 !== JD ? JD : function(DD, JD) {
-             var FD, sD;
-             const UD = DD.getExtension("WEBGL_debug_renderer_info");
-             if (null === UD) return !1;
-             return function(DD, JD, FD) {
-               return FD.includes("Windows") && "adreno_6" === (0, kD.m)(DD, JD)
-             }(String(null !== (FD = DD.getParameter(UD.UNMASKED_VENDOR_WEBGL)) && void 0 !== FD ? FD : ""), String(null !== (sD = DD.getParameter(UD.UNMASKED_RENDERER_WEBGL)) && void 0 !== sD ? sD : ""), JD)
-           }(FD, UD))) return !1;
- ... (4 more removed lines; see GitHub link above)
+       let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
+       const pI = 1 === JI ? 1 : 10 ** (JI - 1),
+         mI = String(pI + Math.floor(iI() * (10 ** JI - pI)));
+       return `${II.slice(0,rI.j-JI)}${mI}`
+     }
+     const XI = [1, 2, 3, 4];
+     async function HI(II, JI) {
+       const iI = await DI(II, JI);
+       if ("taken" !== iI.outcome) return iI;
+       for (const pI of XI) {
+         const iI = LI(JI, pI),
+           rI = await DI(II, iI);
+         if ("taken" !== rI.outcome) return rI
+       }
+       return {
+         outcome: "taken"
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1141` → after: `L11679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR11679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L11679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L11679) · [Before (L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L1141)

```diff
-   41441: (DD, JD, FD) => {
+   39323: (II, JI, iI) => {
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1143-L1146` → after: `L11681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR11681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L11681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L11681) · [Before (L1143-L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L1143-L1146)

```diff
-       b: () => pD,
-       d: () => dD,
-       g: () => zD,
-       h: () => xD
+       e: () => wI
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1148-L1150` → after: `L11683-L11687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR11683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L11683-L11687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L11683-L11687) · [Before (L1148-L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L1148-L1150)

```diff
-     var kD = FD(1001),
-       sD = FD(1015);
-     let UD;
+     var pI = iI(2143),
+       rI = iI(5405),
+       mI = iI(5231);
+     let EI = null,
+       gI = 0;
```
